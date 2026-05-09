const regeneratorRuntime = require("../../../lib/regeneratorRuntime");
const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const app = getApp();
const cancelUrl = 'Attendance/CancelSign';
const deleteUrl = 'dorm/selfDelete';
const finishUrl = 'dorm/selfFinish';
const cancelProcessingUrl = 'dorm/cancelApply';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    userName: '',
    isAdmin: false,
    formData: {},
    showLoading: true,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    let userInfo = app.getUserInfo();
    let data = JSON.parse(options.data)
    this.setData({
      userName: options.admin ? data.EMP_NAME : userInfo.NICK_NAME,
      formData: data,
      isAdmin: options.admin ? true : false,
      showLoading: false
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  async cancel() {
    wx.showLoading({
      title: '正在提交申请',
    })
    if (this.data.formData.STATUS === 'WAITING') {
      await auth.request('POST', cancelUrl, {
        KIND: 'MHTDORM',
        DOCNO: this.data.formData.DOCNO
      }).then((res) => {
        wx.hideLoading()
        if (res.statusCode !== 200) {
          wx.showToast({
            title: '提交失败，请稍后再试或联系MIS',
            icon: 'none',
            duration: 2000
          });
        } else {
          wx.navigateBack();
          wx.showToast({
            title: '取消成功',
            icon: 'none'
          })
        }
      }).catch((err) => {
        wx.showToast({
          title: '提交失败，请稍后再试或联系MIS',
          icon: 'none',
          duration: 2000
        });
      })
    } else if (this.data.formData.STATUS === 'PROCESSING') {
      await auth.request('POST', cancelProcessingUrl, this.data.formData).then((res) => {
        wx.hideLoading()
        if (res.statusCode !== 200) {
          wx.showToast({
            title: '提交失败，请稍后再试或联系MIS',
            icon: 'none',
            duration: 2000
          });
        } else {
          wx.navigateBack();
          wx.showToast({
            title: '取消成功',
            icon: 'none'
          })
        }
      }).catch((err) => {
        wx.showToast({
          title: '提交失败，请稍后再试或联系MIS',
          icon: 'none',
          duration: 2000
        });
      })
    }

  },

  async detele() {
    wx.showLoading({
      title: '正在提交申请',
    })
    await auth.request('POST', deleteUrl, {
      DOCNO: this.data.formData.DOCNO
    }).then(() => {
      wx.hideLoading()
      wx.navigateBack();
      wx.showToast({
        title: '删除成功',
        icon: 'none'
      })
    })
  },

  async finish() {
    wx.showLoading({
      title: '正在提交申请',
    })
    await auth.request('POST', finishUrl, {
      DOCNO: this.data.formData.DOCNO,
      TYPE: this.data.formData.TYPE,
      EMPNO: this.data.formData.EMPNO,
      FROM_BED_ID: this.data.formData.FROM_BED_ID,
      TO_BED_ID: this.data.formData.TO_BED_ID,
    }).then(res => {
      wx.hideLoading()
      if (res.statusCode !== 200) {
        wx.showToast({
          title: '提交失败，请稍后再试或联系MIS',
          icon: 'none',
          duration: 2000
        });
      } else {
        wx.navigateBack();
        wx.showToast({
          title: '处理成功',
          icon: 'none'
        })
      }
    }).catch((err) => {

      wx.showToast({
        title: '提交失败，请稍后再试或联系MIS',
        icon: 'none',
        duration: 2000
      });
    })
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