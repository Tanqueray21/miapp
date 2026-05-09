const auth = require('../../../core/auth');
const app = getApp();
const  inStorageUrl="eks/postIoEntry";
const  outStorageUrl="eks/postIoOut"
Page({

  /**
   * 页面的初始数据
   */
  data: {
    STORAGE_LOCATION:'',
    SERIAL_NUMBER:'',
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
  /**
   *  掃碼設備編號
   */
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
   /**
   *  掃碼儲位編號
   */

  scanStorageLocation(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: function(res) {
        that.setData({
          STORAGE_LOCATION: res.result
          });
       },
      fail: function(res) {   
        wx.showToast({
          title: '儲位編號扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });
  },
  Validation(){
    if(this.data.SERIAL_NUMBER==''){
      wx.showToast({
        title: '請輸入設備編號',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    if(this.data.STORAGE_LOCATION==''){
      wx.showToast({
        title: '請輸入儲位編號',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    return true;
  },
  inStorage:async  function(){
    if(!this.Validation()){return false;}
    let user = app.getUserInfo();
    wx.showLoading({
      title: '提交中',
      mask: true,
    });
    let  result= await auth.request('POST', inStorageUrl, {
      STORAGE_LOCATION:this.data.STORAGE_LOCATION,
      SERIAL_NUMBER:this.data.SERIAL_NUMBER,
      EMPNO:user.EMPNO,
      COMPANY_CODE:app.getCompany().COMPANY_ID
    });
    wx.hideLoading();
    if(result){
      wx.showToast({
        title:result.data.message.replace(this.data.SERIAL_NUMBER, ""),
        duration: 3000,
        icon: 'none'
      });
    }
  },
  outStorage:async  function(){
    if(!this.Validation()){return false;}
    let user = app.getUserInfo();
    wx.showLoading({
      title: '提交中',
      mask: true,
    });
    let  result= await auth.request('POST', outStorageUrl, {
      STORAGE_LOCATION:this.data.STORAGE_LOCATION,
      SERIAL_NUMBER:this.data.SERIAL_NUMBER,
      EMPNO:user.EMPNO,
      COMPANY_CODE:app.getCompany().COMPANY_ID
    });
    wx.hideLoading();
    if(result){
      wx.showToast({
        title:result.data.message.replace(this.data.SERIAL_NUMBER, ""),
        duration: 3000,
        icon: 'none'
      });
    }
  },
})