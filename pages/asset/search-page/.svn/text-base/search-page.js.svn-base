const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const getAssetInfo = 'asset/getAssetInfo2';
const getLocationList = 'asset/getLocationList';
const getTransactionHistory = 'asset/getTransactionHistory';
const app = getApp();
const util = require('../../../utils/util');
let user;
// pages/asset/search-page/search-page.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    formData: {
      ASSET_NUMBER: '',
      ADESCRIPTION: '',
      SERIAL_NUMBER:'',
      NAME: '',
      LOCATION: '',
      DEPT: '',
      DEPT_NAME:'',
      DPIS:'',
      MODEL_NUMBER:'',
    },
    history:[],
    requiredRules: {
      required: true,
    },
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {


    wx.lin.initValidateForm(this)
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

  assetNumberKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        ASSET_NUMBER: event.detail.value
      })
    })
  },
  scanCode: async function () {
    const upload = promisify(wx.scanCode);
    try {
      let res = await upload();
      wx.showLoading({
        title: '查询中',
        mask: true,
      })
      /** 處理掃碼結果 */
      let  regexp = /^[A-Z0-9]{11,13}/g;
      let numArr = (res.result).match(regexp);
      if(numArr){
      let res2 = await auth.request('GET', getAssetInfo, {
        assetNumber: numArr[0],
        companyID:'MTL',//app.getCompany().COMPANY_ID,
        corBook: 'MTL_COR_BOOKS',//app.getAssetBook()
      });
      if (res2 && res2.data.length > 0) {
        const data = res2.data[0];
          this.setData({
            formData: Object.assign(this.data.formData, data)
          });
      } 
    }else{
      wx.hideLoading()
      wx.showToast({
        title: '掃碼有誤',
        duration: 1000,
        icon: 'none'
      })
    }


      wx.hideLoading()
    } catch (error) {
      wx.hideLoading()
      wx.showToast({
        title: '扫描失败',
        duration: 1000,
        icon: 'none'
      })
    }
  },
  search: async function () {
     if(!util.isNull(this.data.formData.ASSET_NUMBER)){
      wx.showLoading({
        title: '查询中',
        mask: true,
      })
      let res2 = await auth.request('GET', getAssetInfo, {
        assetNumber: this.data.formData.ASSET_NUMBER,
        corBook: app.getAssetBook(),
        companyID:app.getCompany().COMPANY_ID
      });
      wx.hideLoading()
      if (res2 && res2.data.length > 0) {
        const data = res2.data[0];
          this.setData({
            formData: Object.assign(this.data.formData, data)
          });
      } else {
        wx.showToast({
          title: '请检查填写的资产编号是否正确',
          icon: 'none'
        })
      }
     }else{
      wx.showToast({
        title: '请填写资产编号',
        icon: 'none'
      })
     }
  },
  goToCommentPage(event){
    let asset_number = event.currentTarget.dataset.asset_number;
    wx.navigateTo({
      url: `/pages/asset/transaction-history/transaction-history?asset_number=${asset_number}`,
    })
  }
})