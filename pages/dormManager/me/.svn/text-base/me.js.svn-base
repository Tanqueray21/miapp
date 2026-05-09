const auth = require('../../../core/auth');
const app = getApp();
const getDormSelf = 'dorm/getDormSelf';
const util = require('../../../utils/util');
import moment from 'moment';

// pages/dormMamager/me/me.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showLoading: true,
    dataList: [],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: async function () {
    let userInfo = app.getUserInfo();
    await auth.request('GET', getDormSelf, {
      EMPNO: userInfo.EMPNO,
    }).then(res => {
      let data = res.data
      for (let index = 0; index < data.length; index++) {
        if (data[index].TYPE === 1) {
          data[index].TYPE_STR = '自助入住'
        } else if (data[index].TYPE === 2) {
          data[index].TYPE_STR = '自助搬迁'
        } else if (data[index].TYPE === 3) {
          data[index].TYPE_STR = '自助退宿'
        }
        if (data[index].STATUS === 'NEW') {
          data[index].STATUS_STR = '新建单据'
        } else if (data[index].STATUS === 'WAITING') {
          data[index].STATUS_STR = '签核中'
        } else if (data[index].STATUS === 'PROCESSING') {
          data[index].STATUS_STR = '处理中'
        } else if (data[index].STATUS === 'CLOSED') {
          data[index].STATUS_STR = '已完成'
        } else if (data[index].STATUS === 'CANCELED') {
          data[index].STATUS_STR = '已取消'
        }
        data[index].CREATION_DATE_STR = moment(data[index].CREATION_DATE).format('YYYY-MM-DD')
        let closeDate = new Date(data[index].CREATION_DATE)
        closeDate.setDate(closeDate.getDate() + 7)
        data[index].CLOSE_DATE_STR = moment(closeDate).format('YYYY-MM-DD')
      }
      this.setData({
        dataList: res.data,
        showLoading: false
      })
    });

  },

  getSelfDetail(e) {
    const self = e.currentTarget.dataset.item
    const json = JSON.stringify(self)
    wx.navigateTo({
      url: '../self-detail/self-detail?data=' + json,
    })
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