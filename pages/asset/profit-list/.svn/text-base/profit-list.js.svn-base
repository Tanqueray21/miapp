const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const getProfitList = 'asset/profit';
const app = getApp();
let user;
let page = 1;
const pageCount = 7;
// pages/asset/profit-list/profit-list.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showLoading: true,
    dataList: [],
    showList: []
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    let res = await auth.request('GET', getProfitList);

    if (res && res.data.length > 0) {
      let data = res.data;
      data.forEach(d => {
        d.imgUrls = d.URL ? d.URL.split(",") : []
      });
      const showList = data.slice(0, pageCount);
      this.setData({
        dataList: data,
        showList: showList,
        showLoading: false
      })
    } else {
      this.setData({
        showLoading: false
      })
    }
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
    if (page * pageCount < this.data.dataList.length) {
      const addList = this.data.dataList.slice(page * pageCount, (page + 1) * pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page = page + 1;
    }
  },


  async submit(e) {
    let id = e.currentTarget.dataset.item.ID;
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    let postRes = await auth.request('POST', getProfitList, {
      ID: id,
      CHECK_FLAG: 'Y'
    });
 
    if (postRes && postRes.data.rowsAffected > 0) {
      wx.hideLoading()
      wx.navigateBack();
      wx.showToast({
        title: '提交成功',
        icon: 'none'
      })
    } else {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '提交失败，请联系MIS',
        icon: 'none'
      })
    }
  }
})