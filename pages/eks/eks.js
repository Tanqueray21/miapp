const auth = require('../../core/auth');
const app = getApp();
//const  getAssetBook='asset/getAssetBook';
const  getEksOtherAuth='eks/getEksOtherAuth';
Page({
  /**
   * 页面的初始数据
   */
  data: {
    isSuper:false,
    isEntryOutAuth:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:async function(options) {
    let   user = app.getUserInfo();
    let OtherAuthRes= await auth.request('GET', getEksOtherAuth, {user_name:user.USER_NAME,company:app.getCompany().COMPANY_ID,deptno:user.DEPTNO
    }); 
    
    if(OtherAuthRes && OtherAuthRes.data){
      this.setData({
        isSuper:OtherAuthRes.data.isSuper,
        isEntryOutAuth:OtherAuthRes.data.isEntryOutAuth
      });
    }else{
            wx.hideLoading();
            wx.showToast({
                title: '獲取資料錯誤，請聯繫MIS',
                icon: 'none',
                duration: 3000
            });
            return false;
      }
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

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
  goToPage(page){
    if (page.currentTarget.id === '1') {
      wx.navigateTo({url:'/pages/eks/wait-list/wait-list'});
    }
    if(page.currentTarget.id === '2'){
      wx.navigateTo({url:'/pages/eks/maintain/maintain'});
    }
    if(page.currentTarget.id === '3'){
      wx.navigateTo({url:'/pages/eks/create-temp-maintain/create-temp-maintain'});
    }
    if(page.currentTarget.id === '4'){
      wx.navigateTo({url:'/pages/eks/fixture-list/fixture-list'});
    }
    if(page.currentTarget.id === '5'){
      wx.navigateTo({url:'/pages/eks/fixture-in-out/fixture-in-out'});
    }
    if(page.currentTarget.id === '3'){
      wx.navigateTo({url:'/pages/eks/create-temp-maintain/create-temp-maintain'});
    }
    if(page.currentTarget.id === '4'){
      wx.navigateTo({url:'/pages/eks/fixture-list/fixture-list'});
    }
    if(page.currentTarget.id === '5'){
      wx.navigateTo({url:'/pages/eks/fixture-in-out/fixture-in-out'});
    }
    if(page.currentTarget.id === '6'){
      wx.navigateTo({url:'/pages/eks/fixture-repair-scrap/fixture-repair-scrap'});
    }
    if(page.currentTarget.id === '7'){
      wx.navigateTo({url:'/pages/eks/sfcs-repairscarp-list/sfcs-repairscarp-list'});
    }
    if(page.currentTarget.id === '8'){
      wx.navigateTo({url:'/pages/eks/fixture-operate-log/fixture-operate-log'});
    }
    
    
   
  }
})