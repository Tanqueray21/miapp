import moment from 'moment';
const regeneratorRuntime = require("../../../lib/regeneratorRuntime");
const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const app = getApp();
const getEmpInfo = 'dorm/getEmpInfo';
const getProperty = 'dorm/getProperty';
const updateUrl = 'dorm/selfApply';
const roomSearch = 'dorm/roomSearch';
const deleteUrl = 'dorm/selfDelete';
const sendSignUrl = 'Attendance/SendSign';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    buildList: [{
      BUILD_ID: 7,
      BUILD_NAME: 'Q'
    }, {
      BUILD_ID: 8,
      BUILD_NAME: 'S'
    }],
    selectBuild: '',
    propertyList: [],
    checkProperty: [],
    formData: {
      ID: 0,
      COMPANY_ID: 'MSL',
      TYPE: 1,
      STATUS: "NEW",
    },
    userName: '',
    empno: '',
    hasLiveIn: false,
    requiredRules: {
      required: true,
    },
    showLoading: true,
    selectBedData: null,
    selectBedFlag: false,
    finishDate: null,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    let userInfo = app.getUserInfo();
    let closeDate = new Date();
    closeDate.setDate(closeDate.getDate() + 7);
    await auth.request('GET', getEmpInfo, {
      empno: userInfo.EMPNO
    }).then(async (res) => {
      this.setData({
        userName: userInfo.NICK_NAME,
        empno: userInfo.EMPNO,
        formData: Object.assign(this.data.formData, {
          EMPNO: userInfo.EMPNO,
          SEX: res.data[0].SEX,
          EMPTYPE: res.data[0].TYPE,
          GRADE: res.data[0].GRADE,
          EDU: res.data[0].EDU,
          ROOM_ID: res.data[0].ROOM_ID,
          BED_ID: res.data[0].BED_ID,
          BED_STATUS: res.data[0].BED_STATUS,
          BED_NAME: res.data[0].BED_NAME
        }),
        hasLiveIn: res.data[0].ROOM_ID && (res.data[0].BED_STATUS === '4' || res.data[0].BED_STATUS === '5' || res.data[0].BED_STATUS === '6') ? true : false,
        finishDate: moment(closeDate).format('YYYY-MM-DD')
      })
      if (this.data.hasLiveIn) {
        await auth.request('GET', roomSearch, {
          ROOM_ID: this.data.formData.ROOM_ID
        }).then(res => {
          this.setData({
            formData: Object.assign(this.data.formData, {
              ROOM: res.data[0]
            })
          })
        })
      }
    })
    await auth.request('GET', getProperty, {
      company_id: 'MSL'
    }).then(res => {
      let propertyTemp = res.data
      for (let index = 0; index < propertyTemp.length; index++) {
        propertyTemp[index].checked = false
      }
      this.setData({
        propertyList: propertyTemp,
        showLoading: false
      })
    })


    wx.lin.initValidateForm(this)
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },
  buildChange(e) {
    this.setData({
      selectBuild: e.detail.name
    })
  },

  onPropertyChange(e) {
    let list = this.data.propertyList
    let checkList = []
    list.forEach(row => {
      if (row.ID == e.detail.key) {
        row.checked = e.detail.checked
      }
      if (row.checked) {
        checkList.push(row.PROPERTY)
      }
    })
    this.setData({
      propertyList: list,
      checkProperty: checkList
    })

  },

  async search() {
    if (util.isNull(this.data.selectBuild)) {
      wx.showToast({
        title: '请选择宿舍楼栋',
        icon: 'none'
      })
      return
    }
    let form = this.data.formData
    let propertyString = this.data.checkProperty.join(',')
    wx.navigateTo({
      url: '../room-search/room-search?SEX=' + form.SEX + '&ROOM_DL_TYPE=' + form.EMPTYPE + '&BED_AVAILABLE=true&ROOM_PROPERTY=' +
        propertyString + '&BUILD_NAME=' + this.data.selectBuild + '&GRADE=' + form.GRADE + '&EDU=' + form.EDU,
    })
  },

  async submit() {
    wx.showLoading({
      title: '正在提交申请',
    })
    await auth.request('POST', updateUrl, {
      type: 2,
      empno: this.data.empno,
      fromBedId: this.data.formData.BED_ID,
      toBedId: this.data.selectBedData.bed_id,
    }).then(async (res1) => {
      if (res1.statusCode !== 200) {
        wx.hideLoading()
        wx.showToast({
          title: '提交失败，请稍后再试或联系MIS',
          icon: 'none',
          duration: 2000
        });
      } else {
        auth.request('POST', sendSignUrl, {
          KIND: 'MHTDORM',
          DOCNO: res1.data.DOCNO,
          EMPNO: this.data.empno
        }).then((res2) => {
          wx.hideLoading()
          if (res2.statusCode !== 200) {
            auth.request('POST', deleteUrl, {
              DOCNO: res1.data.DOCNO
            })
            wx.showToast({
              title: '提交失败，请稍后再试或联系MIS',
              icon: 'none',
              duration: 2000
            });
          } else {
            wx.navigateBack();
            wx.showToast({
              title: '申请成功',
              icon: 'none'
            })
          }
        })
      }
    }).catch((err) => {
      wx.showToast({
        title: '提交失败，请稍后再试或联系MIS',
        icon: 'none',
        duration: 2000
      });
    })
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    if (this.data.selectBedData && !this.data.selectBedFlag) {
      this.setData({
        selectBedFlag: true
      })
    }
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