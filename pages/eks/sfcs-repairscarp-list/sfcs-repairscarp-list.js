// pages/eks/fixture-repairScarp-list/fixture-repairScarp-list.js
const logUrl='eks/getScfsRepairScrapList';
const auth = require('../../../core/auth');
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    SERIAL_NUMBER:"",
    repairList:[],
    scrapList:[]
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
  async scanSerialNumber(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: async function(res) {
        that.setData({
            SERIAL_NUMBER: res.result
          });
          let  listRes = await auth.request('GET', logUrl, {
            SERIAL_NUMBER:that.data.SERIAL_NUMBER,
            COMPANY_CODE:app.getCompany().COMPANY_ID,
          });
          if(listRes && listRes.data){
            let data = listRes.data;
            that.setData({
              repairList:data.repairList,
             scarpList:data.scrapList,
             showLoading: false
            })
          }

       },
      fail: function(res) {   
        wx.showToast({
          title: '設備編號扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });
  }
})