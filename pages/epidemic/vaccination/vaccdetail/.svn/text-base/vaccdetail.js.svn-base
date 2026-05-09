// pages/epidemic/vaccination/vaccdetail/vaccdetail.js
const promisify = require('../../../../lib/promisify.js');
const auth = require('../../../../core/auth');
const util = require('../../../../utils/util');
const { default: date } = require('../../../../miniprogram_npm/lin-ui/common/async-validator/validator/date.js');
const postService = 'epidemic/ApplyVaccData';
const getVaccName ='epidemic/getVaccName'
const app = getApp();
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
Page({
    data:{
        ID:'',
        injectDate: '',
        injectNum: ['第一针', '第二针', '第三针'],
        injectNumIndex: '',
        factoryName:'',
        injectType: [ '腺病毒载体疫苗', '灭活疫苗','mRNA疫苗','重组亚单位疫苗'],
        injectTypeIndex: '',
        STATUS:'',
        files: [
            // {url:''},
        ],
        maximgs:5,
        formData: {
          files:[]
        },
        rules: [
            {
                name: 'injectNumIndex',
                rules: { required: true, message: '疫苗针次是必选项' }
            },
            {
                name: 'injectDate',
                rules: { required: true, message: '接种日期是必选项' }
            },
            {
                name: 'factoryName',
                rules: { required: true, message: '请输入疫苗接种厂家名字' }
            },
            {
                name: 'injectTypeIndex',
                rules: { required: true, message: '疫苗种类是必选项' }
            }
        ]
    },
    onLoad:function(options){
        // 生命周期函数--监听页面加载
        console.log(options);
        if(options.item){
          var item = JSON.parse(options.item);
          if(item.PIC){
            var PIC = item.PIC.split(',');
            var files =PIC.map(i=>{return {url:i}});
          }else{
            var files=[]
          }
          var injectNumIndex=this.data.injectNum.findIndex(i=>{return i ==item.INJECTION_TIME_NUM});
          debugger
          var injectTypeIndex=this.data.injectType.findIndex(i=>{return i == item.INJECTION_TYPE});
          var injectDate = util.format(item.INJECTION_DATE,'YY-MM-DD')
          console.log(injectDate);
          this.setData({
            ID:item.ID,
            injectNumIndex: injectNumIndex,
            injectDate: injectDate,
            factoryName:item.FACTORY_NAME,
            files:files,
            STATUS:item.STATUS,
            [`formData.injectNumIndex`]:injectNumIndex,
            [`formData.injectDate`]:injectDate,
            [`formData.factoryName`]:item.FACTORY_NAME,
            [`formData.files`]:files,
            injectTypeIndex: injectTypeIndex,
            [`formData.injectTypeIndex`]:injectTypeIndex,
          })
        }
        this.setData({
            uplaodFile: this.uplaodFile.bind(this)
        })
        this.getVaccName(item?.INJECTION_TYPE)
    },
    onReady:function(){
        // 生命周期函数--监听页面初次渲染完成
        
    },
    onShow:function(){
        // 生命周期函数--监听页面显示
        
    },
    async getVaccName(injectType){
      let getRes = await auth.request('get', getVaccName);
      console.log(getRes.data.result)
      debugger
      var vaccName = getRes.data.result.map(item=>{return item.INJECTION_TYPE})
      var injectTypeIndex=vaccName.findIndex(i=>{return i == injectType});
      if(vaccName.length!=0 ){
        this.setData({
          injectType:vaccName,
          injectTypeIndex: injectTypeIndex,
          [`formData.injectTypeIndex`]:injectTypeIndex,
        })
      }
    },
    // chooseImage: function (e) {
    //     var that = this;
    //     wx.chooseImage({
    //         sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
    //         sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
    //         success: function (res) {
    //             // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
    //             that.setData({
    //               files: that.data.files.concat(res.tempFilePaths),
    //               [`formData.files`]: that.data.files.concat(res.tempFilePaths),
    //             });
    //         }
    //     })
    // },
    // previewImage: function(e){
    //     wx.previewImage({
    //         current: e.currentTarget.id, // 当前显示图片的http链接
    //         urls: this.data.files // 需要预览的图片http链接列表
    //     })
    // },
 
   
    uplaodFile(files){
        console.log('upload files', files);
        var that =this;
        //⽂件上传的函数，返回⼀个promise
        return new Promise((resolve, reject)=>{
            const tempFilePaths = files.tempFilePaths;
            var newUrl=tempFilePaths.map(item=>{
              return {url:item}
            })
            that.setData({
                files: that.data.files.concat(newUrl),
                [`formData.files`]: that.data.formData.files.concat(newUrl),
            });
            resolve(that.data.files);
        })
    },
    delImg(e){
      this.data.files.splice(this.data.files.findIndex(item => item == e.detail.item), 1)
      this.data.formData.files.splice(this.data.formData.files.findIndex(item => item == e.detail.item), 1)
      this.setData({
        files:this.data.files,
        [`formData.files`]:this.data.formData.files
      })
    },
    uploadError(e) {
        console.log('upload error', e.detail)
    },
    uploadSuccess(e) {
        console.log('upload success', e.detail)
    },
    
    bindDateChange: function (e) {
        this.setData({
          injectDate: e.detail.value,
            [`formData.injectDate`]: e.detail.value
        })
    },
    formInputChange(e) {
        const { field } = e.currentTarget.dataset
        this.setData({
            [`formData.${field}`]: e.detail.value,
            [`${field}`]:e.detail.value
        })
    },
  
    bindInjectNumChange: function (e) {
        this.setData({
            injectNumIndex: e.detail.value,
            [`formData.injectNumIndex`]: e.detail.value
        })
    },
    bindInjectTypeChange: function (e) {
      this.setData({
          injectTypeIndex: e.detail.value,
          [`formData.injectTypeIndex`]: e.detail.value
      })
    },
    submitForm:util.throttle(function () {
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
      //是否审核
      checkStatus(){
        var that =this;
        if(this.data.STATUS=='APPROVED'){
          wx.showModal({
            title: '注意',
            content: `单据已经审核通过，若再次修改需要重新审核。 如需修改请点“确定”。`,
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
      const upload = promisify(wx.uploadFile);
      if (!auth.isTokenExpired()) {
          await auth.getNewToken();
      }
      const token = app.getToken();
      const userInfo = app.getUserInfo();
      const formData= this.data.formData;
      console.log(token,userInfo,formData)
      //图片上传
      if (this.data.files.length > 0 && this.data.files.some(item=>{return item.url.indexOf('webupload.mic.com.cn')==-1})) {
        for (let i = 0; i < this.data.files.length; i++) {
          if(this.data.files[i].url.indexOf('webupload.mic.com.cn')==-1){
            try {
              const uploadres = await upload({
                url: fileEndUrl, //仅为示例，非真实的接口地址
                filePath: this.data.files[i].url,
                name: 'file',
                header: {
                  'systemName': 'SERVICE',
                  access_token: token
                }
              });
              if (uploadres && uploadres.data) {
                let data = JSON.parse(uploadres.data);
                const url = data[0].FilePath;
                
                this.data.files[i].url =  url;
              }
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
      }
      let imageUrl = this.data.files.map(e=>e.url).join(',');
      let data= {
        ID:this.data.ID,
        EMPNO:userInfo.EMPNO,
        INJECTION_TIME_NUM:this.data.injectNum[formData.injectNumIndex],
        INJECTION_DATE:formData.injectDate,
        FACTORY_NAME:formData.factoryName,
        INJECTION_TYPE:this.data.injectType[formData.injectTypeIndex],
        PIC:imageUrl,
        ENABLED:'',
        STATUS:''
      };
      console.log(data);
      let message='填写成功';
      try{
        await auth.request('POST', postService,  data);
      }catch(err){
        if(err.result.data.indexOf('unique constraint ')!=-1){
          message='请勿重复填写'
        }else{
          message='录入失败，系统暂无改种类针次信息'
        }
      }
      wx.hideLoading();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:1500
      })
      setTimeout(()=>{
        wx.navigateBack();
      },1500)
     
    },
    
})

