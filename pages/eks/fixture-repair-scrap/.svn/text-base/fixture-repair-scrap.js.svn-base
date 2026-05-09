// pages/eks/fixture-repair-scrap/fixture-repair-scrap.js
import getLessLimitSizeImage2  from '../../../utils/photoCompress';
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const  postUrl="eks/postScfsRepairScrap";

const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
  typeList:[{CODE:'維修'},{CODE:'報廢'}],
  SERIAL_NUMBER:'',
  DESCRIPTION:'',
  selectedType:"維修",
  isUploadImg:true,
  isCompress:true,
  imgUploadFile:[],
  canvasList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
  scanSerialNumber(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: function(res) {
        that.setData({
            SERIAL_NUMBER: res.result
          });
       },
      fail: function(res) {   
        wx.showToast({
          title: '設備編號扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });
  },
  changeDescription(e){
    this.setData({
      DESCRIPTION:e.detail.value
    });
  },
  typeChange(e){
   console.log(e);
   let  isUploadImg=true;
     if (e.detail.id=='報廢'){
      isUploadImg=false;
     }
    this.setData({
      selectedType:e.detail.id,
      isUploadImg:isUploadImg
    });
  },
  addImage(e){
    //檢查文件類型
    let isPicture=util.isPicture(e.detail.all[0]);
    if(!isPicture){
      wx.showToast({
        title: '文件類型有誤，請上傳圖片類型',
        duration: 1000,
        icon: 'none'
      });
    }else{
      this.setData({
        imgUploadFile: e.detail.all
      });
      //圖片壓縮
      //this.imageCompress();
  }
  },
  removeImage(e){
    this.setData({
      imgUploadFile: e.detail.all
    });
  },
  async submit() {
    let user = app.getUserInfo();
    // wx.showLoading({
    //   title: '提交中',
    //   mask: true,
    // });
    let  uploadFile= this.data.imgUploadFile;
    if (this.data.imgUploadFile.length>0){
    let that=this;

    let canvasId='zipCanvas0';
    let limitSize=200;//大小限制200kb
    let drawWidth=wx.getSystemInfoSync().windowWidth;
    getLessLimitSizeImage2(that,canvasId,uploadFile[0],drawWidth,limitSize,async (resPath)=>{
        console.log('Url:'+resPath);
      let uploadImg= wx.getFileSystemManager().readFileSync(resPath,'base64');

      let formData={file:uploadImg, SERIAL_NUMBER:that.data.SERIAL_NUMBER,
        EMPNO:user.EMPNO,
        TYPE:that.data.selectedType,
        COMPANY_CODE:app.getCompany().COMPANY_ID,
        DESCRIPTION:that.data.DESCRIPTION
      };
          console.log(formData);
      let uploadRes =await auth.request('POST',postUrl,formData);
      wx.hideLoading();
      if(uploadRes && uploadRes.data.message ){
        wx.showToast({
          title: uploadRes.data.message,
          duration: 2000,
          icon: 'none'
        });
    }
  });
  }else{
    let formData={file:'', SERIAL_NUMBER:this.data.SERIAL_NUMBER,
      EMPNO:user.EMPNO,
      TYPE:this.data.selectedType,
      COMPANY_CODE:app.getCompany().COMPANY_ID,
      DESCRIPTION:this.data.DESCRIPTION
    };

    let result =await auth.request('POST',postUrl,formData);
    wx.hideLoading();
    if(result && result.data.message ){
      wx.showToast({
        title: result.data.message,
        duration: 2000,
        icon: 'none'
      });
  }
    
  }
  }

})
