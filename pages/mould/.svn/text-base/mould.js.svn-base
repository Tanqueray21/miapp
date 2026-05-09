const auth = require('../../core/auth');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    isEngineer:true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function () {
    let isEngineer=  auth.hasPrivilege('MOULD_ENGINEER','mould/comfirm');
    this.setData({
     isEngineer
    });
  },
  
  goToPage(page) {
    if (page.currentTarget.id === '1') {
      wx.navigateTo({
        url: '/pages/mould/apply/apply'
      })
    }
   else if (page.currentTarget.id === '2') {
      wx.navigateTo({
        url: '/pages/mould/list/list?page=mine'
      })
    }
    else if(page.currentTarget.id === '3') {
      wx.navigateTo({
        url: '/pages/mould/search/search?page=search'
      })
    }
    else if(page.currentTarget.id === '4') {
      wx.navigateTo({
        url: '/pages/mould/list/list?page=confirm'
      })
    }
    else if(page.currentTarget.id === '5') {
      wx.navigateTo({
        url: '/pages/mould/list/list?page=process'
      })
    }
    else if(page.currentTarget.id === '6') {
      wx.navigateTo({
        url: '/pages/mould/list/list?page=upload'
      })
    }
    // else if(page.currentTarget.id === '7') {
    //   wx.navigateTo({
    //     url: '/pages/mould/list/list?page=upload'
    //   })
    // }
    else if(page.currentTarget.id === '8') {
      wx.navigateTo({
        url: '/pages/mould/list/list?page=close'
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

  },

   
})