// pages/epidemic/outing/backworkdetail/backworkdetail.js
const util = require('../../../../utils/util');
const auth = require('../../../../core/auth');
const app = getApp();
const promisify = require('../../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const postBackWorkService ='epidemic/ApplyBackWorkData';
const postStaffAuditService='epidemic/ApplyStaffAuditData';
const getStaffAuditService='epidemic/getStaffAuditData';
const sendSignUrl = 'Attendance/SendSign';
const getBackWorkTimes='safety/getData';
var submitSwitch=false;
var riskDegree='低风险'
var backWorkTime=0
Page({

  /**
   * 页面的初始数据
   */
  data: {
    type:'outing',
    ID:'',
    formId:'',
    DOCNO:'',
    formDOC:'',
    healthCodeArr:['绿码','红码','黄码'],
    nucleicAcidTestArr:['阴性','阳性'],
    nucleicAcidTestIndex:'',
    healthCodeIndex:'',
    nucleicAcidTest2Index:'',
    preventTypeIndex:'',
    files1: [
      //  {url:''}
    ],
    files2: [],
    files3: [],
    files4: [],
    healthCode:'',
    nucleicAcidTest:'',
    nucleicAcidTest2:'',
    planOutTime:'',
    planBackWorkTime:'',
    nowDate:util.format((new Date().getTime() - 24*60*60*1000),'YY-MM-DD'),
    formData:{
      files1: [],
      files2: [],
      files3: [],
      files4: [],
    },
    imageUrl:'',
    BACKWORK_DOCNO:'',
    BACKWORK_STATUS:'',
    riskDegree:'',
    STAFFAUDIT_STATUS:'',//返顺校验，如果之前已经做过防疫审查，之后就不能出现红黄码
    backWorkTime:0,
    rules: [
      {name: 'DOCNO',rules: { required: false }},
      {name: 'formDOC',rules: { required: false }},
      {name: 'planBackWorkTime',rules: {validator: function(rule, value, param, models) {
        if (!value || value=='') {
            return '请填写返顺日期'
        }
        if (new Date(models.planOutTime).getTime() > new Date(value).getTime()) {
          return '请填写大于计划出行日的时间'
      }
      }}},
      {name: 'healthCode',rules:{ required: true, message: '请填写粤康码' }},
      {name: 'nucleicAcidTest',
      rules: {validator: function(rule, value, param, models) {
          if (!value && backWorkTime>=1) {
              return '请填写核酸检测结果'
          }
      }},
      },
      {name: 'nucleicAcidTest2',
        rules: {validator: function(rule, value, param, models) {
            if (!value && submitSwitch && backWorkTime=='2') {
                return '请上传第二次核酸检测结果'
            }
        }}
      },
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
            if (value.length == 0 && submitSwitch && backWorkTime>=1) {
                return '请上传核酸检测截图'
            }
        }},
      },
      {
        name: 'files4',
        rules: {validator: function(rule, value, param, models) {
            if (value.length == 0 && submitSwitch && backWorkTime=='2') {
                return '请上传第二次核酸检测截图'
            }
        }},
      },
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options);
    if(options.item){
      var item = JSON.parse(options.item);
      console.log(item);
      if(item.hasOwnProperty('backWorkListItem')){
        var healthCodeIndex=this.data.healthCodeArr.findIndex(i=>{return i ==item.backWorkListItem.HEALTH_CODE});
        var nucleicAcidTestIndex=this.data.nucleicAcidTestArr.findIndex(i=>{return i ==item.backWorkListItem.NUCLEIC_ACID_TEST});
        var planBackWorkTime = util.format(item.backWorkListItem.WORKBACK_DATE,'YY-MM-DD');
        if(item.backWorkListItem.PIC || item.PIC){
            var PIC = item.backWorkListItem? item.backWorkListItem.PIC.split(','):item.PIC.split(',');
            this.setData({
              files1:[{url:PIC[0]}],
              files2:[{url:PIC[1]}],
              files3:!!PIC[2]?[{url:PIC[2]}]:[],
              [`formData.files1`]:[{url:PIC[0]}],
              [`formData.files2`]:[{url:PIC[1]}],
              [`formData.files3`]:!!PIC[2]?[{url:PIC[2]}]:[],
            })
        }
        if(item.backWorkListItem.PIC2 || item.PIC2){
            var PIC2 = item.backWorkListItem? item.backWorkListItem.PIC2.split(','):item.PIC2.split(',');
            this.setData({
              files4:[{url:PIC2[0]}],
              [`formData.files4`]:[{url:PIC2[0]}],
            })
        }
        if(item.backWorkListItem.NUCLEIC_ACID_TEST2){
            var nucleicAcidTest2Index=this.data.nucleicAcidTestArr.findIndex(i=>{return i ==item.backWorkListItem.NUCLEIC_ACID_TEST2});
            this.setData({
              nucleicAcidTest2Index:nucleicAcidTest2Index,
              nucleicAcidTest2:item.backWorkListItem.NUCLEIC_ACID_TEST2,
              [`formData.nucleicAcidTest2`]:item.backWorkListItem.NUCLEIC_ACID_TEST2,
            })
        }

        this.setData({
          //传入赋值backWorkListItem
          ID:item.backWorkListItem.ID,
          healthCodeIndex:healthCodeIndex,
          nucleicAcidTestIndex:nucleicAcidTestIndex,
          planBackWorkTime:planBackWorkTime,
          healthCode:item.backWorkListItem.HEALTH_CODE,
          nucleicAcidTest:item.backWorkListItem.NUCLEIC_ACID_TEST,
          [`formData.planBackWorkTime`]:planBackWorkTime,
          [`formData.healthCode`]:item.backWorkListItem.HEALTH_CODE,
          [`formData.nucleicAcidTest`]:item.backWorkListItem.NUCLEIC_ACID_TEST,
        })
      }
      var planOutTime = util.format(item.PLAN_OUT_TIME,'YY-MM-DD');
      this.setData({
          outingId:item.ID||'',
          DOCNO: item.DOCNO||'',
          backWorkMaxInterval:item.backWorkMaxInterval,
          backWorkMaxTime:item.backWorkMaxTime,
          type:item.type,
          // formDOC:item.formDOC||'',
          formId:item.formId ||'',
          planOutTime:planOutTime,
          [`formData.planOutTime`]:planOutTime,
          BACKWORK_STATUS:item.BACKWORK_STATUS,
          BACKWORK_DOCNO:item.BACKWORK_DOCNO,
          riskDegree:item.riskDegree,
          provinceKey:item.provinceKey,
          STAFFAUDIT_STATUS:item.STAFFAUDIT_STATUS
      })
    }
    this.setData({
        uplaodFile1: this.uplaodFile1.bind(this),
        uplaodFile2: this.uplaodFile2.bind(this),
        uplaodFile3: this.uplaodFile3.bind(this),
        uplaodFile4: this.uplaodFile4.bind(this),
    })
    submitSwitch = false;
    riskDegree = item.riskDegree;
    this.getBackWorkTime()
  },
  async getBackWorkTime(){
    let getRes = await auth.request('get', getBackWorkTimes,  {type:'prevention_check_times',key:this.data.provinceKey});
    console.log(getRes.data,getRes.data.length)
    if(getRes.data && getRes.data.length!=0 ){
      this.setData({
        backWorkTime:getRes.data[getRes.data.length-1].VALUE
      })
      backWorkTime=getRes.data[getRes.data.length-1].VALUE;
    }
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
    
      this.setData({
        [`${field}Index`]: value,
        [`formData.${field}`]: this.data[arr][value]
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
  uplaodFile4(files){
    return this.uplaodFile(files,4)
  },
  uplaodFile5(files){
    return this.uplaodFile(files,5);
  },
  uplaodFile6(files){
    return this.uplaodFile(files,6);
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
            this.check();
              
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
  //校验粤康码 核酸 行程吗
  check(){
      let HEALTH_CODE=this.data.formData.healthCode;
      let NUCLEIC_ACID_TEST=this.data.formData.nucleicAcidTest;
      let NUCLEIC_ACID_TEST2=this.data.formData.nucleicAcidTest2;
      let content=this.data.backWorkTime=='2'?
      `你的粤康码：${HEALTH_CODE},\r\n第一次核酸检测结果:${NUCLEIC_ACID_TEST},\r\n第二次核酸检测结果:${NUCLEIC_ACID_TEST2}`
      :this.data.backWorkTime=='1'?
      `你的粤康码：${HEALTH_CODE},\r\n核酸检测结果:${NUCLEIC_ACID_TEST}`
      : `你的粤康码：${HEALTH_CODE}`;
      let content1= this.data.STAFFAUDIT_STATUS=='APPROVED' ?'\r\n您已完成防疫审查，如果您的防疫状态变更，请重新执行防疫审查流程':''
      var that= this;
      if(HEALTH_CODE!='绿码' || NUCLEIC_ACID_TEST!='阴性' && !!NUCLEIC_ACID_TEST || (NUCLEIC_ACID_TEST2!='阴性' && NUCLEIC_ACID_TEST2)){
        wx.showModal({
          title: '注意',
          content: content+content1,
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
      [this.data.files1,this.data.files2,this.data.files3,this.data.files4].map(files=>{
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
          if(this.data.backWorkTime=='2'){
            let imageUrl2 = [...allFiles[3]].map(item=>{return item.url}).join(',');
            this.setData({
              imageUrl2:imageUrl2,
            })
          }
          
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
        // OUTING_ID:this.data.outingId ||'',
        WORKBACK_DATE:formData.planBackWorkTime,
        HEALTH_CODE:formData.healthCode,
        NUCLEIC_ACID_TEST:formData.nucleicAcidTest,
        PIC:this.data.imageUrl,
        NUCLEIC_ACID_TEST2:formData.nucleicAcidTest2,
        PIC2:this.data.imageUrl2,
        // PREVENTION_FORM_ID:this.data.formId ||'',
      };
      console.log(data);
      if(this.data.type!='daily'){data.OUTING_ID=this.data.outingId}
      else{data.PREVENTION_FORM_ID=this.data.formId}
      let postRes = await auth.request('POST', postBackWorkService,  data);
      console.log(postRes);
      this.setData({
        ID:postRes.data.ID,
      })
      wx.hideLoading()
      let message='';
      if(postRes&&postRes.statusCode==200){
        message='填写成功';
      }else{
        message='录入失败，请检查填写的数据'
      }
      wx.hideLoading();
      // wx.navigateBack();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:3000
      })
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
    if(this.data.BACKWORK_STATUS!='APPROVED' && this.data.BACKWORK_STATUS!='WAITING' && this.data.BACKWORK_STATUS!='' && this.data.BACKDOCNO!=''){
      wx.showLoading({
        title: '正在送签...',
      })
      let sendData = {
        KIND: 'MHTEPBACKWORK', 
        DOCNO: this.data.BACKWORK_DOCNO,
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