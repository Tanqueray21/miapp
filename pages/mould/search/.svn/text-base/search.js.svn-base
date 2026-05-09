import moment from 'moment';
const app = getApp();
const auth = require('../../../core/auth');
const promisify = require('../../../lib/promisify.js');
Page({

  /**
   * 页面的初始数据
   */
  data: {
    statusList:[
      {
        STATUS:'NEW',
        CNSTATUS:'待簽核'
      },
      {
        STATUS:'WAITING',
        CNSTATUS:'簽核中'
      },
      {
        STATUS:'APPROVED',
        CNSTATUS:'簽核通過'
      },
      {
        STATUS:'CANCELED',
        CNSTATUS:'簽核取消'
      },
      {
        STATUS:'REJECTED',
        CNSTATUS:'被退件'
      },
      {
        STATUS:'RECEIVED',
        CNSTATUS:'制製中'
      },
      {
        STATUS:'ADVANCED',
        CNSTATUS:'再製作'
      },
      {
        STATUS:'MAKED',
        CNSTATUS:'待驗收'
      },
      {
        STATUS:'CHECKED',
        CNSTATUS:'已驗收'
      },
      {
        STATUS:'FINISHED',
        CNSTATUS:'已結案'
      },
    ],
    typeList:[
      {
        NAME:'',
        VALUE:''
      },
      {
        NAME:'內製',
        VALUE:'內製'
      },
      {
        NAME:'外製',
        VALUE:'外製'
      },
    ],
    searchData:{
      page:'search',
      id: '',
      is_outside:'',
      md_no:'',
      machine:'',
      status:'',
      userempno:'',
      s_create_date:moment().startOf('month').format('YYYY-MM-DD'),
      e_create_date:moment().endOf('month').format('YYYY-MM-DD')
    },
    page:'',
    isEngineer:false,
   
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    // 獲取user角色權限
    let isEngineer=  auth.hasPrivilege('MOULD_ENGINEER','mould/comfirm');
    this.setData({
      isEngineer: isEngineer,
      page:options.page 
    })
  },

  scanCode: async function () {
    const upload = promisify(wx.scanCode);
    try {
      let res = await upload();
      this.setData({
        searchData: Object.assign(this.data.searchData, {
          md_no: res.result
        })
      });
      this.search();
    } catch (error) {
      wx.showToast({
        title: '扫描失败',
        duration: 1000,
        icon: 'none'
      })
    }
  },

  // 單據號
  mdnoKeyIn(e) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        md_no: e.detail.value
      })
    })
  },

  clearMDnoInput() {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        md_no: ''
      })
    })
  },

  // 機種名
  machineKeyIn(e) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        machine: e.detail.value
      })
    })
  },

  clearMachineInput() {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        machine: ''
      })
    })
  },

  // 單據類型
  selectType(e){
    let is_outside = '';
    if(e.detail.id == '外製'){
      is_outside = 'Y';
    }else {
      is_outside = 'N';
    }
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        is_outside: is_outside
      })
    })
  },

  // 單據狀態
  selectStatus(e){
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        status: e.detail.id
      })
    })
  },

  // 開始日期
  stimeChange(idate) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        s_create_date: idate.detail.value
      })
    })
  },

  // 結束日期
  etimeChange(idate) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        e_create_date: idate.detail.value
      })
    })
  },

  // 重置
  reset(){
    this.select1 = this.selectComponent('#select-status');
    this.select2 = this.selectComponent('#select-types');
    this.select1.clean();
    this.select2.clean();
    
    this.setData({
      searchData:{
        page:'search',
        id: '',
        is_outside:'',
        md_no:'',
        machine:'',
        status:'',
        userempno:'',
        s_create_date:moment().startOf('month').format('YYYY-MM-DD'),
        e_create_date:moment().endOf('month').format('YYYY-MM-DD')
      },
    })
  },

  // 查詢
  search(){
    let userInfo = app.getUserInfo();
    let condition = this.data.isEngineer ? this.data.searchData : Object.assign(this.data.searchData, {'userempno': userInfo.EMPNO});
    condition.machine = encodeURIComponent(condition.machine);
   //如果有單據號和機種名，清楚日期
   if(condition.md_no !=='' || condition.machine !==''){
    condition.s_create_date = '';
    condition.e_create_date = '';
   }else if(condition.md_no =='' && condition.machine =='' && condition.s_create_date =='' && condition.e_create_date ==''){
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        s_create_date:moment().startOf('month').format('YYYY-MM-DD'),
        e_create_date:moment().endOf('month').format('YYYY-MM-DD')
      })
    })
   }
    wx.navigateTo({
      url: '/pages/mould/list/list?page=search&data='+JSON.stringify(condition)
    })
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

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})