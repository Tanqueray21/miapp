// pages/safetyEvent/safetyEvent.js
const auth = require('../../core/auth');
import moment from 'moment';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    safetyList: [],
    showLoading: true,
    showDialog: false,
    currentItem: null,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {

  },

  async getData() {
    this.setData({
      showLoading: true
    });
    await auth.request('GET', 'safety/getEHS').then(res => {
      let data = res.data
      for (let index = 0; index < data.length; index++) {
        data[index].EHS_DATE_STR = moment(data[index].EHS_DATE).format('YYYY-MM-DD');
        data[index].LOST_WORKDAY = Number(data[index].LOST_WORKDAY.toFixed(2));
        data[index].LOST_MONEY = Number(data[index].LOST_MONEY.toFixed(2));
      }
      data.sort((a, b) => {
        return new Date(b.EHS_DATE).getTime() - new Date(a.EHS_DATE).getTime();
      })
      this.setData({
        safetyList: data,
        showLoading: false
      });
    }).catch(err=>{
      console.log(err);
      wx.lin.showMessage({
        type: 'error',
        content: '获取数据失败'
      });
    });
  },

  getDetail(e) {
    const self = e.currentTarget.dataset.item;
    this.setData({
      currentItem: self,
      showDialog: true
    })
  },

  hideDetail() {
    this.setData({
      showDialog: false
    })
  },

  add() {
    wx.navigateTo({
      url: '/pages/safetyEvent/safetyEventEdit/safetyEventEdit'
    })
  },

  edit() {
    wx.navigateTo({
      url: '/pages/safetyEvent/safetyEventEdit/safetyEventEdit?data=' + JSON.stringify(this.data.currentItem)
    })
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
    this.getData();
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

    
})