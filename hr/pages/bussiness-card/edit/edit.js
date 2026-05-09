const auth = require('../../../../core/auth');
const util = require('../../../../utils/util');
const app = getApp();
const getEmpInfo = 'back/userByEmp';
const postEmpInfo = 'back/ApplyUserData';
// subPackages/pages/bussiness-card/edit/edit.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    showLoading: false,
    searchEmpno: '',
    formData: {

    }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    let userInfo = app.getUserInfo();
    await auth.request('GET', getEmpInfo, {
      userid: userInfo.ID,
      empno:''
    }).then(res => {
      this.setData({
        userName: userInfo.NICK_NAME,
        empno: userInfo.EMPNO,
        formData: Object.assign(this.data.formData, {
          ID :res.data[0].ID,
          EMPNO: res.data[0].EMPNO,
          NICK_NAME: res.data[0].NICK_NAME,
          EMAIL: res.data[0].EMAIL,
          MOBILE: res.data[0].MOBILE,
          TITLE_NAME: res.data[0].TITLE_NAME,
        }),
        showLoading:false
      })
    })

    wx.lin.initValidateForm(this)
  },
  searchEmp: async function () {
    if (!util.isNull(this.data.searchEmpno)) {
      this.setData({
        showLoading: true
      })
      await auth.request('GET', getEmpInfo, {
        empno: this.data.searchEmpno,
        userid:''
      }).then(res => {
        if(res&&res.data&&res.data.length>0){
          this.setData({
            // userName: userInfo.NICK_NAME,
            // empno: userInfo.EMPNO,
            formData: Object.assign(this.data.formData, {
              ID: res.data[0].ID,
              EMPNO: res.data[0].EMPNO,
              NICK_NAME: res.data[0].NICK_NAME,
              EMAIL: res.data[0].EMAIL,
              MOBILE: res.data[0].MOBILE,
              TITLE_NAME: res.data[0].TITLE_NAME,
            }),
            showLoading: false
          })
        }else{
          this.setData({
            // userName: userInfo.NICK_NAME,
            // empno: userInfo.EMPNO,
            formData: Object.assign(this.data.formData, {
              ID: '',
              EMPNO: '',
              NICK_NAME: '',
              EMAIL: '',
              MOBILE: '',
              TITLE_NAME: '',
            }),
            showLoading: false
          })
          wx.showToast({
            title: '没找到员工资料',
            icon: 'none'
          })
        }
      })
    } else {
      wx.showToast({
        title: '请填写查询条件',
        icon: 'none'
      })
    }
  },
  searchKeyIn(event) {
    this.setData({
      searchEmpno: event.detail.value
    })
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
  async submit() {
    wx.showLoading({
      title: '修改中',
      mask: true,
    })

    let data = {
      ID: this.data.formData.ID,
      EMPNO: this.data.formData.EMPNO,
      NICK_NAME: this.data.formData.NICK_NAME,
      EMAIL: this.data.formData.EMAIL,
      MOBILE: this.data.formData.MOBILE,
      TITLE_NAME: this.data.formData.TITLE_NAME,
    };
    let postRes = await auth.request('POST', postEmpInfo, data);
    if (postRes && postRes.statusCode == 200) {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '修改成功',
        icon: 'none'
      })
    } else {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '修改失败，请联系MIS',
        icon: 'none'
      })
    }
  },
  titleChange(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        TITLE_NAME: e.detail.value
      })
    })
  },
  mobileChange(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        MOBILE: e.detail.value
      })
    })
  },
})