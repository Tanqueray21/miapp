const auth = require('../../../core/auth');
const { async } = require('../../../lib/regeneratorRuntime');
const getBillByStatus = 'badMaterial/getBmMasterByStatusPersonID';
const getBmMaster = 'badMaterial/getBmMaster';

const app = getApp();
let page = 1;
const pageCount = 4;

// pages/badMaterial/list/list.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    action: '',
    buttonTitle: "",
    dataList:[],
    showList:[
      // {
      //   ID: '1',
      //   PART_NO: '411',
      //   BILL_NO: '',
      //   CREATE_BY: 'AAA',
      //   CREATE_TIME: '2022/1/1',
      //   STATUS: '待QE签核'
      // }
    ],    // 當前頁面顯示的數據（單一page）
  },

  /**
   * 生命周期函数--监听页面加载
   * acion：用于控制界面的显示，有new, draft, qe, sqe, admin, query
   */
  onLoad: function (options) {
    this.Page = 1;

    // 初始化操作类型 action
    if (typeof(options.action) !== "undefined") {
      this.setData({
        action: options.action
      });
    } else {
      // For Test
      // this.setData({
      //   action: 'draft'
      // });
    }

    let status = "";
    let title = "";

    switch (this.data.action) {
      case 'new':
        break;
      case 'draft':
        // 查询本人draft单据
        status = "DRAFT";
        title = "编辑";
        break;
      case 'qe':
        // 查询待本人签核的单据
        status = "QE";
        title = "签核";
        break;
      case 'sqe':
        // 查询待本人签核的单据
        status = "SQE";
        title = "签核";
        break;
      case 'query':
        title = "查看";
        break;
      case 'admin':
        title = "编辑";
        break;
      default:
        break;
    }

    this.setData({
      buttonTitle: title,
    })

    if(status) {
      this.getBillList(status);
    }
    else {
      // query or admin
      this.query();
    }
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
    if (page * pageCount < this.data.dataList.length) {
      const addList = this.data.dataList.slice(page * pageCount, (page + 1) * pageCount);
      this.setData({
        showList: this.data.showList.concat(addList)
      });
      page = page + 1;
    }
  },

   

  // 跳转明细页
  goToDetail(e) {
    wx.navigateTo({
      url: '/pages/badMaterial/detail/detail?action=' + this.data.action + '&id=' + e.currentTarget.dataset.item
    })
  },

  // 按状态获取单据
  getBillList: async function (status) {
    let userInfo = app.getUserInfo();
    
    let res = await auth.request('GET', getBillByStatus, {
      status: status,
      person: userInfo.EMPNO
    });

    if (res && res.data.length > 0) {
      const showList = res.data.slice(0, pageCount);

      this.setData({
        dataList: res.data,
        showList: showList,
      })
    }
  },

  // 查询
  query: async function () {

    // 获取当前小程序的页面栈
    let pages = getCurrentPages();
    // 数组中索引最大的页面--当前页面
    let currentPage = pages[pages.length-1];

    let condition = JSON.parse(currentPage.options.condition);

    let res = await auth.request('GET', getBmMaster, {
      partNo: condition.partNumber,
      status: condition.status,
      beginTime: condition.startDate,
      endTime: condition.endDate,
    });

    if (res && res.data.length > 0) {
      const showList = res.data.slice(0, pageCount);

      this.setData({
        dataList: res.data,
        showList: showList,
      })
    }
  }

})