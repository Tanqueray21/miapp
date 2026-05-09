//app.js
App({
  onLaunch: function () {
    // 展示本地存储能力
    var logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })

    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager()
      updateManager.onCheckForUpdate(function (res) {
        // console.log('onCheckForUpdate====', res)
        // 请求完新版本信息的回调
        if (res.hasUpdate) {
          // console.log('res.hasUpdate====')
          updateManager.onUpdateReady(function () {
            wx.showModal({
              title: '更新提示',
              content: '新版本已经准备好，是否重启应用？',
              success: function (res) {
                // console.log('success====', res)
                // res: {errMsg: "showModal: ok", cancel: false, confirm: true}
                if (res.confirm) {
                  // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
                  updateManager.applyUpdate()
                }
              }
            })
          })
          updateManager.onUpdateFailed(function () {
            // 新的版本下载失败
            wx.showModal({
              title: '已经有新版本了哟~',
              content: '新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~'
            })
          })
        }
      })
    }
  },
  globalData: {
    userInfo: {},
    companyInfo:{},
    token:'',
    expires:null,
    createType:'',
    attachmentList:[],
    assetBook:''
  },
  setUserInfo(userInfo = {}) {
    this.globalData.userInfo = userInfo
  },
  getUserInfo() {
    return this.globalData.userInfo
  },
  getToken() {
    return this.globalData.token
  },  
  setToken(token) {
    this.globalData.token = token
  },
  getExpires() {
    return this.globalData.expires
  }, 
   setExpires(expires) {
    this.globalData.expires = expires
  },
  setCompany(company={}){
    this.globalData.companyInfo=company;
  },
  getCompany(){
    return  this.globalData.companyInfo;
  },
  setAssetBook(assetBook=''){
    this.globalData.assetBook=assetBook;
  },
  getAssetBook(){
    return  this.globalData.assetBook;
  }
  // getAttachmentList(){
  //   return this.globalData.attachmentList;
  // },
  // setAttachmentList(list){
  //   this.globalData.attachmentList = list
  // },
})