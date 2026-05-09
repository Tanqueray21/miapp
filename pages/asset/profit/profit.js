const promisify = require('../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const auth = require('../../../core/auth');
const getAssetInfo = 'asset/getAssetInfo';
const util = require('../../../utils/util');
const getLocationList = 'asset/getLocationList';
const postData = 'asset/profit';
const app = getApp();
let user;


Page({

  /**
   * 页面的初始数据
   */
  data: {
    sending: false,
    formData: {
      URL:'',
      LOCATION: '',
      CHECK_FLAG:'N'
    },
    imgUrls: [],
    imgUploadFile: [],
    requiredRules: {
      required: true,
    },
  },


  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {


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

  async submit() {
    if (!this.data.sending) {
    const saveData = this.data.formData;

    if (util.isNull(saveData.URL) && this.data.imgUploadFile.length == 0) {
      wx.showToast({
        title: '请上传实物图片',
        icon: 'none'
      })
      return
    }


    if (util.isNull(saveData.LOCATION)) {
      wx.showToast({
        title: '请填写具体位置',
        icon: 'none'
      })
      return
    }
    
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    this.setData({
      sending: true
    });
    
    const imgUrl = await this.uploadPic();
    let postRes = await auth.request('POST', postData, Object.assign(saveData, {
      URL: imgUrl
    }));
    if (postRes&&postRes.data>0) {
      wx.hideLoading()
      wx.navigateBack();
      wx.showToast({
        title: '提交成功',
        icon: 'none'
      })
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
  changeLocation(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        LOCATION: e.detail.value
      })
    })
  },
  addImage(e) {
    this.setData({
      imgUploadFile: e.detail.all
    })
  },
  removeImage(e) {
    this.setData({
      imgUploadFile: e.detail.all
    })
  },
  uploadPic: async function () {
    //图片上传
    const upload = promisify(wx.uploadFile);
    const token = app.getToken();
    let imageUrl = '';
    let uploadFile = this.data.imgUploadFile;
  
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
      imageUrl = this.data.formData.PHOTO_URL;
    }
    return imageUrl;
  },
})