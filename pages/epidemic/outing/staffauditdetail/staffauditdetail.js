
const util = require('../../../../utils/util');
const auth = require('../../../../core/auth');
const app = getApp();
const promisify = require('../../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const postBackWorkService ='epidemic/ApplyBackWorkData';
const postStaffAuditService='epidemic/ApplyStaffAuditData';
const getStaffAuditService='epidemic/getStaffAuditData';
var submitSwitch=false;
const sendSignUrl = 'Attendance/SendSign';
Page({

  /**
   * 页面的初始数据
   */
  data: {
    type:'outing',
    backType:'',
    ID:'',
    DOCNO:'',
    preventTypeArr:['其他','集中隔离','居家隔离','居家监测'],
    dormTypeArr:[{key:'Y',value:'是'},{key:'N',value:'否'}],
    healthCodeArr:['绿码','红码','黄码'],
    nucleicAcidTestArr:['阴性','阳性'],
    preventTypeIndex:'',
    nucleicAcidTestIndex:'',
    healthCodeIndex:'',
    files1: [],
    files2: [],
    files3: [],
    files4: [],
    files5: [],
    files6: [],
    preventType:'',
    relieveDate:'',
    healthCode:'',
    nucleicAcidTest:'',
    nowDate:util.format((new Date().getTime() - 24*60*60*1000),'YY-MM-DD'),
    STAFFDOCNO:'',
    formData:{
      files1: [],
      files2: [],
      files3: [],
      files4: [],
      files5: [],
      files6: [],
    },
    staffImageUrl:'',
    staffOtherImageUrl:'',
    staffAuditId:'',
    rules: [
      {name: 'DOCNO',rules: { required: false }},
      {name: 'preventType',
        rules: {validator: function(rule, value, param, models) {
            if ( !value && submitSwitch ) {
                return '请填写防疫措施'
            }
        }},
      },
      {name: 'relieveDate',rules: { required: false }},
      {name: 'healthCode',rules: { required: true  , message: '请填写粤康码'}},
      {name: 'nucleicAcidTest',rules: { required: true , message: '请填写核酸检测结果'}},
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
      },
      {name: 'files4',rules: { required: false }},
      {name: 'files5',rules: { required: false }},
      {name: 'files6',rules: { required: false }},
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
      if(item.hasOwnProperty('staffItem')){
        var staffItem = item.staffItem
        var healthCodeIndex=this.data.healthCodeArr.findIndex(i=>{return i ==staffItem.HEALTH_CODE});
        var nucleicAcidTestIndex=this.data.nucleicAcidTestArr.findIndex(i=>{return i ==staffItem.NUCLEIC_ACID_TEST});
        var relieveDate = staffItem.RELIEVE_DATE?util.format(staffItem.RELIEVE_DATE,'YY-MM-DD'):'';
        var preventTypeIndex=this.data.preventTypeArr.findIndex(i=>{return i ==staffItem.PREVENT_TYPE});

        if(staffItem.PIC){
          var PIC =staffItem.PIC.split(',')
          this.setData({
            files4:[{url:PIC[0]}],
            files5:[{url:PIC[1]}],
            [`formData.files4`]:[{url:PIC[0]}],
            [`formData.files5`]:[{url:PIC[1]}],
          })
        }
        if(staffItem.RISK_PIC){
          var PIC =staffItem.RISK_PIC.split(',');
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
        if(staffItem.OTHER_PIC){
          var PIC =staffItem.OTHER_PIC.split(',');
          debugger
          this.setData({
            files6:PIC.map(item=>{return {url:item} }),
            [`formData.files6`]:PIC.map(item=>{return {url:item} }),
          })
        }
        this.setData({
          staffAuditId:staffItem.ID,
          relieveDate:relieveDate,
          preventTypeIndex:preventTypeIndex,
          preventType:staffItem.PREVENT_TYPE,
          healthCodeIndex:healthCodeIndex,
          nucleicAcidTestIndex:nucleicAcidTestIndex,
          healthCode:staffItem.HEALTH_CODE,
          nucleicAcidTest:staffItem.NUCLEIC_ACID_TEST,
          [`formData.healthCode`]:staffItem.HEALTH_CODE,
          [`formData.nucleicAcidTest`]:staffItem.NUCLEIC_ACID_TEST,
          [`formData.relieveDate`]:relieveDate,
          [`formData.preventType`]:staffItem.PREVENT_TYPE,
        })
      }
      
      this.setData({
          outingId:item.ID||'',
          DOCNO: item.DOCNO||'',
          type:item.type,
          backType:item.backType,
          formId:item.ID ||'',//日常监测 id 和DOCNO公用
          STAFFDOCNO:item.STAFFDOCNO,
      })
    }
    // this.getStaffAuditData(item.ID,item.formId);
    this.setData({
        uplaodFile1: this.uplaodFile1.bind(this),
        uplaodFile2: this.uplaodFile2.bind(this),
        uplaodFile3: this.uplaodFile3.bind(this),
        uplaodFile4: this.uplaodFile4.bind(this),
        uplaodFile5: this.uplaodFile5.bind(this),
        uplaodFile6: this.uplaodFile6.bind(this)
    })
    submitSwitch = false;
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
    return this.uplaodFile(files,4);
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
    debugger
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
  async toSign(){//--------------出行
    const userInfo = app.getUserInfo();
    if(this.data.staffAuditId==''){
      wx.showToast({title: '请先保存单据，再提交送签',icon:'none'})
      return;
    }
      wx.showLoading({
        title: '正在送签...',
      })
      let sendData = {
        KIND: 'MHTEPSTAFFAUDIT', 
        DOCNO: this.data.STAFFDOCNO,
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
    
  },
    //校验粤康码 核酸 行程吗
    check(){
      let HEALTH_CODE=this.data.formData.healthCode;
      let NUCLEIC_ACID_TEST=this.data.formData.nucleicAcidTest;
      var that= this;
      if(HEALTH_CODE!='绿码' || NUCLEIC_ACID_TEST!='阴性'){
        wx.showModal({
          title: '注意',
          content: `你的粤康码：${HEALTH_CODE},\r\n核酸检测结果:${NUCLEIC_ACID_TEST},\r\n请完成防疫工作后再提交表单`,
          success (res) {
            if (res.confirm) {
              // that.uploadForm();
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
            this.check()
              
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
            // console.log('上传地址',files)
            // return files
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
      console.log('上传地址',files)
      return files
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
      [this.data.files1,this.data.files2,this.data.files3,this.data.files4,this.data.files5,this.data.files6].map(files=>{
        return this.uploadPIC(files);
      })
    ).then((allFiles)=>{
          console.log('allFiles',allFiles);
          let imageUrl = [...allFiles[0],...allFiles[1],...allFiles[2]].map(item=>{return item.url}).join(',');
          let staffImageUrl = [...allFiles[3],...allFiles[4]].map(item=>{return item.url}).join(',');
          let staffOtherImageUrl = [...allFiles[5]].map(item=>{return item.url}).join(',');
          this.setData({
            imageUrl:imageUrl,
            staffImageUrl:staffImageUrl,
            staffOtherImageUrl:staffOtherImageUrl
          })
          
          this.applyStaffAuditData();
    }).catch(err=>{
      console.log(err);
    })
      
    
  
  },
  //出行的防疫小组资料
  async applyStaffAuditData(){
      let data= {
        ID:this.data.staffAuditId,
        // OUTING_ID:this.data.outingId ||'',
        PIC:this.data.staffImageUrl,
        RISK_PIC:this.data.imageUrl,
        OTHER_PIC:this.data.staffOtherImageUrl,
        BACK_TYPE:this.data.backType,
        HEALTH_CODE:this.data.formData.healthCode,
        NUCLEIC_ACID_TEST:this.data.formData.nucleicAcidTest,
        RELIEVE_DATE:this.data.relieveDate,
        PREVENT_TYPE:this.data.formData.preventType,
        // PREVENTION_FORM_ID:this.data.formId ||'',
      };
      if(this.data.backType!='DAILY'){data.OUTING_ID=this.data.outingId}
      else{data.PREVENTION_FORM_ID=this.data.formId}
      console.log(data);
      let postRes = await auth.request('POST', postStaffAuditService,  data);
      console.log(postRes);
      this.setData({
        staffAuditId:postRes.data.ID,
      })
      let message='';
      if(postRes&&postRes.statusCode==200){
        message='填写成功，请送签';
      }else{
        message='录入失败，请检查填写的数据'
      }
      wx.hideLoading();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:3000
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