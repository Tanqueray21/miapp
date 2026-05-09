// pages/eks/create-temp-maintain/create-temp-maintain.js
import moment from 'moment';
//const promisify = require('../../../lib/promisify.js');
const postUrl="eks/createTempMaintain";
//const util = require('../../../utils/util');
const auth = require('../../../core/auth');
const app = getApp();
const  getMaintainUser="eks/getMaintainUser?"
const getLocationList = 'asset/getLocationList';
const getMaintainDeptList = 'eks/getMaintainDept?';
Page({

  /**
   * 页面的初始数据
   */
  data: {
      header:{MAINTAIN_EMPNO:'',MAINTAIN_DATE:"",REMARK:"",SERIAL_NUMBER:"",MACHINE_NAME:"",
      DEPTNO:"",LOCATION:'MKL.000'},
      picker:{empIndex:0,deptIndex:0},
      maintainItem:[""],
      locationList:[],
      employeeList:[],
      deptList:[],
      popupShow:false,
      calendar:{showCalendar: false,
        maxDate: new Date().setDate(new Date().getDate()+7),
        minDate: new Date().getTime() }
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad:async function(options) {
    // 獲取登錄User的部門編號
    let user = app.getUserInfo();
    let res = await auth.request('GET', getLocationList,{ 
      companyID:app.getCompany().COMPANY_ID});
      let deptRes = await auth.request('GET', getMaintainDeptList,{ 
        COMPANY_CODE:app.getCompany().COMPANY_ID});  

       let employeeRes = await auth.request('GET', getMaintainUser+'DEPTNO='+user.DEPTNO , {});
    let locationTemp = [],deptList=[];
    
    if (res && res.data && res.data.length > 0) {
      for (let i = 0; i < res.data.length; i++) {
        locationTemp.push(res.data[i].LOCATION);
      }
    }

    if(deptRes&& deptRes.data && deptRes.data.code==0){
      deptList=deptRes.data.depts;
    }

    this.setData({
    locationList: locationTemp,
      deptList:deptList
    });
    wx.lin.initValidateForm(this);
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
  /*
自定義function
   */
  scanCode:async  function(){
    const  that=this;
    wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: function(res) {
        that.setData({
          header: Object.assign(that.data.header, {
            SERIAL_NUMBER: res.result
          })
        });
       },
      fail: function(res) {   
        wx.showToast({
          title: '扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });
  },
  changeSerialNumber(e){
    console.log(e);
    this.setData({
      header: Object.assign(this.data.header, {
        SERIAL_NUMBER: e.detail.value
      })
  })
},
  onChangeDate(e){
    let header = this.data.header;
    header.MAINTAIN_DATE = moment(new Date(e.detail)).format('YYYY/MM/DD');
    this.setData({
      header: header,
      calendar: Object.assign(this.data.calendar, {
        showCalendar: false
      })
    });
  },
  showDatePicker() {
    this.setData({
      calendar: Object.assign(this.data.calendar, {
        showCalendar: true
      })
    })
  },
  addItems(){
    let maintainItems=this.data.maintainItem;
    maintainItems[maintainItems.length]="";
    this.setData({maintainItem:maintainItems});
  },
  deleteItems(e){
    console.log(e);
    let   index=e.currentTarget.id;
    let maintainItems=this.data.maintainItem;
    maintainItems.splice(index,1);
    this.setData({maintainItem:maintainItems});
  },
  changeMaintainItem(e){
    let   index=e.currentTarget.id;
    let maintainItems=this.data.maintainItem;
    maintainItems[index]=e.detail.value;
    this.setData({maintainItem:maintainItems});
  },
  setMaintainItem(){
    this.setData({popupShow:true});
  },
  sureMaintainItems(){
    this.setData({popupShow:false});
  },
  maintainUserChange(e){
    if(e.detail.value!='00'){
    this.setData({
      header: Object.assign(this.data.header, {
        MAINTAIN_EMPNO: this.data.employeeList[e.detail.value].EMPNO
      }),picker:Object.assign(this.data.picker, {
        empIndex: e.detail.value
      })
    });
  }
  },
  maintainDeptChange:async  function(e){
    let   deptno= this.data.deptList[e.detail.value].MAINTAIN_DEPT;
    let  employeeList;
    if(deptno=='00'){
      deptno='';
      employeeList=[];
    }else{
      let employeeRes = await auth.request('GET', getMaintainUser,{COMPANY_CODE:app.getCompany().COMPANY_ID,DEPTNO:deptno});
      employeeList=employeeRes.data;
    }
    this.setData({
      employeeList:employeeList,
      header: Object.assign(this.data.header, {
        DEPTNO: deptno,
        MAINTAIN_EMPNO:""
      }),picker: {
        deptIndex: e.detail.value,
        empIndex:0
      }
    });
  },
  submit:async  function (){
    if(!this.Validation()){return false;}
    let user = app.getUserInfo();
    let header=this.data.header;
    header.COMPANY_CODE=app.getCompany().COMPANY_ID;
    let create= await auth.request('POST', postUrl, {
      maintainItem:this.data.maintainItem,
      header:header,
      EMPNO:user.EMPNO
    });

    if(create && create.data.code==0){
      wx.showToast({
        title: '創建保養資料成功',
        duration: 1000,
        icon: 'none'
      });
    }else{
      wx.showToast({
        title: create.data.message,
        duration: 1000,
        icon: 'none'
      });
    }

  },
  changeMachineName(e){
    this.setData({
      header: Object.assign(this.data.header, {
        MACHINE_NAME: e.detail.value
      })
    });
  },
  locationChange(e) {
    this.setData({
      header: Object.assign(this.data.header, {
        LOCATION: this.data.locationList[e.detail.value]
      })
    });
  },
  changeRemark(e){
    this.setData({ header: Object.assign(this.data.header, {
      REMARK:e.detail.value
    })
  });
  },
  Validation(){
   let header=this.data.header;
   if(header.DEPTNO==''){
    wx.showToast({
      title: '請指定保養部門',
      duration: 1000,
      icon: 'none'
    });
    return false;
   }
    if(header.MAINTAIN_EMPNO==''){
      wx.showToast({
        title: '請指定保養人',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    if(header.MAINTAIN_DATE==''){
      wx.showToast({
        title: '請指定保養時間',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    if(header.SERIAL_NUMBER==''){
      wx.showToast({
        title: '請輸入設備編號',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    if(header.MACHINE_NAME==''){
      wx.showToast({
        title: '請指定機型',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    if( this.data.maintainItem.length<1){
      wx.showToast({
        title: '請輸入保養項目',
        duration: 1000,
        icon: 'none'
      });
      return false;
    }
    return true;
  }

});