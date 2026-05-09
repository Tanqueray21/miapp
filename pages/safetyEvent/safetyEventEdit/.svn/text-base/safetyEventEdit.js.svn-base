// pages/safetyEvent/safetyEventEdit/safetyEventEdit.js
const auth = require('../../../core/auth');
import moment from 'moment';

Page({

  /**
   * 页面的初始数据
   */
  data: {
    deptList: [],
    showDeptList: [],
    formData: {
      ID: 0,
      EHS_DATE: moment(new Date()).format('YYYY/MM/DD'),
      LOCATION: '',
      DEPT: '',
      DEPT_NAME: '',
      TYPE: '工安',
      EHS_LEVEL: '虚惊事件',
      COEFFICIENT: 0,
      LOST_WORKDAY: 0,
      LOST_MONEY: 0,
      DETAIL: ''
    },
    formDataRule: {
      STRING: {
        required: true,
        message: '请检查信息输入完整'
      },
      LOCATION: {
        required: true,
        max: 30,
        message: '请输入地点，最大30个字'
      },
      NUMBER: {
        required: true,
        type: 'float',
        message: '请检查系数/损失工作日/损失金额，必须为数字'
      }
    },
    showCalendar: false,
    maxDate: new Date().getTime(),
    minDate: new Date('2022/01/01').getTime(),
    showDeptSelector: false,
    loading: true,
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
    wx.lin.initValidateForm(this);
    const deptList = (await auth.request('GET', 'safety/getDept')).data;
    if (deptList && deptList.length) {
      this.setData({
        deptList: deptList,
        showDeptList: deptList
      });
    }
    if (options && options.data) {
      let data = JSON.parse(options.data);
      data.EHS_DATE = moment(data.EHS_DATE).format('YYYY/MM/DD');
      this.setData({
        formData: data
      });
    }
    this.setData({
      loading: false
    })
  },

  showDatePicker() {
    this.setData({
      showCalendar: true
    })
  },

  onChangeDate(e) {
    let data = this.data.formData;
    data.EHS_DATE = moment(new Date(e.detail)).format('YYYY/MM/DD');
    this.setData({
      formData: data,
      showCalendar: false
    });
  },

  showDeptSelector() {
    this.setData({
      showDeptSelector: true
    })
  },

  selectDept(e) {
    let data = this.data.formData;
    data.DEPT = e.currentTarget.dataset.dept.DEPTNO;
    data.DEPT_NAME = e.currentTarget.dataset.dept.SHORT_NAME;
    this.setData({
      formData: data,
      showDeptSelector: false
    })
  },

  onSearch(e) {
    const keyword = e.detail.value;
    if (keyword) {
      this.setData({
        showDeptList: this.data.deptList.filter(d => d.DEPTNO.includes(keyword.toUpperCase()) || d.SHORT_NAME.includes(keyword.toUpperCase()))
      });
    } else {
      this.setData({
        showDeptList: this.data.deptList
      })
    }

  },

  closeSearch() {
    this.setData({
      showDeptSelector: false
    })
  },

  typeChange(e) {
    let data = this.data.formData;
    data.TYPE = e.detail.currentKey;
    if (data.TYPE === '工安') {
      data.EHS_LEVEL = '虚惊事件';
    } else if (data.TYPE === '工伤') {
      data.EHS_LEVEL = '轻微伤';
    }
    this.setData({
      formData: data
    })
  },

  submit(e) {
    if (e.detail.isValidate) {
      this.setData({
        loading: true
      });
      auth.request('POST', 'safety/updateEHS', this.data.formData).then(res => {
        if (res.statusCode === 200) {
          wx.lin.showMessage({
            type: 'success',
            content: '提交成功'
          });
          setTimeout(() => {
            wx.navigateBack();
          }, 2000);
        } else {
          this.showErrMsg(res);
        }
      }).catch(err => {
        this.showErrMsg(err);
      });
    }
  },

  submitForm() {
    wx.lin.submitForm('formData');
  },

  showDeleteConfirm() {
    const dialog = this.selectComponent('#dialog');
    dialog.linShow({
      type: 'confirm',
      title: '确认删除？',
      confirmText: '删除',
      confirmColor: 'red'
    });
  },

  delete() {
    this.setData({
      loading: true
    });
    auth.request('DELETE', 'safety/deleteEHS?ID=' + this.data.formData.ID).then(res => {
      if (res.statusCode === 200) {
        wx.lin.showMessage({
          type: 'success',
          content: '删除成功'
        });
        setTimeout(() => {
          wx.navigateBack();
        }, 2000);
      } else {
        this.showErrMsg(res);
      }
    }).catch(err => {
      this.showErrMsg(err);
    });
  },

  showErrMsg(err) {
    console.log(err);
    wx.lin.showMessage({
      type: 'error',
      content: '操作失败'
    });
    this.setData({
      loading: false
    });
  },

  bindInput(e) {
    let item = e.currentTarget.id;
    let formData = this.data.formData;
    formData[item] = e.detail.value ? e.detail.value : e.detail.key;
    this.setData({
      formData: formData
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

    

})