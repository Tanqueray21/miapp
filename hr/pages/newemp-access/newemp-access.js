const logUrl='eks/getFixtureOperateLog';
const auth = require('../../../core/auth');
const app = getApp();
const  getEmployeeData='personal/getEmployeeData';
const  saveEmployeeData='personal/saveEmployeeData';
const sendSignature='personal/sendSignature';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    itemList:[],
    selfReview:{},
    experience:"",
    gradeCount:0,
    disable:false,
    isNeedSave:false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  async onLoad(options) {
  
    let   user = app.getUserInfo();
    let gradeCount=0,disable=false;
    let  res =await auth.request('GET',getEmployeeData,{empno:user.EMPNO});
    res.data.itemList.forEach(item=>{
      gradeCount+=item.SELF_ASSESSMENT;
    });
    if (res.data.experience.ATTRIBUTE1>2){
      disable=true;
    }
    this.setData({itemList:res.data.itemList,experience:res.data.experience.WORK_EXPERIENCE,selfReview:res.data.experience,gradeCount:gradeCount,disable:disable,isNeedSave:false});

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
  updateGrade(e){
     let itemList=this.data.itemList;
     let  gradeCount=0;
     let  err=false;
     for (let i = 0; i < itemList.length; i++) {
      if(itemList[i].SEQ!=e.currentTarget.id){
        console.log(itemList[i].SELF_ASSESSMENT);
        gradeCount=gradeCount+Number(itemList[i].SELF_ASSESSMENT);
        continue;
      }
      
      if(e.detail.value>itemList[i].PERCENTAGE){
        wx.hideLoading();
        wx.showToast({
            title: '自我評分不能超出目標值(權重分):'+itemList[i].PERCENTAGE+'分',
            icon: 'none',
            duration: 3000
        });
        break;
      }
      gradeCount=gradeCount+Number(e.detail.value);
      itemList[i].SELF_ASSESSMENT=parseInt(e.detail.value);
      this.setData({isNeedSave:true});
     }
     if(!err){
 
     this.setData({itemList:itemList,gradeCount:parseInt(gradeCount)});
     }
  },
  changeExperience(e){
     let value=e.detail.value;
     this.setData({experience:value});
     this.setData({isNeedSave:true});
  },

  checkData(){
    let WORK_EXPERIENCE=this.data.experience;
    let itemList=this.data.itemList;
    let  isErr=false;
  
    for (let i = 0; i < itemList.length; i++) {
      if(!itemList[i].SELF_ASSESSMENT){
      wx.hideLoading();
        wx.showToast({
            title: '請完成所有自評在提交資料',
            icon: 'none',
            duration: 3000
        });
        isErr= true;
        break;
      }
    }
     if(WORK_EXPERIENCE=="" ||WORK_EXPERIENCE=="請轉正員工填寫該欄位!"){
      wx.hideLoading();
      wx.showToast({
          title: '請完成所有自評在提交資料',
          icon: 'none',
          duration: 3000
      });
      isErr= true;
     }
     if(isErr){
       return  false;
     }
     return true;
   },
  async submit(){
    //檢驗資料
   if(!this.checkData()) {
    return  false;
  }
    if (this.data.selfReview.ATTRIBUTE1>2 ||this.data.disable ){
      wx.hideLoading();
        wx.showToast({
            title: '單據已送簽，禁止保存',
            icon: 'none',
            duration: 3000
        });
         return ;
    }
    let selfReview=this.data.selfReview;
    selfReview.WORK_EXPERIENCE=this.data.experience;
    let itemList=this.data.itemList;
    for (let i = 0; i < itemList.length; i++) {
      if(!itemList[i].SELF_ASSESSMENT){
      wx.hideLoading();
        wx.showToast({
            title: '請完成所有自評在提交資料',
            icon: 'none',
            duration: 3000
        });
         return ;
      }
    }
    let  res =await auth.request('POST',saveEmployeeData,{
      itemList:this.data.itemList,
      experience:selfReview
    });
    this.setData({isNeedSave:false});
    wx.hideLoading();
    wx.showToast({
        title: res.data.message,
        icon: 'none',
        duration: 3000
    });
  },
 

 async  approve(){
  let   user = app.getUserInfo();
  //檢驗資料
   if(!this.checkData()) {
     return  false;
   }
 if(this.data.isNeedSave){
  wx.hideLoading();
  wx.showToast({
      title: '自評內容有調整，請先點擊 【提交】 按鈕保存自評內容， 再送簽',
      icon: 'none',
      duration: 3000
  });
   return  false;
 }
  if (this.data.selfReview.ATTRIBUTE1>2 ||this.data.disable ){
    wx.hideLoading();
      wx.showToast({
          title: '單據已送簽',
          icon: 'none',
          duration: 3000
      });
       return false;
  }
   let  id=this.data.selfReview.ID;
  wx.showModal({
    title: '提示',
    content: '已完成所有自評項目，確認送簽？',
    async success (res) {
      if (res.confirm) {
        let  res =await auth.request('POST',sendSignature,{
          empno:user.EMPNO,
          id :id
        });
        wx.hideLoading();
        wx.showToast({
            title: res.data.message,
            icon: 'none',
            duration: 3000
        });
      }
   
    }
  });
 }
});