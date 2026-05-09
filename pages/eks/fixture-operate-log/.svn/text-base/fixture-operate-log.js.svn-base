// pages/eks/fixture-operate-log/fixture-operate-log.js
const logUrl='eks/getFixtureOperateLog';
const auth = require('../../../core/auth');
const app = getApp();
let page = 1;
const pageCount =50;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    SERIAL_NUMBER:"",
    showList:[],
    dataList:[],
    showLoading:true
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
    if(page * pageCount < this.data.dataList.length){
      const addList = this.data.dataList.slice(page*pageCount,(page+1)*pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page=page+1;
    }
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
  /**
   *  掃碼設備編號
   */
  async scanSerialNumber(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: async function(res) {
        that.setData({
            SERIAL_NUMBER: res.result
          });
          wx.showLoading({
            title: '查詢中，請稍等...',
            mask: true,
          });
          let  logRes = await auth.request('GET', logUrl, {
            SERIAL_NUMBER:that.data.SERIAL_NUMBER,
            COMPANY_CODE:app.getCompany().COMPANY_ID,
          });
          wx.hideLoading();
          if(logRes && logRes.data){
            let data = logRes.data;
            const showList = data.slice(0,pageCount);
            that.setData({
             dataList:data,
             showList:showList,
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