const auth = require('../../../core/auth');
const app = getApp();
const getDormSelf = 'dorm/getDormSelf';
const util = require('../../../utils/util');
const getUserUrl = 'Guid/GetUserLikeNoSite';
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
    await auth.request('GET', getDormSelf, {
      STATUS: 'PROCESSING',
    }).then(async (res) => {
      let data = res.data
      for (let index = 0; index < data.length; index++) {
        if (data[index].TYPE === 1) {
          data[index].TYPE_STR = '自助入住'
          data[index].INFO = '入住到' + data[index].TO_BUILD_NAME + data[index].TO_ROOM_NAME + '室' + data[index].TO_BED_NAME + '号床'
        } else if (data[index].TYPE === 2) {
          data[index].TYPE_STR = '自助搬迁'
          data[index].INFO = '从' + data[index].FROM_BUILD_NAME + data[index].FROM_ROOM_NAME + '室' + data[index].FROM_BED_NAME + '号床搬到' + data[index].TO_BUILD_NAME + data[index].TO_ROOM_NAME + '室' + data[index].TO_BED_NAME + '号床'
        } else if (data[index].TYPE === 3) {
          data[index].TYPE_STR = '自助退宿'
          data[index].INFO = '从' + data[index].FROM_BUILD_NAME + data[index].FROM_ROOM_NAME + '室' + data[index].FROM_BED_NAME + '号床退宿'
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
        let emp = await auth.request('GET', getUserUrl, {
          emp_name: data[index].EMPNO
        })
        data[index].EMP_NAME = emp.data[0].NICK_NAME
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
      url: '../self-detail/self-detail?admin=true&data=' + json,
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