// pages/epidemic/isolation/isolation.js
var sliderWidth = 96; // 需要设置slider的宽度，用于计算中间位置
const util = require('../../../utils/util');
const auth = require('../../../core/auth');
const app = getApp();
const getService = 'epidemic/getOutingList';
const sendSignUrl = 'Attendance/SendSign';
const cancelApproveUrl = 'Attendance/CancelSign';
const getPreventionFormListService = 'epidemic/getPreventionFormList';
const getProgressUrl = 'Attendance/GetApproveList';
Page({

  /**
   * 页面的初始数据
   */
  data: {
      staffList:[],
      showProcess:false,
      steps:[],
    },
    onLoad: function (options) {
      console.log(options);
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
  },
  async loadData(){
    const userInfo = app.getUserInfo();
    wx.showLoading({
      title: '加载中...',
    })
    var params ={
      empno:userInfo.EMPNO,
      staff:true
    }
    try{
        let getRes = await auth.request('GET', getService,  params);
        var list =getRes.data.result?getRes.data.result:[]
        this.setData({
          staffList:list,
        })
      wx.hideLoading()
    }catch(e){
      wx.hideLoading()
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
    debugger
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
    }else{
      wx.showToast({
        title: '当前单据不能取消送签',
        icon:'none'
      })
    }
  },
  async toSign(e){
    debugger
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
   debugger
    if(typeName=='staff' && item.staffList.length==0){
      wx.showToast({title: '请先填写防疫申请，再提交签核',icon:'none'});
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
      wx.showToast({
        title: '该单据已提交签核',
        icon:'none'
      })
    }
  },
  async sendCancel(item,statusName,KIND,DOCNONAME){
    
    wx.showLoading({
      title: '正在取消送签...',
    })
    const userInfo = app.getUserInfo()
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
  async showSignProgress(e){
    console.log(e);
    var {item} = e.detail;
    let postRes = await auth.request('GET', getProgressUrl,  {docNum:item['STAFFAUDIT_DOCNO']});
    console.log(postRes.data);
    this.setData({
      showProcess:true,
      steps:postRes.data
    })
  },
  async showErrMessage(e){
    console.log(e);
    var {item} = e.detail;
    let postRes = await auth.request('GET', getProgressUrl,  {docNum:item['STAFFAUDIT_DOCNO']});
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
  tapDialogButton(e){
    this.setData({
      showProcess:false
    })
  },
  //防疫详情
  toStaffDetail(e){
    var {item,backType} = e.detail;
    //如果数量够了就不用新增了
    var data={
      DOCNO:item.DOCNO,
      ID:item.ID,
      type:'outing',
      backType:backType,
      STAFFDOCNO:item.STAFFAUDIT_DOCNO
    }
    //新增
    
    var list=item.staffList;
    if(list.length==0 && (item.STAFFAUDIT_STATUS!='APPROVED' && item.STAFFAUDIT_STATUS!='WAITING') ){
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/staffauditdetail/staffauditdetail?item='+queryBean 
      })
    }else if(list.length!=0 && (item.STAFFAUDIT_STATUS!='APPROVED' && item.STAFFAUDIT_STATUS!='WAITING') ){
      debugger
      data.staffItem=list[0];
      var queryBean = JSON.stringify(data)
      wx.navigateTo({
        url:'/pages/epidemic/outing/staffauditdetail/staffauditdetail?item='+queryBean 
      })
    }else{
      wx.showToast({
        title: '不能新增/编辑防疫申请',
        icon: 'none'
      })
    }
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