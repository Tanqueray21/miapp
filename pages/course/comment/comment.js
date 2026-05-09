const app = getApp();
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const postComment = 'course/postComment';

// pages/course/comment/comment.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    form:{

    },
    ID: 0,
    COURSE_ID:0,
    USER_ID:0,
    T1:0, T2:0,T3:0,T4:0,T5:0,
    T6:0, T7:0,T8:0,T9:0,T10:0,
    T11:0, T12:0,T13:0,T14:0,T15:0,
    T16:0, T17:0,T18:0,T19:0,T20:0,
    QUESTION1:'',
    QUESTION2:'',
    QUESTION3:'',
    QUESTION4:'',
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const course_id = options.course_id;
    let user = app.getUserInfo();
    this.setData({
      COURSE_ID : course_id,
      USER_ID: user.ID
    })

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

   
  async submit(){
    // if(util.isNull())
    if(!this.data.T1>0 || !this.data.T2>0 || !this.data.T3>0 || !this.data.T4>0 || !this.data.T5>0
      || !this.data.T6>0|| !this.data.T7>0|| !this.data.T8>0|| !this.data.T9>0|| !this.data.T10>0
      || !this.data.T11>0|| !this.data.T12>0|| !this.data.T13>0|| !this.data.T14>0|| !this.data.T15>0
      || !this.data.T16>0|| !this.data.T17>0|| !this.data.T18>0|| !this.data.T19>0|| !this.data.T20>0){

      wx.showToast({
        title: '请勾选所有评分题',
        icon: 'none',
        duration: 2000
      })
      return
    }

    wx.showLoading({
      title: '提交中',
      mask: true,
    })

    let res = await auth.request('POST', postComment, this.data);
    if (res.statusCode ==200||res.statusCode ==204) {
      wx.hideLoading()
      wx.navigateBack();
      wx.showToast({
        title: '提交成功',
        icon: 'none'
      })
    } else {
      wx.hideLoading()
      wx.navigateBack();
      wx.showToast({
        title: '提交失敗',
        icon: 'none'
      })
    }
    
  },

  radioChange(event){
    this.setData({
      [event.currentTarget.id] : event.detail.key,
    })
  }
})