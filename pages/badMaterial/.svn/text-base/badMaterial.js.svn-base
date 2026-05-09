const auth = require('../../core/auth');

// pages/badMaterial.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isPL: false,
    isQE: false,
    isSQE: false,
    isAdmin: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    //wx.lin.initValidateForm(this);

    let isPL = auth.hasPrivilege('BM_PL', 'BadMaterial');
    this.setData({
      isPL
    })

    let isQE = auth.hasPrivilege('BM_QE', 'BadMaterial');
    this.setData({
      isQE
    })

    let isSQE = auth.hasPrivilege('BM_SQE', 'BadMaterial');
    this.setData({
      isSQE
    })

    let isAdmin = auth.hasPrivilege('BM_ADMIN', 'BadMaterial');
    this.setData({
      isAdmin
    })

    // For Test
    // this.setData({
    //   isPL: true,
    //   isQE: true,
    //   isSQE: true,
    //   isAdmin: true,
    // })
    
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
    // let title = page.currentTarget.dataset.title;

    if (page.currentTarget.id === 'new') {
      wx.navigateTo({
        url: '/pages/badMaterial/detail/detail?action=new'
      })
    } else if (page.currentTarget.id === 'draft') {
      wx.navigateTo({
        url: '/pages/badMaterial/list/list?action=draft'
      })
    } else if (page.currentTarget.id === 'qe') {
      wx.navigateTo({
        url: '/pages/badMaterial/list/list?action=qe'
      })
    } else if (page.currentTarget.id === 'sqe') {
      wx.navigateTo({
        url: '/pages/badMaterial/list/list?action=sqe'
      })
    } else if (page.currentTarget.id === 'query') {
      wx.navigateTo({
        url: '/pages/badMaterial/search/search?action=query'
      })
    } else if (page.currentTarget.id === 'admin') {
      wx.navigateTo({
        url: '/pages/badMaterial/search/search?action=admin'
      })
    }
  }
})