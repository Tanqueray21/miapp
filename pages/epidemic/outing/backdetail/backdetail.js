// pages/epidemic/outing/backworkdetail/backworkdetail.js
const util = require('../../../../utils/util');
const auth = require('../../../../core/auth');
const app = getApp();
const promisify = require('../../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const postBackService ='epidemic/ApplyBackData';
const postOutRiskAreaService = 'epidemic/ApplyOutRiskData';
const getOutRiskAreaService='epidemic/getOutRiskAreaList';
const getStaffAuditService='epidemic/getStaffAuditData';
const postStaffAuditService='epidemic/ApplyStaffAuditData';
const delService='epidemic/delOutRiskData';
const sendSignUrl = 'Attendance/SendSign';
const getBacTimes ='safety/getData'
var submitSwitch=true;
var backTime=0;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    ID:'',
    DOCNO:'',
    dormTypeArr:[{key:'Y',value:'是'},{key:'N',value:'否'}],
    healthCodeArr:['绿码','红码','黄码'],
    nucleicAcidTestArr:['阴性','阳性'],
    outingModeArr:['自驾','动车','公交','地铁','飞机','其他'],
    nucleicAcidTestIndex:'',
    healthCodeIndex:'',
    ifDormIndex:'',
    outingModeIndex:'',
    files1: [
      //  {url:''}
    ],
    files2: [],
    files3: [],
    destination:'',
    WayToRegion:[],
    healthCode:'',
    ifDorm:'',
    outingMode:'',
    nucleicAcidTest:'',
    nowAddress:'',
    planOutTime:'',
    planBackTime:'',
    nowDate:util.format((new Date().getTime() - 24*60*60*1000),'YY-MM-DD'),
    BACKDOCNO:'',
    BACKSTATUS:'',
    riskDegree:'',
    backTime:0,
    slideButtons: [
      {
          type: 'warn',
          text: '删除',
          extClass: 'test'
      }
    ],
    formData:{
      files1: [],
      files2: [],
      files3: [],
      nowAddress:'佛山市',
      WayToRegion:[],
    },
    imageUrl:'',
    staffAuditId:'',
    rules: [
      {name: 'DOCNO',rules: { required: false }},
      {name: 'destination',rules: { required: false }},
      {name: 'WayToRegion',rules: { required: false }},
      {name: 'planBackTime',rules: {validator: function(rule, value, param, models) {
        if (value == '' || !value) {
            return '请填写返顺日期'
        }
        if (new Date(models.planOutTime).getTime() > new Date(value).getTime()) {
          return '请填写大于计划出行日的时间'
      }
      }},},
      {name: 'outingMode',rules: { required: false }},
      {name: 'nowAddress',rules: { required: false, message: '请授权获取当前位置' }},
      {name: 'ifDorm',rules: { required: true, message: '请选择是否住宿' }},
      {name: 'healthCode',rules:{ required: true, message: '请填写粤康码' }},
      {name: 'nucleicAcidTest',
        rules: {validator: function(rule, value, param, models) {
          if (!value && backTime>=1) {
              return '请填写核酸检测结果'
          }
        }},
      },
      {name: 'WayToRegion',rules: { required: false }},
      {
        name: 'files1',
        rules: {validator: function(rule, value, param, models) {
            if (value.length == 0 && submitSwitch) {
                return '请上传粤康码截图'
            }
        }},
      },
      {
        name: 'files2',
        rules: {validator: function(rule, value, param, models) {
            if (value.length == 0 && submitSwitch) {
                return '请上传行程码截图'
            }
        }},
      },
      {
        name: 'files3',
        rules: {validator: function(rule, value, param, models) {
            if (value.length == 0 && submitSwitch && backTime>=1) {
                return '请上传核酸检测截图'
            }
        }},
      },
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if(options.item){
      var item = JSON.parse(options.item);
      console.log(item);
      if(item.hasOwnProperty('backListItem')){
        var healthCodeIndex=this.data.healthCodeArr.findIndex(i=>{return i ==item.backListItem.HEALTH_CODE});
        var nucleicAcidTestIndex=this.data.nucleicAcidTestArr.findIndex(i=>{return i ==item.backListItem.NUCLEIC_ACID_TEST});
        var ifDormIndex=this.data.dormTypeArr.findIndex(i=>{return i.key ==item.backListItem.IFDORM});
        var outingModeIndex=this.data.outingModeArr.findIndex(i=>{return i ==item.backListItem.TRAFFIC_MODE});
        var planBackTime = util.format(item.backListItem.BACK_DATE,'YY-MM-DD');
        if(item.backListItem.PIC){
          var PIC =item.backListItem.PIC.split(',');
          this.setData({
            files1:[{url:PIC[0]}],
            files2:[{url:PIC[1]}],
            files3:!!PIC[2]?[{url:PIC[2]}]:[],
            [`formData.files1`]:[{url:PIC[0]}],
            [`formData.files2`]:[{url:PIC[1]}],
            [`formData.files3`]:!!PIC[2]?[{url:PIC[2]}]:[],
          })
        }
        this.setData({
          //传入赋值backListItem
          ID:item.backListItem.ID,
          healthCodeIndex:healthCodeIndex,
          nucleicAcidTestIndex:nucleicAcidTestIndex,
          ifDormIndex:ifDormIndex,
          outingModeIndex:outingModeIndex,
          planBackTime:planBackTime,
          healthCode:item.backListItem.HEALTH_CODE,
          ifDorm:item.backListItem.IFDORM,
          outingMode:item.backListItem.TRAFFIC_MODE,
          nucleicAcidTest:item.backListItem.NUCLEIC_ACID_TEST,
          [`formData.planBackTime`]:planBackTime,
          [`formData.healthCode`]:item.backListItem.HEALTH_CODE,
          [`formData.ifDorm`]:item.backListItem.IFDORM,
          [`formData.outingMode`]:item.backListItem.TRAFFIC_MODE,
          [`formData.nucleicAcidTest`]:item.backListItem.NUCLEIC_ACID_TEST
        })
      }
      var planOutTime = util.format(item.PLAN_OUT_TIME,'YY-MM-DD');
      this.setData({
          DOCNO: item.DOCNO,
          destination:[item.D_PROVINCE,item.D_CITY,item.D_REGION],
          outingId:item.ID,
          backMaxInterval:item.backMaxInterval,
          backMaxTime:item.backMaxTime,
          planOutTime:planOutTime,
          [`formData.planOutTime`]:planOutTime,
          [`formData.destination`]:[item.D_PROVINCE,item.D_CITY,item.D_REGION],
          BACKDOCNO:item.BACK_DOCNO,
          BACKSTATUS:item.BACK_STATUS,
          riskDegree:item.riskDegree,
          provinceKey:item.provinceKey
      })
      //获取outing 途径地区，不含目的地
      this.getOutRisk(item.ID,[item.D_PROVINCE,item.D_CITY,item.D_REGION]);
    }
    
    this.setData({
        uplaodFile1: this.uplaodFile1.bind(this),
        uplaodFile2: this.uplaodFile2.bind(this),
        uplaodFile3: this.uplaodFile3.bind(this),
    })
    submitSwitch=false;
    this.getBackTime()
  },
  async getBackTime(){
    let getRes = await auth.request('get', getBacTimes,  {type:'back_check_times',key:this.data.provinceKey});
    console.log(getRes.data,getRes.data.length)
    if(getRes.data && getRes.data.length!=0 ){
      this.setData({
        backTime:getRes.data[getRes.data.length-1].VALUE
      })
      backTime=getRes.data[getRes.data.length-1].VALUE;
    }
  },
  async getOutRisk(id,nowDes){
    var  getRes= await auth.request('GET', getOutRiskAreaService,  {outingId:id})
    var WayToRegion= []
    getRes.data.result.forEach(item=>{
      if(JSON.stringify(nowDes)!=JSON.stringify([item.PROVINCE,item.CITY,item.REGION])){
        WayToRegion.push([item.PROVINCE,item.CITY,item.REGION]) 
      } 
    })
    this.setData({
      getOutRiskRes:getRes.data.result||[],
      WayToRegion:WayToRegion||[],
      [`formData.WayToRegion`]:WayToRegion||[]
    })
    //保留 WayToRegionData，保留id信息；
  },
  //from
  bindDateChange: function (e) {
    const { field } = e.currentTarget.dataset
      this.setData({
          [`formData.${field}`]: e.detail.value,
          [`${field}`]:e.detail.value
      })
  },
  bindPickChange: function (e) {
    const { field,arr } = e.currentTarget.dataset
    let value =e.detail.value;
    if(field=='ifDorm'){
        this.setData({
          [`${field}Index`]: value,
          [`formData.${field}`]: this.data[arr][value].key
      })
    }else{
        this.setData({
          [`${field}Index`]: value,
          [`formData.${field}`]: this.data[arr][value]
      })
    }
    
  },
  addRegion(){
    let WayToRegion = this.data.WayToRegion.concat("")
    this.setData({
      WayToRegion:WayToRegion,
      [`formData.WayToRegion`]:WayToRegion
    })
  },
  bindRegionChange: function (e) {
    console.log(e);
    const { field ,index=0} = e.currentTarget.dataset
    if(field=="destination"){
      this.setData({
        destination: e.detail.value,
        [`formData.destination`]: e.detail.value
      })
    }else{
      //WayToRegion 数组 index
      this.setData({
        [`WayToRegion[${index}]`]: e.detail.value,
        [`formData.WayToRegion[${index}]`]: e.detail.value
      })
    }
  },
  slideButtonTap(e){
    const { index} = e.currentTarget.dataset
    console.log('slide button tap', index)
    this.data.WayToRegion.splice(index,1);
    console.log(this.data.WayToRegion);
    this.setData({
      WayToRegion:this.data.WayToRegion,
      [`formData.WayToRegion`]:this.data.WayToRegion
    })
  },

  uplaodFile1(files){
    return this.uplaodFile(files,1)
  },
  uplaodFile2(files){
    return this.uplaodFile(files,2);
  },
  uplaodFile3(files){
    return this.uplaodFile(files,3);
  },
  uplaodFile(files,index){
      console.log('upload files', files);
      console.log('index',index);
      var that =this;
      //⽂件上传的函数，返回⼀个promise
      return new Promise((resolve, reject)=>{
          const tempFilePaths = files.tempFilePaths;
          var newUrl=tempFilePaths.map(item=>{
            return {url:item}
          })

          that.setData({
              [`files`+index]: that.data[`files`+index].concat(newUrl),
              [`formData.files${index}`]: that.data.formData[`files`+index].concat(newUrl),
          });
          var data=that.data[`files`+index]
          resolve(data);
      })
  },
  delImg(e){
    console.log(e);
    const {index} = e.currentTarget.dataset;
    console.log(index,this.data[`files`+index])
    this.data[`files`+index].splice(this.data[`files`+index].findIndex(item => item == e.detail.item), 1)
    this.data.formData[`files`+index].splice(this.data.formData[`files`+index].findIndex(item => item == e.detail.item), 1)
    this.setData({
      [`files`+index]:this.data[`files`+index],
      [`formData.files`+index]:this.data.formData[`files`+index]
    })
  },
  uploadError(e) {
      console.log('upload error', e.detail)
  },
  uploadSuccess(e) {
      console.log('upload success', e.detail)
  },
  //风险程度
  checkPlace(){
    var that =this;
    if(this.data.riskDegree=='高风险'){
      wx.showModal({
        title: '注意',
        content: `你的当前的城市是高风险地区，请确认是否返顺`,
        success (res) {
          if (res.confirm) {
            that.check();
          } else if (res.cancel) {
          }
        }
      })
    }else{
      that.check();
    } 
  },
  //校验粤康码 核酸 行程吗  
  check(){
    let HEALTH_CODE=this.data.formData.healthCode;
    let NUCLEIC_ACID_TEST=this.data.formData.nucleicAcidTest;
    var that= this;
    var content= this.data.backTime=='0'?
     `你的粤康码：${HEALTH_CODE},\r\n请确认是否返顺`
     :`你的粤康码：${HEALTH_CODE},\r\n核酸检测结果:${NUCLEIC_ACID_TEST},\r\n请确认是否返顺`
    if(HEALTH_CODE!='绿码' || (NUCLEIC_ACID_TEST!='阴性' && !!NUCLEIC_ACID_TEST)){
      wx.showModal({
        title: '注意',
        content: content,
        success (res) {
          if (res.confirm) {
            that.uploadForm();
          } else if (res.cancel) {
          }
        }
      })
    }else{
      that.uploadForm();
    }  
  },
  //提交表单
  submitForm:util.throttle(function () {
      submitSwitch=true;
      this.selectComponent('#form').validate((valid, errors) => {
          // console.log('valid', valid, errors)
          if (!valid) {
              const firstError = Object.keys(errors)
              if (firstError.length) {
                  this.setData({
                      error: errors[firstError[0]].message
                  })
              }
          } else {
              this.checkPlace()      
          }
      })
  },1500),
  //上传一组图片
  async uploadPIC(files){
    const upload = promisify(wx.uploadFile);
    if (!auth.isTokenExpired()) {
        await auth.getNewToken();
    }
    const token = app.getToken();
    if (files.length > 0 && files.some(item=>{return item.url.indexOf('webupload.mic.com.cn')==-1})) {
      for (let i = 0; i < files.length; i++) {
        if(files[i].url.indexOf('webupload.mic.com.cn')==-1){
          try {
            const uploadres = await upload({
              url: fileEndUrl, //仅为示例，非真实的接口地址
              filePath: files[i].url,
              name: 'file',
              header: {
                'systemName': 'SERVICE',
                access_token: token
              }
            });
            if (uploadres && uploadres.data) {
              let data = JSON.parse(uploadres.data);
              const url = data[0].FilePath;
              
              files[i].url =  url;
            }
            console.log('上传地址',files)
            return files
          } catch (error) { 
            console.log(error);    
            wx.hideLoading()    
            wx.showToast({
              title: '上传图片失败，请联系MIS',
              icon: 'none'
            })
            return
          }
        }
        
      }
    }else{
      return files
    }
  },
  async uploadForm(){
    //图片上传所有
    wx.showLoading({
      title: '加载中...',
      mask:true,
    })
    await Promise.all(
      [this.data.files1,this.data.files2,this.data.files3].map(files=>{
        return this.uploadPIC(files);
      })
    ).then((allFiles)=>{
          console.log('allFiles',allFiles);
          let imageUrl = [...allFiles[0],...allFiles[1]].map(item=>{return item.url}).join(',');
          
          if(!!this.data.formData.nucleicAcidTest){
            imageUrl=imageUrl+',' +allFiles[2][0].url
          }
          this.setData({
            imageUrl:imageUrl,
          })
          
          this.applyData();
    }).catch(err=>{
      console.log(err);
    })
      
    
  
  },
  async applyData(){
    const token = app.getToken();
    const userInfo = app.getUserInfo();
    const formData= this.data.formData;
    console.log(token,userInfo,formData)
    wx.showLoading({
      title: '加载中',
      mask: true
    })
      let data= {
        ID:this.data.ID,
        OUTING_ID:this.data.outingId,
        BACK_DATE:formData.planBackTime,
        IFDORM:formData.ifDorm,
        HEALTH_CODE:formData.healthCode,
        NUCLEIC_ACID_TEST:formData.nucleicAcidTest,
        PIC:this.data.imageUrl,
        WECHART_LOCATION:formData.nowAddress,
        TRAFFIC_MODE:formData.outingMode,
      };
      console.log(data);
      let postRes = await auth.request('POST', postBackService,  data);
      console.log(postRes);
      this.setData({
        ID:postRes.data.ID,
      })
      this.handleOutRisk(this.data.outingId);//处理风险地区
      wx.hideLoading()
      let message='';
      if(postRes&&postRes.statusCode==200){
        message='填写成功';
      }else{
        message='录入失败，请检查填写的数据'
      }
      wx.hideLoading();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:3000,
      })
  },
  // async applyStaffAuditData(){
  //     let data= {
  //       ID:this.data.staffAuditId,
  //       OUTING_ID:this.data.outingId,
  //       PIC:this.data.staffImageUrl,
  //       BACK_TYPE:'BACK'
  //     };
  //     console.log(data);
  //     let postRes = await auth.request('POST', postStaffAuditService,  data);
  //     console.log(postRes);
  // },
  async handleOutRisk(outingId){
      const formData= this.data.formData;
      const WayToRegion= JSON.parse(JSON.stringify(formData.WayToRegion));
      WayToRegion.push(formData.destination)
      const RegionArr = [];
      WayToRegion.forEach(item=>{
          let index =RegionArr.findIndex(i=>{
              return JSON.stringify(item)===JSON.stringify(i)
          })
          if(index==-1)RegionArr.push(item)
      });
      //RegionArr 去重
      //多的
      var getOutRiskRes = this.data.getOutRiskRes;
      var delArr=getOutRiskRes.filter(item=>{
        return RegionArr.findIndex(i=>{return JSON.stringify([item.PROVINCE,item.CITY,item.REGION])===JSON.stringify(i)})==-1
      })
      var plusArr=RegionArr.filter(item=>{
        return getOutRiskRes.findIndex(i=>{return JSON.stringify(item)===JSON.stringify([i.PROVINCE,i.CITY,i.REGION])})==-1
      })
      console.log('delArr,plusArr',delArr,plusArr)
      if(delArr.length>0){
          await Promise.all(
            delArr.map((item) => {
              return auth.request('POST', delService,  {id:item.ID});
            })
          ).then(v => {
            console.log('out_risk删除成功',v);   
            this.getOutRisk(this.data.outingId,this.data.destination)
          }) 
        
      }
      if(plusArr.length>0){
          await Promise.all(
            plusArr.map((item) => {
              let data={
                  'ID':'',
                  'OUTING_ID':outingId,
                  'ADDRESS':item[0]+item[1]+item[2],
                  'PROVINCE':item[0],
                  'CITY':item[1],
                  'REGION':item[2]
              }
              return auth.request('POST', postOutRiskAreaService,  data);
            })
          ).then(v => {
            console.log('out_risk插入成功',v);   
            this.getOutRisk(this.data.outingId,this.data.destination)
          }) 
      }
  },
  async toSign(){
    const userInfo = app.getUserInfo();
    if(this.data.ID==''){
      wx.showToast({
        title: '请先保存单据，再提交送签',
        icon:'none'
      })
      return;
    }
    if(this.data.BACKSTATUS!='APPROVED' && this.data.BACKSTATUS!='WAITING' && this.data.BACKSTATUS!='' && this.data.BACKDOCNO!=''){
      wx.showLoading({
        title: '正在送签...',
      })
      let sendData = {
        KIND: 'MHTEPBACK', 
        DOCNO: this.data.BACKDOCNO,
        EMPNO: userInfo.EMPNO
      };
      let postRes = await auth.request('POST', sendSignUrl,  sendData);
      if(postRes.statusCode==200){
        wx.hideLoading();
        wx.navigateBack();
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
  choosePoi(){
    var that = this
    /*wx.choosePoi({
      success: function(res) {
        const { type, name, city, latitude, longitude } = res;
        console.log(type, name, city, latitude, longitude);
        if(type==1){that.setData({nowAddress:city})}
        if(type==2){that.setData({nowAddress:name})}
      },
      fail: function(res) {
        const { errMsg } = res;
        console.log(errMsg);
        if (errMsg === 'choosePoi:fail cancel') {

        } else {
          
        }
      },
    });*/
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