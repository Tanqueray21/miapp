const auth = require('../../core/auth');
const app = getApp();
const getPeriodTime = 'asset/getPeriodTime?';
const getSecCheckPri = 'asset/getSecCheckPri';
const getSecCheckPri2 = 'asset/getSecCheckPri2';
const  getAssetBook='asset/getAssetBook';
import moment from 'moment';
// pages/asset/asset.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    notic: '',
    periodTime: [],
    allowCheck: false,
    showLoading: true,
    showSecondCheck:false,
    showSecondCheck2:false,
    canfirstCheck: true,
    canSecondCheck:false,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
        //根據登錄公司 獲取使用賬本
        let booksRes= await auth.request('GET', getAssetBook, {shortCode:app.getCompany().COMPANY_ID}); 
        if (booksRes && booksRes.data.length > 0) {
          app.setAssetBook(booksRes.data[0].BOOK_TYPE_CODE);
        }else{
          wx.hideLoading();
          wx.showToast({
              title: '獲取賬本錯誤，請聯繫MIS',
              icon: 'none',
              duration: 3000
          });
          return false;
        }



    let showSecondCheck = false,showSecondCheck2 = false;
    let user = app.getUserInfo();
    let res = await auth.request('GET', getPeriodTime+'corBook='+app.getAssetBook(), {});
    let res2 = await auth.request('GET', getSecCheckPri, {empno:user.EMPNO}); 
    let res3 = await auth.request('GET', getSecCheckPri2, {empno:user.EMPNO}); 
    if(res2 && res2.data && res2.data.length>0){
      if(res2.data[0].COUNT_NUM>0){
        showSecondCheck = true;
      }
    }
    if(res3 && res3.data && res3.data.length>0){
      if(res3.data[0].COUNT_NUM>0){
        showSecondCheck2 = true;
      }
    }
    let content = '';

    if (res && res.data.length > 0) {
      let  second_check_date_b = res.data[0].SECOND_CHECK_DATE_B;
      let  second_check_date_e = res.data[0].SECOND_CHECK_DATE_E;
      let _second_check_date_b = moment(second_check_date_b);
      let _second_check_date_e = moment(second_check_date_e).add(1, 'days')
      let now = moment();
      let canSecondCheck=false;
      if (now > _second_check_date_b && now<_second_check_date_e) {
        canSecondCheck = true
      } else {
        canSecondCheck = false;
      }
     
      let canfirstCheck=true;
      let first_check_date_e =   res.data[0].FIRST_CHECK_DATE_E;
      let _first_check_date_e = moment(first_check_date_e).add(1, 'days')

      if (now > _first_check_date_e) {
        canfirstCheck = false 
      } else {
        canfirstCheck = true;
      }

      content = `本次资产盘点的区间：${res.data[0].START_DATE}~${res.data[0].END_DATE},初盘时间：${res.data[0].START_DATE}~${res.data[0].FIRST_CHECK_DATE_E}，
             复盘时间：${res.data[0].SECOND_CHECK_DATE_B}~${res.data[0].SECOND_CHECK_DATE_E}`
      this.setData({
        periodTime: res.data,
        allowCheck: true,
        showSecondCheck:showSecondCheck,
        showSecondCheck2:showSecondCheck2,
        canfirstCheck:canfirstCheck,
        canSecondCheck:canSecondCheck
      })
    } else {
      content = '暂时没有盘点任务';
    }
    console.log(showSecondCheck2);
    this.setData({
      notic: content,
      showLoading:false
    }, () => {
      // 获取 notice-bar 组件实例
      const noticeBarComponent = this.selectComponent("#my-notice-bar");
      // 刷新组件动画
      noticeBarComponent.linFlush();
    });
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
      if (this.data.allowCheck) {
        if(this.data.canfirstCheck){
          wx.navigateTo({
            url: '/pages/asset/first-check/first-check'
          })
        }else{
          wx.showToast({
            title: '初盘时间已过',
            duration: 1000,
            icon: 'none'
          })
        }

      } else {
        wx.showToast({
          title: '不是盘点区间',
          duration: 1000,
          icon: 'none'
        })
      }
    } else if (page.currentTarget.id === '2') {
      if (this.data.allowCheck) {
        if(this.data.canSecondCheck){
          wx.navigateTo({
            url: '/pages/asset/second-check/second-check'
          })
        }else{
          wx.showToast({
            title: '不是在复盘时间内',
            duration: 1000,
            icon: 'none'
          })
        }
      } else {
        wx.showToast({
          title: '不是盘点区间',
          duration: 1000,
          icon: 'none'
        })
      }
    } else if (page.currentTarget.id === '3') {
      wx.navigateTo({
        url: '/pages/asset/wait-list/wait-list'
      })
    } else if (page.currentTarget.id === '4') {
      wx.navigateTo({
        url: '/pages/asset/search-page/search-page'
      })
    }else if (page.currentTarget.id === '5') {
      wx.navigateTo({
        url: '/pages/asset/wait-second-list/wait-second-list'
      })
    }else if (page.currentTarget.id === '6') {
      wx.navigateTo({
        url: '/pages/asset/profit-list/profit-list'
      })
    }
  }
})