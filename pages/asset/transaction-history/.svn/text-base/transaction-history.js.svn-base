const getTransactionHistory = 'asset/getTransactionHistory';
const auth = require('../../../core/auth');
const app = getApp();
// pages/asset/transaction-history/transaction-history.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    history:[],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:async function (options) {
    const asset_number = options.asset_number;

    wx.showLoading({
      title: '查询中',
      mask: true,
    })
    let res3 = await auth.request('GET', getTransactionHistory, {
      assetNumber: asset_number,
      corBook: app.getAssetBook()
    });
    if (res3 && res3.data.length > 0) {
      const data = res3.data;
        this.setData({
          history: data
        });
    } 
    wx.hideLoading()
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

   
})