// pages/epidemic/outing/outing.js
var sliderWidth = 96; // 需要设置slider的宽度，用于计算中间位置
const util = require('../../../utils/util');
const auth = require('../../../core/auth');
const app = getApp();
const getService = 'epidemic/getOutingList';
const sendSignUrl = 'Attendance/SendSign';
const cancelApproveUrl = 'Attendance/CancelSign';
const getPreventionFormListService = 'epidemic/getPreventionFormList';
const getProgressUrl = 'Attendance/GetApproveList';
const getBackTimes='safety/getData';
const quitOutFormEmailUrl ='epidemic/quitOutFormEmail'
Page({

  /**
   * 页面的初始数据
   */
  data: {
      tabs: [ "出行", "待返顺","待返岗"],
      btnArr:['出行单','日常监测单'],
      activeIndex: 2,
      btnIndex:0,
      outItemList:[],
      backItemList:[],
      backWorkItemList:[],
      dailyItemList:[],
      staffList:[],
      showProcess:false,
      steps:[],
    },
    onLoad: function (options) {
      console.log(options);
      if(options.activeIndex){
        this.setData({
          activeIndex: options.activeIndex
      });
      }
    },
    tabClick: function (e) {
        this.setData({activeIndex: e.currentTarget.id});
        this.loadData()
    },
    bindPickChange(e){
      const { field,arr } = e.currentTarget.dataset

      let value =e.detail.value;
      this.setData({[`${field}`]: value});
      
      //出行单
      if(value==0){this.loadData();}
      //日常监测单
      if(value==1){this.loadDailyData()}
      
      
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
      this.loadData();
      //this.loadDailyData();
  },
  async loadData(){
    const userInfo = app.getUserInfo();
    wx.showLoading({
      title: '加载中...',
    })
    var params ={
      empno:userInfo.EMPNO,
    }
    if(this.data.activeIndex==1){params.back=true}
    if(this.data.activeIndex==2){params.backwork=true}
    try{
      let getRes = await auth.request('GET', getService,  params);
      console.log('getRes',getRes);
      var list=getRes.data.result.map(item=>{
        var arr=[];
        var step=0;
        var bool=[
         {key:'o',value:true,status:'STATUS'},
         {key:'b',value:item.RISK_FLAG=='Y',status:'BACK_STATUS'},
         {key:'bw',value:item.backwork,status:'BACKWORK_STATUS'},
         {key:'st',value:item.staff,status:'STAFFAUDIT_STATUS'},
        ]        
        bool.forEach((i,index)=>{
          if(i.value){
            arr.push(i.key);
            if(item[i.status]=='APPROVED') step= step+1
          }
        })
        item.stepType = arr.join('-')
        if(item.STATUS=='VOID') step=-1;
        item.step = step
        return item
      })
      this.setData({
        outItemList:this.data.activeIndex==0?list:this.data.outItemList,
        backItemList:this.data.activeIndex==1?list:this.data.backItemList,
        backWorkItemList:this.data.activeIndex==2?list:this.data.backWorkItemList,
      })
      wx.hideLoading()
    }catch(e){
      wx.hideLoading()
    }
    
  },
  async loadDailyData(){
    const userInfo = app.getUserInfo();
    var params={
      empno:userInfo.EMPNO,
      getRisk:true,
    }
    let getRes = await auth.request('GET', getPreventionFormListService,  params);
      console.log('getRes',getRes)
      try{
      var dailyItemList=getRes.data.result.map(item=>{
        var step=0
        var bool=[
         {key:'i',value:true,status:'STATUS'},
         {key:'st',value:item.dailystaffList,status:'STAFFAUDIT_STATUS'},
         {key:'bw',value:true,status:'BACKWORK_STATUS'},
        ]        
        bool.forEach((i,index)=>{
          if(i.value){
            if(item[i.status]=='APPROVED') step= step+1
          }
        })
        item.stepType = 'i-st-bw'
        item.step = step
        return item
      })
      this.setData({
        dailyItemList:dailyItemList ||[]
      })
      }catch(e){
        console.log(e)
      }
  },
  newOuting(){
    wx.navigateTo({
      url:'/pages/epidemic/outing/outingdetail/outingdetail',  
    })
  },
  toOutDetail(e){
      console.log(e);
      var item = e.detail.item;
      if(item.STATUS!='APPROVED' && item.STATUS!='WAITING' ){
        var queryBean = JSON.stringify(item)
        wx.navigateTo({
          url:'/pages/epidemic/outing/outingdetail/outingdetail?item=' + queryBean,  
        })
      }else{
        wx.showToast({
          title: '单据不能编辑',
          icon: 'none'
        })
      }
  },
  //出行送签
  cancelSign(e){
    console.log(e);
    var {item,typeName} = e.detail;
    var statusName,KIND,DOCNONAME,content;
    if(typeName=='out'){statusName='STATUS';KIND='MHTEPOUT';DOCNONAME='DOCNO';content='是否确认取消行程'}
    if(typeName=='back'){statusName='BACK_STATUS';KIND='MHTEPBACK';DOCNONAME='BACK_DOCNO';content='是否确认取消送签'}
    if(typeName=='backwork'){statusName='BACKWORK_STATUS';KIND='MHTEPBACKWORK';DOCNONAME='BACKWORK_DOCNO';content='是否确认取消送签'}
    if(typeName=='daily'){statusName='STAFFAUDIT_STATUS';KIND='MHTEPDAILYSTAFF';DOCNONAME='STAFFAUDIT_DOCNO';content='是否确认取消送签'}
    if(typeName=='dailybw'){statusName='BACKWORK_STATUS';KIND='MHTEPDAILYBW';DOCNONAME='BACKWORK_DOCNO';content='是否确认取消送签'}
    if(typeName=='staff'){statusName='STAFFAUDIT_STATUS';KIND='MHTEPSTAFFAUDIT';DOCNONAME='STAFFAUDIT_DOCNO';content='是否确认取消送签'}
    var that = this;
    if(item[statusName]=='WAITING'){
      wx.showModal({
        title: '注意',
        content: content,
        success (res) {
          if (res.confirm) {
            that.sendCancel(item,statusName,KIND,DOCNONAME)
          } else if (res.cancel) {
         
          }
        }
      })
    }
    else if(typeName=='out' && item[statusName]=='APPROVED' && !item.BACK_STATUS && !item.BACKWORK_STATUS ){
      wx.showModal({
        title: '注意',
        content: '你的出行计划已审核，是否确认取消出行',
        success (res) {
          if (res.confirm) {
            that.sendQuitCancel(item.ID) //取消的邮件和改变状态为VOID
      
          } else if (res.cancel) {
          }
        }
      })
    }
    else{
      wx.showToast({
        title: '当前单据不能取消',
        icon:'none'
      })
    }
  },
  async toSign(e){
    console.log(e);
    var {item,typeName} = e.detail;
    var statusName,KIND,DOCNONAME;
    if(typeName=='out'){statusName='STATUS';KIND='MHTEPOUT';DOCNONAME='DOCNO'}
    if(typeName=='back'){statusName='BACK_STATUS';KIND='MHTEPBACK';DOCNONAME='BACK_DOCNO'}
    if(typeName=='backwork'){statusName='BACKWORK_STATUS';KIND='MHTEPBACKWORK';DOCNONAME='BACKWORK_DOCNO'}
    if(typeName=='daily'){statusName='STAFFAUDIT_STATUS';KIND='MHTEPDAILYSTAFF';DOCNONAME='STAFFAUDIT_DOCNO';}
    if(typeName=='dailybw'){statusName='BACKWORK_STATUS';KIND='MHTEPDAILYBW';DOCNONAME='BACKWORK_DOCNO';}
    if(typeName=='staff'){statusName='STAFFAUDIT_STATUS';KIND='MHTEPSTAFFAUDIT';DOCNONAME='STAFFAUDIT_DOCNO'}
    var that = this;
    const userInfo = app.getUserInfo();
    //出行-- 判断返顺 返岗有无填写
    //返岗-- 日常
    if(typeName=='back' && item.backList.length==0){
      wx.showToast({title: '请先填写返顺申请，再提交签核',icon:'none'});
      return;
    }
    if(typeName=='backwork' && item.backWorkList.length==0){
      wx.showToast({title: '请先填写返岗申请，再提交签核',icon:'none'});
      return;
    }
    if(typeName=='out' && item.STATUS=='VOID'){
      wx.showToast({title: '行程已取消，请重新编辑出行计划',icon:'none'});
      return;
    }
    if(item[statusName]!='APPROVED' && item[statusName]!='WAITING'){
      wx.showLoading({
        title: '正在提交...',
      })
      let sendData = {
        KIND: KIND, 
        DOCNO: item[DOCNONAME],
        EMPNO: userInfo.EMPNO
      };
      let postRes = await auth.request('POST', sendSignUrl,  sendData);
      if(postRes.statusCode==200){
        this.loadData();
        wx.hideLoading()
      }else{
        wx.showToast({
          title: '提交失败，请再试一次',
          icon: 'none',
          duration: 2000
        });
        wx.hideLoading()
      }
    }else{
      wx.showToast({title: '该单据已提交签核',icon:'none'})
    }
  },
  async sendQuitCancel(id){
    wx.showLoading({
      title: '正在取消送签...',
    })
    let postRes = await auth.request('POST', quitOutFormEmailUrl, {id:id})
     if(postRes.statusCode==200){
      wx.hideLoading();
      wx.showToast({
        title: '取消成功！',
        icon:'none'
      })
      this.loadData();
    }else{
      wx.showToast({
        title: '提交失败，请再试一次',
        icon: 'none',
        duration: 2000
      });
      wx.hideLoading()
    }
  },
  async sendCancel(item,statusName,KIND,DOCNONAME){
    
    wx.showLoading({
      title: '正在取消送签...',
    })
    let sendData = {
      KIND: KIND,
      DOCNO: item[DOCNONAME]
    };
    let postRes = await auth.request('POST', cancelApproveUrl, sendData)
     if(postRes.statusCode==200){
      wx.hideLoading();
      wx.showToast({
        title: '取消成功！',
        icon:'none'
      })
      this.loadData();
    }else{
      wx.showToast({
        title: '提交失败，请再试一次',
        icon: 'none',
        duration: 2000
      });
      wx.hideLoading()
    }
  },
  
  toBackDetail(e){
    var item = e.detail.item;
    var backitemIndex = e.detail.index;
    //如果数量够了就不用新增了
    var data={
      DOCNO:item.DOCNO,
      ID:item.ID,
      D_PROVINCE:item.D_PROVINCE,
      D_CITY:item.D_CITY,
      D_REGION:item.D_REGION,
      backMaxTime:item.backMaxTime,
      PLAN_OUT_TIME:item.PLAN_OUT_TIME,
      backMaxInterval:item.backMaxInterval||0,
      BACK_DOCNO:item.BACK_DOCNO,
      BACK_STATUS:item.BACK_STATUS,
      riskDegree:item.riskDegree,
      provinceKey:item.PROVINCE_FLAG=='OUT_PROVINCE'?'out_province':'in_province'
    }
    //新增
    if(typeof(backitemIndex) == "undefined" ){
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/backdetail/backdetail?item='+queryBean 
      })
    }else if(typeof(backitemIndex) != "undefined"   ){
      data.backListItem=item.backList[backitemIndex];
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/backdetail/backdetail?item='+queryBean 
      })
    }else{
      wx.showToast({
        title: '禁止新增/编辑返顺申请',
        icon: 'none'
      })
    }
  },
  toBackWorkDetail(e){
    var item = e.detail.item;
    var backWorkitemIndex = e.detail.index;
    //如果数量够了就不用新增了
    var data={
      ID:item.ID,
      DOCNO:item.DOCNO,
      backWorkMaxTime:item.backWorkMaxTime,
      backWorkMaxInterval:item.backWorkMaxInterval||0,
      type:'outing',
      PLAN_OUT_TIME:item.PLAN_OUT_TIME,
      BACKWORK_DOCNO:item.BACKWORK_DOCNO,
      BACKWORK_STATUS:item.BACKWORK_STATUS,
      riskDegree:item.riskDegree,
      provinceKey:item.PROVINCE_FLAG=='OUT_PROVINCE'?'out_province':'in_province',
      STAFFAUDIT_STATUS:item.STAFFAUDIT_STATUS
    }
    //新增
    if(typeof(backWorkitemIndex) == "undefined" ){
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/backworkdetail/backworkdetail?item='+queryBean 
      })
    }else if(typeof(backWorkitemIndex) != "undefined" ){
      data.backWorkListItem=item.backWorkList[backWorkitemIndex];
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/backworkdetail/backworkdetail?item='+queryBean 
      })
    }else{
      wx.showToast({
        title: '该出行单据，不用再新增返岗申请',
        icon: 'none'
      })
    }
  },
  //日常监测单
  todailyDetail(e){
      console.log(e);
      var item = e.detail.item;
      if(!item.STAFFAUDIT_STATUS){
        var queryBean = JSON.stringify(item)
        wx.navigateTo({
          url:'/pages/epidemic/daily/dailydetail/dailydetail?item=' + queryBean,  
        })
      }else{
        wx.showToast({
          title: '当前单据不能再编辑',
          icon: 'none'
        })
      }
  },

  dailyToSign(e){
    console.log(e);
    var item = e.detail.item;
  },
  dailyCancelSign(e){
    console.log(e);
    var item = e.detail.item;
    
  },
  dailytoBackWorkDetail(e){
    console.log(e);
    var item = e.detail.item;
    var message=''
    if(item.STATUS!='APPROVED'){
      message='综合防疫单据未审核，请先审核通过';
    }else if(item.HEALTH_CODE=='绿码' && item.NUCLEIC_ACID_TEST=='阴性'){
      message='该单据暂无风险'
    }else{
      var data={
        formDOC:item.DOCUMENTCODE,
        formId:item.ID,
        type:'daily',
      }
      if(item.backWorkList && item.backWorkList.length>0){
        data.backWorkListItem=item.backWorkList[0];
      }
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/backworkdetail/backworkdetail?item='+queryBean 
      })
    }
    if(message){
      wx.showToast({
        title: message,
        icon:'none',
        duration: 3000
      })
    }
    
  },
  async showSignProgress(e){
    console.log(e);
    var {item,typeName} = e.detail;
    var DOCNONAME;
    if(typeName=='out'){DOCNONAME='DOCNO';}
    if(typeName=='back'){DOCNONAME='BACK_DOCNO';}
    if(typeName=='backwork'){DOCNONAME='BACKWORK_DOCNO';}
    let postRes = await auth.request('GET', getProgressUrl,  {docNum:item[DOCNONAME]});
    console.log(postRes.data);
    this.setData({
      showProcess:true,
      steps:postRes.data
    })
  },
  tapDialogButton(e){
    this.setData({
      showProcess:false
    })
  },
  async showErrMessage(e){
    console.log(e);
    var {item,typeName} = e.detail;
    var DOCNONAME;
    if(typeName=='out'){DOCNONAME='DOCNO';}
    if(typeName=='back'){DOCNONAME='BACK_DOCNO';}
    if(typeName=='backwork'){DOCNONAME='BACKWORK_DOCNO';}
    let postRes = await auth.request('GET', getProgressUrl,  {docNum:item[DOCNONAME]});
    console.log(postRes.data);
    var info = postRes.data[0].INFO.find(item=>{
      return item.STATUS=='Rejected'
    })
    wx.showToast({
      title: info.COMMENTS,
      icon:'none',
      duration:3000
    })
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