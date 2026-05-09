
const util = require('../../../utils/util');
const auth = require('../../../core/auth');
const app = getApp();
const getService = 'epidemic/getPreventionFormList';
const sendSignUrl = 'Attendance/SendSign';
const cancelApproveUrl = 'Attendance/CancelSign';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    itemList:[],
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
    let getRes = await auth.request('GET', getService,  {empno:userInfo.EMPNO});
    console.log('getRes',getRes);
    wx.hideLoading();
    if(getRes.data.message=='success'){
      try{
        var itemList=getRes.data.result.map(item=>{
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
          itemList
        })
      }catch(e){
        console.log(e);
      }
    }
    if(getRes.statusCode!='200'){
      wx.showToast({
        title: '请重新请求',
        icon:'none'
      })
    }
  },
  todailyDetail(e){
      console.log(e);
      var item = e.detail.item;
      // if(!item.STAFFAUDIT_STATUS){
        var queryBean = JSON.stringify(item)
        wx.navigateTo({
          url:'/pages/epidemic/daily/dailydetail/dailydetail?item=' + queryBean,  
        })
      // }else{
      //   wx.showToast({
      //     title: '该单据目前不能再编辑',
      //     icon: 'none'
      //   })
      // }
  },
  newDaily(){
    wx.navigateTo({
      url: '/pages/epidemic/daily/dailydetail/dailydetail',
    })
  },
  async toSign(e){
      console.log(e);
      var {item,typeName} = e.detail;
      const userInfo = app.getUserInfo();
      //返岗申请送签
      var statusName,KIND,DOCNONAME;
      if(typeName=='dailybw'){statusName='BACKWORK_STATUS';KIND='MHTEPDAILYBW';DOCNONAME='BACKWORK_DOCNO'}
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
  cancelSign(e){
    console.log(e);
    var {item,typeName} = e.detail;
    var statusName,KIND,DOCNONAME,content;
    if(typeName=='dailybw'){statusName='BACKWORK_STATUS';KIND='MHTEPDAILYBW';DOCNONAME='BACKWORK_DOCNO';content='是否确认取消送签'}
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
  toBackWorkDetail(e){
    debugger
    console.log(e);
    var item = e.detail.item;
    
      var data={
        ID:item.ID,
        type:'daily'
      }

      if(!item.hasOwnProperty('backWorkList')){
        var queryBean = JSON.stringify(data)
        wx.navigateTo({
          url:'/pages/epidemic/outing/backworkdetail/backworkdetail?item='+queryBean 
        })
      }else if(item.hasOwnProperty('backWorkList')){
        data.backWorkListItem=item.backWorkList[0];
        var queryBean = JSON.stringify(data)
        wx.navigateTo({
          url:'/pages/epidemic/outing/backworkdetail/backworkdetail?item='+queryBean 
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