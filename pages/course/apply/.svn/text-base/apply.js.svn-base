const auth = require('../../../core/auth');
const getApplyCourseList = 'course/getApplyCourseList';

// pages/course/apply/apply.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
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
    let res = await auth.request('GET', getApplyCourseList, {});
    if (res && res.data.length > 0) {
      this.setData({
        dataList: res.data,
      })
    }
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

   
 async update(){
    let res = await auth.request('GET', getApplyCourseList, {});
    if (res && res.data.length > 0) {
      this.setData({
        dataList: res.data,
      })
    }
  }
})