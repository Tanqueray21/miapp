const promisify = require('../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const auth = require('../../../core/auth');
const getAssetInfo = 'asset/getSecCheckAssetInfo';
const util = require('../../../utils/util');
const getLocationList = 'asset/getLocationList';
const postData = 'asset/updateTakeStock2';
const getComments = 'asset/getSecCommentList';
const app = getApp();
let user;


// pages/asset/first-check/first-check.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    sending: false,
    formData: {
      STOCK_ID:'',
      ASSET_NUMBER: '',
      ADESCRIPTION: '',
      MAKER_SERIAL_NO: '',
      NAME: '',
      LOCATION: '',
      SECOND_COUNT_STATUS: '',
      ACTUAL_LOCATION: '',
      SECOND_LOCATION:'',
      SECOND_COUNT_COMMENTS: '',
      SECOND_PHOTO_YN: '',
      PHOTO_URL: '',
      PHOTO_URL2: '',
      SIGN: '',
    MODEL_NUMBER:''
    },
    statusList: [{
        CODE: '正常'
      }, {
        CODE: '閒置'
      }, {
        CODE: '損壞'
      }, {
        CODE: '遺失'
      },
      {
        CODE: '暫停使用'
      }, {
        CODE: '其他'
      }
    ],
    commmentList:[],//TODO::
    locationList: [],
    imgUrls: [],
    imgUrls2: [],
    imgUploadFile: [],
    imgUploadFile2: [],
    requiredRules: {
      required: true,
    },
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    this.user = app.getUserInfo();
    let commentsList=await auth.request('GET', getComments);
    let res = await auth.request('GET', getLocationList,{ 
      companyID:app.getCompany().COMPANY_ID});
    let locationTemp = [];

    
    if (res && res.data && res.data.length > 0) {
      for (let i = 0; i < res.data.length; i++) {
        locationTemp.push(res.data[i].LOCATION);
      }
    }
    this.setData({
      locationList: locationTemp,
      commmentList:commentsList.data
    });

    wx.lin.initValidateForm(this)
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  scanCode: async function () {
    const upload = promisify(wx.scanCode);
    try {
      let res = await upload();
      let  regexp = /^[A-Z0-9]{11,13}/g;
      let numArr = (res.result).match(regexp);
      if(numArr){

      let res2 = await auth.request('GET', getAssetInfo, {
        assetNumber: numArr[0],
        corBook: app.getAssetBook()
      });
      if (res2 && res2.data.length > 0) {
        const data = res2.data[0];
          this.setData({
            formData: Object.assign(this.data.formData, data),
            imgUrls: data.SECOND_PHOTO_URL ? data.SECOND_PHOTO_URL.split(",") : [],
            imgUrls2: data.SECOND_PHOTO_URL2 ? data.SECOND_PHOTO_URL2.split(",") : [],
          });
      } else {
        wx.showToast({
          title: '该资产不需要复盘',
          duration: 1000,
          icon: 'none'
        })
      }
    }else{
      wx.showToast({
        title: '二維碼內容有誤',
        duration: 1000,
        icon: 'none'
      })
    }
    } catch (error) {
      wx.showToast({
        title: '扫描失败',
        duration: 1000,
        icon: 'none'
      })
    }
  },
  search: async function () {
    if(!util.isNull(this.data.formData.ASSET_NUMBER)){
     let res2 = await auth.request('GET', getAssetInfo, {
      assetNumber: this.data.formData.ASSET_NUMBER,
      corBook: app.getAssetBook()
     });
     if (res2 && res2.data.length > 0) {
      const data = res2.data[0];
      this.setData({
        formData: Object.assign(this.data.formData, data),
        imgUrls: data.SECOND_PHOTO_URL ? data.SECOND_PHOTO_URL.split(",") : [],
        imgUrls2: data.SECOND_PHOTO_URL2 ? data.SECOND_PHOTO_URL2.split(",") : [],
      });
     } else {
      wx.showToast({
        title: '该资产不需要复盘',
        duration: 1000,
        icon: 'none'
      });
     }
    }else{
     wx.showToast({
       title: '请填写资产编号',
       icon: 'none'
     })
    }
 },
  async submit() {
    if (!this.data.sending) {
    const saveData = this.data.formData;

    if (this.data.formData.SECOND_PHOTO_YN === 'Y' && util.isNull(saveData.SECOND_PHOTO_URL) && this.data.imgUploadFile.length == 0) {
      wx.showToast({
        title: '请上传实物的正面图片',
        icon: 'none'
      })
      return
    }

    if (this.data.formData.SECOND_PHOTO_YN === 'Y' && util.isNull(saveData.SECOND_PHOTO_URL2) && this.data.imgUploadFile2.length == 0) {
      wx.showToast({
        title: '请上传实物的侧面图片',
        icon: 'none'
      })
      return
    }

    if (util.isNull(saveData.SECOND_COUNT_STATUS)) {
      wx.showToast({
        title: '请挑选资产状态',
        icon: 'none'
      })
      return
    }

    // if (util.isNull(saveData.ACTUAL_LOCATION)) {
    //   wx.showToast({
    //     title: '请挑选实际存放区域',
    //     icon: 'none'
    //   })
    //   return
    // }
    
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    this.setData({
      sending: true
    });
    
    const imgUrl = await this.uploadPic('front');
    const imgUrl2 = await this.uploadPic('side');
    let postRes = await auth.request('POST', postData, util.null2str(Object.assign(saveData, {
      SECOND_PHOTO_URL: imgUrl,
      SECOND_PHOTO_URL2: imgUrl2,
      SECOND_ASSIGNEE:this.user.EMPNO,
      corBook: app.getAssetBook()
    })));
    if (postRes&&postRes.data>0) {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '提交成功',
        icon: 'none'
      })
      this.setData({
        formData:  {
          STOCK_ID:'',
          ASSET_NUMBER: '',
          ADESCRIPTION: '',
          MAKER_SERIAL_NO: '',
          NAME: '',
          LOCATION: '',
          SECOND_COUNT_STATUS: '',
          ACTUAL_LOCATION: '',
          SECOND_LOCATION:'',
          SECOND_COUNT_COMMENTS: '',
          SECOND_PHOTO_YN: '',
          PHOTO_URL: '',
          PHOTO_URL2: '',
          SIGN: '',
        },
        imgUrls: [],
        imgUrls2: [],
        imgUploadFile: [],
        imgUploadFile2: [],
      });
    } else {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '提交失败，请联系MIS',
        icon: 'none'
      })
    }
    this.setData({
      sending: false
    });
  }
  },
  locationChange(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        SECOND_LOCATION: this.data.locationList[e.detail.value] || ''
      })
    });
  },
  changeComment(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        SECOND_COUNT_COMMENTS: e.detail.id
      })
    })
  },
  statusChange(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        SECOND_COUNT_STATUS: e.detail.id
      })
    })
  },
  addImage(e) {
    if (e.currentTarget.dataset.type === 'front') {
      this.setData({
        imgUploadFile: e.detail.all
      })
    }
    if (e.currentTarget.dataset.type === 'side') {
      this.setData({
        imgUploadFile2: e.detail.all
      })
    }
  },
  removeImage(e) {
    if (e.currentTarget.dataset.type === 'front') {
      this.setData({
        imgUploadFile: e.detail.all
      })
    }
    if (e.currentTarget.dataset.type === 'side') {
      this.setData({
        imgUploadFile2: e.detail.all
      })
    }
  },
  uploadPic: async function (type) {
    //图片上传
    const upload = promisify(wx.uploadFile);
    const token = app.getToken();
    let imageUrl = '';
    let uploadFile;

    if(type==='front'){
      uploadFile= this.data.imgUploadFile;
    }else if(type==='side'){
      uploadFile= this.data.imgUploadFile2;
    }

  
    if (uploadFile.length > 0) {
      for (let i = 0; i < uploadFile.length; i++) {
        try {
          if (uploadFile[i].indexOf('Files/fa') > -1) {
            if (util.isNull(imageUrl)) {
              imageUrl = uploadFile[i];
            } else {
              imageUrl = imageUrl + ',' + uploadFile[i];
            }
          } else {

            const uploadres = await upload({
              url: fileEndUrl,
              filePath: uploadFile[i],
              name: 'file',
              header: {
                'systemName': 'fa',
                access_token: token
              }
            });
            if (uploadres && uploadres.data) {
              let data = JSON.parse(uploadres.data);
              const url = data[0].FilePath;
              if (util.isNull(imageUrl)) {
                imageUrl = url;
              } else {
                imageUrl = imageUrl + ',' + url;
              }
            }
          }
        } catch (error) {
          wx.hideLoading()
          wx.showToast({
            title: '上传图片失败，请联系MIS',
            icon: 'none'
          })
          this.setData({
            sending: false
          });
          return 'failed'
        }
      }
    } else {
      if(type==='front'){
        imageUrl= this.data.formData.SECOND_PHOTO_URL;
      }else if(type==='side'){
        imageUrl= this.data.formData.SECOND_PHOTO_URL2;
      }
    }
    return imageUrl;
  },
  assetNumberKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        ASSET_NUMBER: event.detail.value
      })
    })
  }
})