// pages/epidemic/daily/dailydetail/dailydetail.js
const util = require('../../../../utils/util');
const auth = require('../../../../core/auth');
const app = getApp();
const promisify = require('../../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const postPreventionFormService ='epidemic/ApplyPreventionFormData';
const getPreventionListService='epidemic/getallPreventionList';
const getFormRiskAreaService='epidemic/getFormRiskAreaList';
const delFormRiskAreaService='epidemic/delFormRiskAreaData';
const postFormRiskAreaService = 'epidemic/ApplyFormRiskAreaData';
var submitSwitch= false;
const getService = 'epidemic/getPreventionFormList';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    ID:'',
    DOCNO:'',
    healthCodeArr:['绿码','红码','黄码'],
    nucleicAcidTestArr:['阴性','阳性'],
    // preventTypeArr:['集中隔离','居家隔离','居家监测','无风险','其他'],
    // buildingArr:['S6','S7','S8','S9','S10','S11','外勤'],
    // floorArr:['1F','2F','3F','4F'],
    batchArr:[],
    WayToRegion:[],
    nucleicAcidTestIndex:0,
    healthCodeIndex:0,
    // preventTypeIndex:'',
    batchIndex:'',
    // buildingIndex:'',
    // floorIndex:'',
    files1: [
      //  {url:''}
    ],
    files2: [],
    files3: [],
    getFormRiskRes:[],
    healthCode:'',
    nucleicAcidTest:'',
    // preventType:'',
    testDate:'',
    batch:'',
    // nowAddress:'',
    // building:'',
    // floor:'',
    STATUS:'',
    slideButtons: [
      {
          type: 'warn',
          text: '删除',
          extClass: 'test'
      }
    ],
    formData:{
      WayToRegion:[],
      files1: [],
      files2: [],
      files3: []
    },
    imageUrl:'',
    rules: [
      {name: 'batch',rules: { required: true,message: '请选择核酸检测的批次'  }},
      {name: 'healthCode',rules: { required: true  , message: '请填写粤康码'}},
      {name: 'nucleicAcidTest',rules: { required: true , message: '请填写核酸检测结果'}},
      // {name: 'preventType',rules: { required: true , message: '请填写防疫措施'}},
      {name: 'testDate',
      rules: {validator: function(rule, value, param, models) {
        if ((value == '' || !value) && submitSwitch) {
            return '请填写核酸检测日期'
        }
      }}},
      // {name: 'nowAddress',rules: { required: true, message: '请填写目前居住地址' }},
      // {name: 'building',rules: { required: true, message: '请选择工作楼栋' }},
      // {name: 'floor',rules: { required: true, message: '请选择工作楼层' }},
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
            if (value.length == 0 && submitSwitch) {
                return '请上传核酸检测截图'
            }
        }},
      }
      
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    if(options.item){
        var item = JSON.parse(options.item);
        this.updataAppData(item)
      }
      this.getPreventList();
      // this.getFormRisk(item.ID);
      // 赋值
      this.setData({
        uplaodFile1: this.uplaodFile1.bind(this),
        uplaodFile2: this.uplaodFile2.bind(this),
        uplaodFile3: this.uplaodFile3.bind(this)
      })
      submitSwitch= false
  },
  initAppData(){
    this.setData({
      files1:[],
      files2:[],
      files3:[],
      [`formData.files1`]:[],
      [`formData.files2`]:[],
      [`formData.files3`]:[],
      healthCodeIndex:0,
      nucleicAcidTestIndex:0,
      ID:'',
      testDate:'',
      healthCode:'绿码',
      nucleicAcidTest:'阴性',
      STATUS:'',
      [`formData.testDate`]:'',
      [`formData.healthCode`]:'绿码',
      [`formData.nucleicAcidTest`]:'阴性',
      getFormRiskRes:[],
      WayToRegion:[],
      [`formData.WayToRegion`]:[]
    })
  },
  updataAppData(item){
    this.getFormRisk(item.ID);//行程码关联风险地区
    // var preventTypeIndex=this.data.preventTypeArr.findIndex(i=>{return i ==item.PREVENT_TYPE});
    // var buildingIndex=this.data.buildingArr.findIndex(i=>{return i ==item.BUILDING});
    // var floorIndex=this.data.floorArr.findIndex(i=>{return i ==item.FLOOR});
    var healthCodeIndex=this.data.healthCodeArr.findIndex(i=>{return i ==item.HEALTH_CODE});
    var nucleicAcidTestIndex=this.data.nucleicAcidTestArr.findIndex(i=>{return i ==item.NUCLEIC_ACID_TEST});
    var testDate = util.format(item.TEST_DATE,'YY-MM-DD');
    if(item.PIC){
      var PIC =item.PIC.split(',');
      debugger
      this.setData({
        files1:[{url:PIC[0]}],
        files2:[{url:PIC[1]}],
        files3:[{url:PIC[2]}],
        [`formData.files1`]:[{url:PIC[0]}],
        [`formData.files2`]:[{url:PIC[1]}],
        [`formData.files3`]:[{url:PIC[2]}],
      })
    }
    this.setData({
      // preventTypeIndex:preventTypeIndex,
      // buildingIndex:buildingIndex,
      // floorIndex:floorIndex,
      healthCodeIndex:healthCodeIndex,
      nucleicAcidTestIndex:nucleicAcidTestIndex,
      healthCodeIndex:healthCodeIndex,
      nucleicAcidTestIndex:nucleicAcidTestIndex,
      ID:item.ID,
      // building:item.BUILDING,
      // floor:item.FLOOR,
      testDate:testDate,
      healthCode:item.HEALTH_CODE,
      nucleicAcidTest:item.NUCLEIC_ACID_TEST,
      batch:item.PREVENTION_NAME,
      STATUS:item.STATUS,
      // nowAddress:item.NOW_ADDRESS,
      // preventType:item.PREVENT_TYPE,
      // [`formData.building`]:item.BUILDING,
      // [`formData.floor`]:item.FLOOR,
      [`formData.testDate`]:testDate,
      [`formData.healthCode`]:item.HEALTH_CODE,
      [`formData.nucleicAcidTest`]:item.NUCLEIC_ACID_TEST,
      // [`formData.nowAddress`]:item.NOW_ADDRESS,
      // [`formData.preventType`]:item.PREVENT_TYPE,
      [`formData.batch`]:item.PREVENTION_NAME,
    })
  },
  async getPreventList(){
      //getPreventionListService
      wx.showLoading({title: '加载中...',})
      var  getRes= await auth.request('GET', getPreventionListService,  {})
      var batchArr= [];
      getRes.data.result.forEach(item=>{
        batchArr.push({
          key:item.ID,
          value:item.PREVENTION_NAME
        })
      })
      if(this.data.batch){
        var batchIndex = batchArr.findIndex(i=>{ return i.value ==this.data.batch })
        this.setData({
          batchIndex:batchIndex,
        })
      }
      this.setData({
        batchArr:batchArr||[],
      })
      wx.hideLoading();
  },
  async getFormRisk(id){
    var  getRes= await auth.request('GET', getFormRiskAreaService,  {formId:id})
    var WayToRegion= []
    if(getRes.data.result){
      getRes.data.result.forEach(item=>{
          WayToRegion.push([item.PROVINCE,item.CITY,item.REGION])   
      })
      
    }
    this.setData({
      getFormRiskRes:getRes.data.result||[],
      WayToRegion:WayToRegion||[],
      [`formData.WayToRegion`]:WayToRegion||[]
    })
    //保留 WayToRegionData，保留id信息；
  },
  async getDailyForm(value){
    const userInfo = app.getUserInfo();
    wx.showLoading({title: '加载中...',})
    let getRes = await auth.request('GET', getService,  {empno:userInfo.EMPNO,preventionName:value});
    console.log('getRes',getRes.data.result)
    wx.hideLoading();
    if(getRes.data.result){
      var item = getRes.data.result[0];
      this.updataAppData(item)
    }else{
      this.initAppData()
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
  //form
  bindDateChange: function (e) {
    const { field } = e.currentTarget.dataset
      this.setData({
          [`formData.${field}`]: e.detail.value,
          [`${field}`]:e.detail.value
      })
  },
  formInputChange(e) {
    const { field } = e.currentTarget.dataset
    this.setData({
        [`formData.${field}`]: e.detail.value,
        [`${field}`]:e.detail.value
    })
},
  bindPickChange: function (e) {
    const { field,arr } = e.currentTarget.dataset
    let value =e.detail.value;
    if(field=='batch'){
      this.setData({
        [`${field}Index`]: value,
        [`formData.${field}`]: this.data[arr][value].value,
      })
      this.getDailyForm(this.data[arr][value].value)
    }else{
        this.setData({
          [`${field}Index`]: value,
          [`formData.${field}`]: this.data[arr][value]
      })
    }
  },
  bindRegionChange: function (e) {
    console.log(e);
    var destination= e.detail.value
    var dataset =e.currentTarget.dataset;
    var that = this;
    if(destination[0]=='广东省' && destination[1]=='佛山市'){
      wx.showModal({
        title: '注意',
        content: '不用填写广东省佛山市',
        success (res) {
          if (res.confirm) {
          } else if (res.cancel) {
            
          }
        }
      })
    }else{
      this.changeDestination(destination,dataset)
    }
    
  },
  changeDestination(destination,dataset){
    const { field ,index=0} = dataset
      //WayToRegion 数组 index
    this.setData({
      [`WayToRegion[${index}]`]: destination,
      [`formData.WayToRegion[${index}]`]: destination
    })
  },
  addRegion(){
    let WayToRegion = this.data.WayToRegion.concat("")
    this.setData({
      WayToRegion:WayToRegion,
      [`formData.WayToRegion`]:WayToRegion
    })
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
    console.log()
  },
  formInputChange(e) {
      const { field } = e.currentTarget.dataset
      this.setData({
          [`formData.${field}`]: e.detail.value,
          [`${field}`]:e.detail.value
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
  //提交表单
  submitForm:util.throttle(function () {
    debugger
      submitSwitch = true;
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
              this.checkStatus();
              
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
  //是否审核
  checkStatus(){
    var that =this;
    if(this.data.STATUS=='APPROVED'){
      wx.showModal({
        title: '注意',
        content: `单据已经审核通过，若再次修改需要重新审核。 如需修改请点“确定”。`,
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
      if(HEALTH_CODE!='绿码' || NUCLEIC_ACID_TEST!='阴性'){
        wx.showModal({
          title: '注意',
          content: `你的粤康码：${HEALTH_CODE},\r\n核酸检测结果:${NUCLEIC_ACID_TEST}`,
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
          let imageUrl = [...allFiles[0],...allFiles[1],...allFiles[2]].map(item=>{return item.url}).join(',');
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
    wx.showLoading({
      title: '加载中...',
    })
    console.log(token,userInfo,formData)
      let data= {
        ID:this.data.ID,
        EMPNO:userInfo.EMPNO,
        HEALTH_CODE:formData.healthCode,
        NUCLEIC_ACID_TEST:formData.nucleicAcidTest,
        TEST_DATE:formData.testDate,
        // PREVENT_TYPE:formData.preventType,
        // NOW_ADDRESS:formData.nowAddress,
        STATUS:'NEW',
        PIC:this.data.imageUrl,
        PREVENTION_ID:this.data.batchArr[this.data.batchIndex].key,
        // BUILDING:formData.building,
        // FLOOR:formData.floor
      };
      console.log(data);
      let postRes = await auth.request('POST', postPreventionFormService,  data);
      console.log(postRes);
      this.handleFormRisk(postRes.data.ID);//处理风险地区
      let message='';
      if(postRes&&postRes.statusCode==200){
        message='填写成功';
      }else{
        message='请勿重复填写'
      }
      wx.hideLoading();
      wx.navigateBack();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:3000
      })
  },
  async handleFormRisk(formId){
      const formData= this.data.formData;
      const WayToRegion= formData.WayToRegion;
      const RegionArr = [];
      WayToRegion.forEach(item=>{
          let index =RegionArr.findIndex(i=>{
              return JSON.stringify(item)===JSON.stringify(i)
          })
          if(index==-1)RegionArr.push(item)
      });
      //RegionArr 去重
      //多的
      var getFormRiskRes = this.data.getFormRiskRes;
      var delArr=getFormRiskRes.filter(item=>{
        return RegionArr.findIndex(i=>{return JSON.stringify([item.PROVINCE,item.CITY,item.REGION])===JSON.stringify(i)})==-1
      })
      var plusArr=RegionArr.filter(item=>{
        return getFormRiskRes.findIndex(i=>{return JSON.stringify(item)===JSON.stringify([i.PROVINCE,i.CITY,i.REGION])})==-1
      })
      console.log('delArr,plusArr',delArr,plusArr)
      if(delArr.length>0){
          await Promise.all(
            delArr.map((item) => {
              return auth.request('POST', delFormRiskAreaService,  {id:item.ID});
            })
          ).then(v => {
            console.log('form_risk删除成功',v);   
          }) 
        
      }
      if(plusArr.length>0){
          await Promise.all(
            plusArr.map((item) => {
              let data={
                  'ID':'',
                  'FORM_ID':formId,
                  'ADDRESS':item[0]+item[1]+item[2],
                  'PROVINCE':item[0],
                  'CITY':item[1],
                  'REGION':item[2]
              }
              return auth.request('POST', postFormRiskAreaService,  data);
            })
          ).then(v => {
            console.log('out_risk插入成功',v);   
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