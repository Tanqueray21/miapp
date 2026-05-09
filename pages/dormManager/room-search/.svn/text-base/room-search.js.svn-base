import moment from 'moment';
const regeneratorRuntime = require("../../../lib/regeneratorRuntime");
const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const app = getApp();
const roomSearch = 'dorm/roomSearch';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    showLoading: true,
    roomList: [],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    options.SEX = options.SEX === '男' ? 'M' : 'F'
    await auth.request('GET', roomSearch, options).then(res => {
      let room_list = res.data
      //优先提供已有人的房间，找不到则提供空房
      room_list = room_list.filter(r => r.REST_COUNT !== r.AVAILABLE_COUNT && r.ROOM_LOCK !== 'Y')
      this.setData({
        showLoading: false,
        roomList: room_list
      })
    })
  },

  getRoomDetail(e) {
    const room = e.currentTarget.dataset.room
    wx.navigateTo({
      url: '../bed-select/bed-select?room_id=' + room.ROOM_ID + '&area_name=' + room.AREA_NAME + '&build_name=' + room.BUILD_NAME + '&room_name=' + room.ROOM_NAME,
    })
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