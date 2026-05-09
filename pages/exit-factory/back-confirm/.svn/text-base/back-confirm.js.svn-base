// pages/exit-factory/back-confirm/back-confirm.js
import * as Rx from '../../../lib/rxjs.umd.min';
const {
  switchMap,
  distinctUntilChanged,
  debounceTime
} = Rx.operators;
const searchEmp = new Rx.Subject();
let mySub;
const app = getApp();
const auth = require('../../../core/auth');
const getUserUrl = 'Guid/GetUserLikeNoSite';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    p_no:'',
    apply_info:"",
    apply:'',
    colleague: [],
    userInfo:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    mySub = new Rx.Subscription();
    mySub = searchEmp.asObservable().pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((term) => {
        if (term.trim().length > 2) {
          const empname = term.trim().toUpperCase().replace(/^\"/g, '').replace(/\"$/g, '');
          return auth.request('GET', getUserUrl, {
            emp_name: empname
          })
        } else {
          this.colleague = [];
          return Rx.of([]);
        }
        return Rx.of([]);
      }),
    ).subscribe(
      (res) => {
        this.setData({
          colleague: res.data
        })
      },
      err => {
        console.log(err);
      },
    );

    let userInfo = app.getUserInfo();

    this.setData({
      userInfo:userInfo
    })
  },

  reset(){
    this.setData({
      p_no:'',
      apply:''
    })
  },

  pNoKeyIn(event) {
    this.setData({
      p_no: event.detail.value
    })
  },

  clearPNOInput() {
    this.setData({
      p_no: ''
    })
  },

  // 模糊查询申请人
  applyKeyIn(item) {
    if (item.detail.value.length < 3) {
      this.setData({
        colleague: []
      })
    } else {
      searchEmp.next(item.detail.value);
    }
  },

  // 选择申请人
  chooseKeyPerson(e) {
    const target = e.currentTarget.dataset.item;
    this.setData({
      apply: target.EMPNO,
      apply_info: target.EMPNO + ',' + target.NICK_NAME + ',' + target.USER_NAME,
      colleague: []
    });
  },

  search(){
    wx.navigateTo({
      url: `/pages/exit-factory/searchlist/searchlist?p_no=%${this.data.p_no}%&back_empno=${this.data.userInfo.EMPNO}&created_by=${this.data.apply}&page=confirm`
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

    
   
})