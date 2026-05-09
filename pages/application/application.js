const auth = require('../../core/auth');
const app = getApp();
const  getIsEksAuth='eks/getIsAuth';
// pages/application/application.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    isAuthEks:false,
    isAssetAuth:false,
    new_employee_auth:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
   onLoad:async  function (options) {
    let   user = app.getUserInfo();
    let   privilege=user.privilege;
    let authbussinessCard=false;
    if(privilege.bussiness_auth || privilege.bussiness_update_auth){
      authbussinessCard=true;
    }
    this.setData({
      isAuthbussinessCard: authbussinessCard,
      isAuthEks: privilege.eks_auth,
      isAssetAuth:true,// privilege.asset_auth,
      new_employee_auth:privilege.new_employee_auth
    });
    //校驗是否有權限
 
    // let isAuthRes= await auth.request('GET', getIsEksAuth, {user_name:user.USER_NAME,company:app.getCompany().COMPANY_ID});
    // if(isAuthRes && isAuthRes.data.isAuth){
    //   this.setData({
    //     isAuthEks: isAuthRes.data.isAuth
    //   });
    // }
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

  goToPage(page) {

    if (page.currentTarget.id === '1') {
      wx.navigateTo({
        url: '/pages/exit-factory/exit-factory'
      })
    }

    if (page.currentTarget.id === '2') {
      wx.navigateTo({
        url: '/pages/repair/repair'
      })
    }

    if (page.currentTarget.id === '3') {
      wx.navigateTo({
        url: '/pages/score/score'
      })
    }

    if (page.currentTarget.id === '6') {
      wx.navigateTo({
        url: '/pages/dormManager/dormManager'
      })

    }
    if (page.currentTarget.id === '7') {
      wx.navigateTo({
        url: '/pages/mould/mould'
      })
    }

    if (page.currentTarget.id === '8') {
      wx.navigateTo({
        url: '/pages/course/course'
      })
    }

    if (page.currentTarget.id === '9') {
      wx.navigateTo({
        url: '/pages/asset/asset'
      })
    }

    if (page.currentTarget.id === '10') {
      wx.navigateTo({
        url: '/pages/badMaterial/badMaterial'
      })
    }
	if (page.currentTarget.id === '11') {
      wx.navigateTo({
        url: '/pages/safetyEvent/safetyEvent'
      })
    }
	if (page.currentTarget.id === '12') {
      wx.navigateTo({
        url: '/pages/epidemic/home/home'
      })
    }
    if (page.currentTarget.id === '13') {
      wx.navigateTo({
        url: '/pages/eks/eks'
      })
    }
    if (page.currentTarget.id === '14') {
      wx.navigateTo({
        url: '/hr/pages/bussiness-card/bussiness-card'
      })
    }
    if (page.currentTarget.id === '15') {
      wx.navigateTo({
        url: '/hr/pages/newemp-access/newemp-access'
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

   
})