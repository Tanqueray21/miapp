const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const getWaitList = 'asset/getWaitList';
const app = getApp();
let user;
let page = 1;
const pageCount = 7;
// pages/asset/wait-list/wait-list.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    searchValue:'',
    showLoading: true,
    dataList:[],
    showList: [],
    originalList:[],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    user = app.getUserInfo();
    let res = await auth.request('GET', getWaitList, {
      empno: user.EMPNO,
      corBook: app.getAssetBook()
    });
    if(res&&res.data.length>0){
     let data = res.data.filter((d)=> util.isNull(d.ASSET_STATUS));
     const showList = data.slice(0,pageCount);
     this.setData({
      dataList:data,
      showList:showList,
      originalList:data,
      showLoading: false
     })
    }else {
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
    if(page * pageCount < this.data.dataList.length){
      const addList = this.data.dataList.slice(page*pageCount,(page+1)*pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page=page+1;
    }
  },

  search(){
    this.setData({
      showLoading: true
     })
    let data =  this.data.originalList.filter((d)=> {
      if(JSON.stringify(d).indexOf(this.data.searchValue)>-1){
        return d;
      }
    });
    const showList = data.slice(0,pageCount);
     this.setData({
      dataList:data,
      showList:showList,
      showLoading: false
     })
  },
  change(){
     
  }
})