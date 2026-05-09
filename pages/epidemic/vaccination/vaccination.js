// pages/epidemic/vaccination/vaccination.js
const auth = require('../../../core/auth');
const getService = 'epidemic/getPreventionList';
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    itemList:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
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
      this.loadData()
  },
  async loadData(){
    wx.showLoading({
      title: '加载中',
      mask: true,
    })
    const userInfo = app.getUserInfo();
    let {data} = await auth.request('GET', getService,  {empno:userInfo.EMPNO});
    if(data.code==200 && data.message=='success'){
      this.setData({
        itemList:data.result
      })
    }
    wx.hideLoading()
   
  },
  toDetail(e){
    
    var item = e.currentTarget.dataset.item;
      var queryBean = JSON.stringify(item)
      wx.navigateTo({
        url:'/pages/epidemic/vaccination/vaccdetail/vaccdetail?item=' + queryBean,  
      })
    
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