import moment from 'moment';
const regeneratorRuntime = require("../../../lib/regeneratorRuntime");
const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const app = getApp();
const getBedList = 'dorm/getBedList';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    showLoading: true,
    bedList: [],
    selectBed: null,
    buildName: null,
    areaName: null,
    roomName: null,
    bedName: null,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    await auth.request('GET', getBedList, {
      room_id: options.room_id,
    }).then(res => {
      this.setData({
        showLoading: false,
        bedList: res.data,
        buildName: options.build_name,
        areaName: options.area_name,
        roomName: options.room_name,
      })
    })
  },

  onBedSelect(e) {
    if (e.detail.checked) {
      const bed_name = this.data.bedList.find(b => b.BED_ID == e.detail.key).BED_NAME
      this.setData({
        bedName: bed_name,
        selectBed: e.detail.key
      })
    } else {
      this.setData({
        selectBed: null
      })
    }
  },

  submit() {
    let pages = getCurrentPages();
    let prevPage = pages[pages.length - 3];
    prevPage.setData({
      selectBedData: {
        area_name: this.data.areaName,
        build_name: this.data.buildName,
        bed_name: this.data.bedName,
        room_name: this.data.roomName,
        bed_id: this.data.selectBed
      }
    })
    wx.navigateBack({
      delta: 2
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