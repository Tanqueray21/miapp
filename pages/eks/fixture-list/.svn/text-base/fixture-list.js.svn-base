// pages/eks/fixture-list.js
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
let  user;
const app = getApp();
let  getfixtureListUrl='eks/getfixtureList';
let page = 1;
const pageCount = 7;
Page({
  /**
   * 页面的初始数据
   */
  data: {
    showList:[],
    dataList:[],
    searchValue:'',
    showLoading:true
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    user = app.getUserInfo();
    let res = await auth.request('GET', getfixtureListUrl, {
      DEPTNO:user.DEPTNO,
      BOOK_TYPE_CODE:app.getAssetBook(),
      COMPANY_CODE:app.getCompany().COMPANY_ID,
    });

    if(res&&res.data){
      if(res.data.length>0){
      let data = res.data;
      const showList = data.slice(0,pageCount);
      this.setData({
       dataList:data,
       showList:showList,
       showLoading: false
      })
    }else{
      wx.showToast({
        title: '當前部門無EKS保養資料',
        duration: 3000,
        icon: 'none'
      });
    }
     }else {
      this.setData({
        showLoading: false
       })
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
    if(page * pageCount < this.data.dataList.length){
      const addList = this.data.dataList.slice(page*pageCount,(page+1)*pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page=page+1;
    }
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
  search(){
    let data =  this.data.dataList.filter((d)=> {
      if(JSON.stringify(d).indexOf(this.data.searchValue)>-1){
        return d;
      }
    });
    const showList = data.slice(0,pageCount);
   // console.log(showList);
     this.setData({
      //dataList:data,
      showList:showList,
      showLoading: false
     })
  },
  change(){
    this.search();
  },
  scanCode(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: function(res) {
        that.setData({
          searchValue: res.result
          });
          that.search();
        },
      fail: function(res) {   
        wx.showToast({
          title: '扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });
  }
})