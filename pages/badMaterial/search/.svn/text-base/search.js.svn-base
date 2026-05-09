import moment from 'moment';

// pages/badMaterial/search/search.js
Page({
  allStatusList: [{
      id: 1,
      STATUS: 'DRAFT',
      CN_STATUS: '草稿',
    },
    {
      id: 2,
      STATUS: 'QE',
      CN_STATUS: 'QE审核',
    },
    {
      id: 3,
      STATUS: 'SQE',
      CN_STATUS: 'SQE审核',
    },
    {
      id: 4,
      STATUS: 'END',
      CN_STATUS: '完结',
    },
  ],

  /**
   * 页面的初始数据
   */
  data: {
    action: '',
    title: '',
    statusList: [],
    // statusList: [{
    //     id: 1,
    //     STATUS: 'Draft',
    //     CN_STATUS: '草稿',
    //   },
    //   {
    //     id: 2,
    //     STATUS: 'QE',
    //     CN_STATUS: 'QE审核',
    //   },
    //   {
    //     id: 3,
    //     STATUS: 'SQE',
    //     CN_STATUS: 'SQE审核',
    //   },
    //   {
    //     id: 4,
    //     STATUS: 'END',
    //     CN_STATUS: '完结',
    //   },
    // ],
    searchData: {
      partNumber: '',
      status: '',
      startDate: moment().add(-14, 'day').format('YYYY-MM-DD'),
      endDate: moment().format('YYYY-MM-DD'),
    },
    index: 0,
  },

  /**
   * 生命周期函数--监听页面加载
   * 传递参数：
   * acion:用于控制界面的显示，有draft, qe, sqe, admin, query
   * title:传入的标题，以便区分调用源
   */
  onLoad: function (options) {
    let tilte = '';
    if (typeof(options.action) !== "undefined") {

      switch (options.action) {
        // case 'draft':
        //   tilte = '草稿'
        //   this.allStatusList.splice(3, 1);
        //   this.allStatusList.splice(2, 1);
        //   this.allStatusList.splice(1, 1);
        //   this.data.index = 0;
        //   break;
        // case 'qe':
        //   tilte = 'QE审核'
        //   this.allStatusList.splice(3, 1);
        //   this.allStatusList.splice(2, 1);
        //   this.allStatusList.splice(0, 1);
        //   this.data.index = 0;
        //   break;
        // case 'sqe':
        //   tilte = 'SQE审核'
        //   this.allStatusList.splice(3, 1);
        //   this.allStatusList.splice(1, 1);
        //   this.allStatusList.splice(0, 1);
        //   this.data.index = 0;
        //   break;
        case 'query':
          tilte = '查询'
          break;
        case 'admin':
          tilte = '管理'
          this.allStatusList.splice(3, 1);
          this.allStatusList.splice(0, 1);
          break;
        default:
          break;
      }

      this.setData({
        statusList: this.allStatusList,
        action: options.action,
        title: tilte
      });
    } else {
      this.setData({
        title: '查询'
      });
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

  },

   

  // 暂无使用
  statusChange(e) {
    this.setData({
      index: e.detail.value
    })
  },

  // 單據狀態
  selectStatus(e) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        status: e.detail.id
      })
    })
  },

  // 開始日期
  startTimeChange(idate) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        startDate: idate.detail.value
      })
    })
  },

  // 結束日期
  endTimeChange(idate) {
    this.setData({
      searchData: Object.assign(this.data.searchData, {
        endDate: idate.detail.value
      })
    })
  },

  // 重置
  reset() {
    this.select = this.selectComponent('#select-status');
    this.select.clean();

    // this.setData({
    //   searchData: {
    //     partNumber: '',
    //     status: '',
    //     startDate: moment().add(-7, 'day').format('YYYY-MM-DD'),
    //     endDate: moment().format('YYYY-MM-DD'),
    //   },
    // })

    this.setData({
      searchData: Object.assign(this.data.searchData, {
        partNumber: '',
        status: '',
        startDate: moment().add(-14, 'day').format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD'),
      })
    })
  },

  checkinPuts(searchData) {
    let startDate = moment(searchData.startDate).format('YYYY-MM-DD');
    let endDate = moment(searchData.endDate, 'YYYY-MM-DD');

    let days = endDate.diff(startDate, 'day');
    if(days < 0) {
      wx.showToast({
        title: '结束日期大于开始日期',
        icon: 'none'
      });
      return false;
    }

    if(days > 14) {
      wx.showToast({
        title: '时间范围超14天',
        icon: 'error'
      });
      return false;
    }

    if(this.data.action === 'admin' && (!searchData.status || typeof(searchData.status) === "undefined" || searchData.status === "" )) {
      wx.showToast({
        title: '状态必选',
        icon: 'error'
      });
      return false;
    }

    return true;
  },

  // 查詢
  search() {
    // Copy一份对象数据
    var conditionData = JSON.parse(JSON.stringify(this.data.searchData));

    if(!this.checkinPuts(conditionData)) {
      return;
    };

    // 界面上的结束日期加一天
    conditionData.endDate = moment(this.data.searchData.endDate).add(1, 'day').format('YYYY-MM-DD');

    wx.navigateTo({
      url: '/pages/badMaterial/list/list?action=' + this.data.action + '&condition=' + JSON.stringify(conditionData)
    })
  }

})