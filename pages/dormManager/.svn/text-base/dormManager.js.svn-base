const auth = require('../../core/auth');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    isDormManager: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    let isDormManager = auth.hasPrivilege('DROM_ADMIN', 'drom_admin');
    this.setData({
      isDormManager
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

   
  goToPage(page) {
    if (page.currentTarget.id === '1') {
      wx.navigateTo({
        url: '/pages/dormManager/self-liveIn/self-liveIn'
      })
    } else if (page.currentTarget.id === '2') {
      wx.navigateTo({
        url: '/pages/dormManager/self-move/self-move'
      })
    } else if (page.currentTarget.id === '3') {
      wx.navigateTo({
        url: '/pages/dormManager/self-liveOut/self-liveOut'
      })
    } else if (page.currentTarget.id === '4') {
      wx.navigateTo({
        url: '/pages/dormManager/me/me'
      })
    } else if (page.currentTarget.id === '5') {
      wx.navigateTo({
        url: '/pages/dormManager/done/done'
      })
    }
  }
})