import moment from 'moment';
const app = getApp();
const auth = require('../../../core/auth');
let page = 1;
const pageCount = 7;

Page({

  /**
   * 页面的初始数据
   */
  data: {
    page:'',
    status:'待簽核',
    userInfo:[],
    showList:[],    // 當前頁面顯示的數據（單一page）
    showDataSet:[], // 當前條件的所有數據（所有page）
    AllData:[]      // 所有狀態的單據數據

  },

  /**
   * 生命周期函数--监听页面加载
   * 參數page值德代表不同頁面：
   * 1、 mine    ——我的訂單
   * 2、 confirm ——確認訂單
   * 3、 process ——進度追蹤/版本進階
   * 4、 upload  ——上傳資料
   * 5、 close   ——结案
   * 6、 search   ——單據查詢
   */
  onLoad: async function (options) {
  },


  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {
    if(page * pageCount < this.data.showDataSet.length){
      const addList = this.data.showDataSet.slice(page*pageCount,(page+1)*pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page=page+1;
    }
  },

  // 選項卡切換
  changeTabs(e){
    let status;
    if(typeof(e) == 'object'){
      status = e.detail.activeKey;
    }else {
      status = e;
    }
    let nowdata = [];
    this.setData({
      status: status
    });
    if(this.data.page == 'mine'){
      if(status == '待簽核'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'NEW' || e.STATUS == 'REJECTED' || e.STATUS == 'CANCELED');
      }else if(status =='簽核中'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'WAITING');
      }else if(status =='簽核通過'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'APPROVED');
      }else if(status =='在制作'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'RECEIVED'|| e.STATUS == 'ADVANCED'); 
      }else if(status =='待驗收'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'MAKED');
      }else if(status =='已驗收'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'CHECKED' && e.CNSTATUS !== '待結案');
      }else if(status =='結案'){
        nowdata = this.data.AllData.filter( e=>e.STATUS == 'FINISHED');
      }
    }
    const showList = nowdata.slice(0,pageCount);
    this.setData({
      showDataSet:nowdata,
      showList:showList
   })
  },

  // async search(e){
  //   let res = await auth.request('GET', 'mould/getSearchData', {
  //     condition: e.detail.value,
  //     userid: this.data.userInfo.ID
  //   });
  //   res.data.forEach(e => {
  //     e.CREATION_DATE = moment(e.CREATION_DATE).format('YYYY-MM-DD HH:mm:ss');
  //     if(e.STATUS == 'CHECKED' && e.REPORT_IMG !== '' && e.MOULD_IMG !== '' ){
  //       e.CNSTATUS = '待結案';
  //     }
  //   });
  //   this.setData({
  //     showDataSet:res.data
  //   })
  // },

  goToDetail(e){
    //  var dataitem = JSON.stringify(e.currentTarget.dataset.item)
     var dataitem = e.currentTarget.dataset.item;
     wx.navigateTo({
      url: '/pages/mould/detail/detail?dataID=' + dataitem.ID + '&page=' + this.data.page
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
  onShow: async function () {
    // 获取当前小程序的页面栈
    let pages = getCurrentPages();
    // 数组中索引最大的页面--当前页面
    let currentPage = pages[pages.length-1];
    // 打印出当前页面中的 options

    page = 1;
    let userInfo = app.getUserInfo();
    wx.showLoading({
      title: '加載中',
      mask: true,
    })
    let condition = {
      'page' :currentPage.options.page
    };
    if(currentPage.options.page == 'search'){
     let datas = JSON.parse(currentPage.options.data);
     datas.machine = datas.machine !=='' ? decodeURIComponent(datas.machine) : datas.machine;
     condition = datas;
    }else if(currentPage.options.page == 'mine'){// 我的訂單
      condition = Object.assign(condition, {'userempno': userInfo.EMPNO});
    }
    let res1 = await auth.request('GET', 'mould/getDataList', condition);
    let alldata= [],newdata = [],showList = [];
    if(res1&&res1.data.length>0){
      res1.data.forEach(e => {
        e.CREATION_DATE = moment(e.CREATION_DATE).format('YYYY-MM-DD HH:mm:ss');
      });
      if(currentPage.options.page == 'mine'){// 我的訂單
        alldata = res1.data;
        this.setData({
          page:currentPage.options.page,
          AllData:alldata
        });
        this.changeTabs(currentPage.data.status);
        newdata = this.data.showDataSet;
      }else if(currentPage.options.page == 'search') {// 訂單查詢
        alldata = res1.data;
        newdata = alldata;
      }else if(currentPage.options.page == 'confirm') {// 確認訂單
        alldata = res1.data.filter( e=>e.STATUS == 'APPROVED');
        newdata = alldata;
      }else if(currentPage.options.page == 'process') {// 跟蹤進度、版本進階
        alldata = res1.data.filter( e=>e.STATUS == 'RECEIVED' || e.STATUS == 'ADVANCED');
        newdata = alldata;
        // newdata = alldata.filter( e=>e.MAKING_FLAG == 0);
      }else if(currentPage.options.page == 'upload') {// 上傳資料
        alldata = res1.data.filter( e=>e.STATUS == 'MAKED' || e.STATUS == 'CHECKED');
        newdata = alldata;
      }else if(currentPage.options.page == 'close') {// 結案
        alldata = res1.data.filter( e=>e.STATUS == 'CHECKED' && e.REPORT_IMG !== null);
        newdata = alldata;
      }
    }
    wx.hideLoading();
    showList = newdata.length > 0 ? newdata.slice(0,pageCount) : [];
    this.setData({
      userInfo:userInfo,
      page:currentPage.options.page,
      showList:showList,
      showDataSet:newdata,
      AllData:alldata
    })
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
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})