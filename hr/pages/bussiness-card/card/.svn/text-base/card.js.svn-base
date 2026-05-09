// import drawQrcode from 'weapp-qrcode-canvas-2d'

const auth = require('../../../../core/auth');
const util = require('../../../../utils/util');
const app = getApp();
const getEmpInfo = 'personal/userById';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    id: '',
    userInfo: {

    },
    showLoading: true,
    qrCodeUrl:''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    if (options && options.q) {
      const url = decodeURIComponent(options.q)
      const pos = url.indexOf('?');
      if (pos !== -1) {
        // 从问号之后开始，获取查询字符串
        const queryString = url.substring(pos + 1);

        // 使用正则表达式匹配 userid 参数
        const regex = /userid=([^&]+)/;
        const match = queryString.match(regex);

        if (match) {
          var userId = match[1]; // 这将包含 userid= 后面的值
          this.setData({
            id: userId
          })
        } else {
          console.log("Query parameter 'userid' not found.");
        }
      }
    }

    if (options && options.userid) {
      this.setData({
        id: options.userid
      })
    }
    let userid;
    if (util.isNull(this.data.id)) {
      let userInfo = app.getUserInfo();
      userid = userInfo.ID
    } else {
      userid = this.data.id
    }
    await auth.request('GET', getEmpInfo, {
      id: userid,
      companyId:app.getCompany().COMPANY_ID
    }).then(res => {
      //res.data[0].DEPT_NAME=app.getUserInfo().DEPT_NAME;
      this.setData({
        userInfo: Object.assign(this.data.userInfo, res.data[0]),
        showLoading: false
      })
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
    let userInfo = app.getUserInfo();
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {
    return {
      title: '我是昆达电脑' + this.data.userInfo.NICK_NAME + '，请惠存我的名片。',
      path: '/pages/bussiness-card/card/card?userid=' + this.data.userInfo.ID,
    }
  },
  onShareTimeline() {
    return {
      title: '我是昆达电脑' + this.data.userInfo.NICK_NAME + '，请惠存我的名片。',
      path: '/pages/bussiness-card/card/card?userid=' + this.data.userInfo.ID
    }
  },
  //问题图片预览
  // QrcoedPreview: function (e) {
  //   let src = this.data.qrCodeUrl;
  //   let srcList = [];
  //   srcList.push(src);
  //   wx.previewImage({
  //     current: src,
  //     urls: srcList
  //   })
  // },
  callMobile() {
    wx.makePhoneCall({
      phoneNumber: this.data.userInfo.MOBILE
    })
  },
  callPhone() {
    wx.makePhoneCall({
      phoneNumber: '0512-57367777'
    })
  },
  copyEmail() {
    wx.setClipboardData({
      data: this.data.userInfo.EMAIL,
      success: (res) => {
        wx.showToast({
          title: '复制成功',
          icon: 'success'
        })
      }
    })
  },
  addPhoneContact() {
    wx.addPhoneContact({
      organization: '昆达电脑厂',
      title: this.data.userInfo.TITLE_NAME,
      firstName: this.data.userInfo.NICK_NAME,
      mobilePhoneNumber: this.data.userInfo.MOBILE
    })
  },
  goToFactory(e) {
    let latitude,longitude,name,address;
   if (e.currentTarget.id=="goToFactory1" ){
    latitude=31.347189;
    longitude=120.976055;
    name='昆达电脑厂有限公司'
    address='江苏省昆山市综合保税区A区第二大道269号'
   }else{
    latitude=31.348039;
    longitude=120.974905;
    name='玺达信息科技有限公司'
    address='江苏省昆山经济技术开发区长江南路789号'
   }
    wx.openLocation({
      latitude: latitude, // 目标位置的纬度
      longitude: longitude, // 目标位置的经度
      name: name,
      address: address,
      scale: 18 // 地图缩放级别，可选
    })
  }
})