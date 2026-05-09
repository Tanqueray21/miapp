// pages/epidemic/outing/outingdetail/outingdetail.js
const util = require('../../../../utils/util');
const auth = require('../../../../core/auth');
const app = getApp();
const promisify = require('../../../../lib/promisify.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
const postService = 'epidemic/ApplyOutingData';
const getService = 'epidemic/getOutingList';
const postRiskAreaService = 'epidemic/ApplyOutRiskData';
const getOutRiskService='epidemic/getOutRiskAreaList';
const delOutRiskService='epidemic/delOutRiskData';
const getRiskArea='epidemic/getRiskAreaData'
const sendSignUrl = 'Attendance/SendSign';
var context = null;// 使用 wx.createContext 获取绘图上下文 context
var isButtonDown = false;//是否在绘制中
var arrx = [];//动作横坐标
var arry = [];//动作纵坐标
var arrz = [];//总做状态，标识按下到抬起的一个组合
var canvasw = 0;//画布宽度
var canvash = 0;//画布高度
Page({

  /**
   * 页面的初始数据
   */
  data: {
    dormTypeArr:[{key:'Y',value:'是'},{key:'N',value:'否'}],
    // companyTypeArr:['顺达电脑','外包清洁','外包保安','外包食堂','S12承租','其他'],
    buildingArr:['S6','S7','S8','S9','S10','S11','生活区','其他'],
    floorArr:['1F','2F','3F','4F','5F','食堂','其他'],
    outingModeArr:['自驾','动车','公交','地铁','飞机','其他'],
    // companyTypeIndex:'',
    buildingIndex:'',
    floorIndex:'',
    ifDormIndex:'',
    outingModeIndex:'',
    checkboxItems: [
      {name: '请阅读《出行承诺书》，并且签名确认', value: '0', checked: false}
    ],
    typeT: false,//出行承诺书弹窗
    typeS:false,//签名弹窗
    time:10,
    visible: false,//控制滚动穿透
    canvasw: '',
    canvash: '',
    imgUrl: '',
    signImgUrl:'',
    info: {},
    canvas: {},
    //表单formData
    ID:'',
    formData:{
      WayToRegion:[],
      signImgUrl:'',
    },
    // companyType:'',
    building:'',
    floor:'',
    ifDorm:"",
    dorm:"",
    destination:"",
    D_street:"",
    D_community:"",
    outingMode:"",
    planOutTime:"",
    planBackTime:"",
    nowDate:util.format((new Date().getTime() - 24*60*60*1000),'YY-MM-DD'),
    out_reason:"",
    WayToRegion:[],
    getOutRiskRes:[],
    ifRead:false,
    slideButtons: [
      {
          type: 'warn',
          text: '删除',
          extClass: 'test'
      }
    ],
    riskAreaList:[],
    DOCNO:'',
    STATUS:'',
    rules: [
      // {name: 'companyType',rules: { required: true, message: '公司归属是必选项' }},
      {name: 'building',rules: { required: true, message: '请选择工作楼栋' }},
      {name: 'floor',rules: { required: true, message: '请选择工作楼层' }},
      {name: 'ifDorm',rules: { required: true, message: '请选择是否住宿' }},
      {name: 'WayToRegion',rules: { required: false }},
      {name: 'destination',rules: { required: true, message: '目的地省市区是必选项' }},
      {name: 'D_street',rules: { required: false }},
      {name: 'D_community',rules: { required: false }},
      {name: 'outingMode',rules: { required: false }},
      {name: 'out_reason',rules: { required: false }},
      {name: 'planOutTime',rules: { required: true, message: '请输入计划出行时间' }},
      {name: 'planBackTime', rules: {validator: function(rule, value, param, models) {
          console.log("1111",value, param, models);
            if (value == '' || !value) {
                return '请输入计划返顺时间'
            }
            if(new Date(models.planOutTime).getTime() > new Date(value).getTime()){
              return '请填写大于计划出行日的时间'
            }
        }},
      },
      {
          name: 'dorm',
          rules: {validator: function(rule, value, param, models) {
            console.log(value, param, models);
            //如有住宿，请填写宿舍号
              if ((value == '' || !value) && models.ifDorm=='Y') {
                  return '请填写宿舍号'
              }
          }},
      },
      {
        name:'ifRead',
        rules: {validator: function(rule, value, param, models) {
            if (!value && models.signImgUrl=='') {
                return '请阅读《出行承诺书》,并签名确认'
            }
        }},
      }
  ]
  },
  async getOutRisk(id,nowDes){
    var  getRes= await auth.request('GET', getOutRiskService,  {outingId:id})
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
  async getRiskArea(){
    var  getRes= await auth.request('GET', getRiskArea,  {exceptRiskDegree:'低风险'})
    this.setData({riskAreaList:getRes.data.result})
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log(options);
    //获取高风险地区
    this.getRiskArea();
    if(options.item){
      var item = JSON.parse(options.item);
      this.getOutRisk(item.ID,[item.D_PROVINCE,item.D_CITY,item.D_REGION])
      // var companyTypeIndex=this.data.companyTypeArr.findIndex(i=>{return i ==item.COMPANY_TYPE});
      this.putOutdetail(item);
    }
    
  },
    /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.timer= new util.Timer(this,this.data.time);
     
  },
  putOutdetail(item){
    var buildingIndex=this.data.buildingArr.findIndex(i=>{return i ==item.BUILDING});
    var floorIndex=this.data.floorArr.findIndex(i=>{return i ==item.FLOOR});
    var ifDormIndex=this.data.dormTypeArr.findIndex(i=>{return i.key ==item.IFDORM});
    var outingModeIndex=this.data.outingModeArr.findIndex(i=>{return i ==item.OUTING_MODE});
    var planOutTime = util.format(item.PLAN_OUT_TIME,'YY-MM-DD');
    var planBackTime = util.format(item.PLAN_BACK_TIME,'YY-MM-DD');
    
  
    this.setData({
      // companyTypeIndex:companyTypeIndex,
      buildingIndex:buildingIndex,
      floorIndex:floorIndex,
      ifDormIndex:ifDormIndex,
      outingModeIndex:outingModeIndex,
      
      signImgUrl:item.SIGN_PIC,
      checkboxItems: [{name: '请阅读《出行承诺书》，并且签名确认', value: '0', checked: true}],
      ID:item.ID,
      building:item.BUILDING,
      floor:item.FLOOR,
      ifDorm:item.IFDORM,
      dorm:item.DORM,
      destination:[item.D_PROVINCE,item.D_CITY,item.D_REGION],
      D_street:item.D_STREET,
      D_community:item.D_COMMUNITY,
      outingMode:item.OUTING_MODE,
      planOutTime:planOutTime,
      planBackTime:planBackTime,
      out_reason:item.OUT_REASON,
      ifRead:true,
      DOCNO:item.DOCNO,
      STATUS:item.STATUS,

      [`formData.signImgUrl`]:item.SIGN_PIC,
      // [`formData.companyType`]:item.COMPANY_TYPE,
      [`formData.ifDorm`]:item.IFDORM,
      [`formData.building`]:item.BUILDING,
      [`formData.floor`]:item.FLOOR,
      [`formData.destination`]:[item.D_PROVINCE,item.D_CITY,item.D_REGION],
      [`formData.D_street`]:item.D_STREET,
      [`formData.D_community`]:item.D_COMMUNITY,
      [`formData.outingMode`]:item.OUTING_MODE,
      [`formData.planOutTime`]:planOutTime,
      [`formData.planBackTime`]:planBackTime,
      [`formData.out_reason`]:item.OUT_REASON,
      [`formData.dorm`]:item.DORM,

    })
  },
  //from
  bindDateChange: function (e) {
    const { field } = e.currentTarget.dataset
      this.setData({
          [`formData.${field}`]: e.detail.value,
          [`${field}`]:e.detail.value
      })
  },
  bindRegionChange: function (e) {
    console.log(e);
    var destination= e.detail.value
    var dataset =e.currentTarget.dataset;
    var that = this;
    var Risk=this.data.riskAreaList.find(item=>{return item.PROVINCE ==destination[0] && item.CITY==destination[1] &&  item.REGION==destination[2]})
    if(Risk){
        wx.showModal({
          title: '注意',
          content: `你目前需要外出的是${destination[0]} ${destination[1]} ${destination[2]},它为${Risk.RISK_DEGREE}，请再次确认是否需要外出`,
          success (res) {
            if (res.confirm) {
              that.changeDestination(destination,dataset)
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
    if(field=="destination"){
      this.setData({
        destination: destination,
        [`formData.destination`]: destination
      })
    }else{
      //WayToRegion 数组 index
      this.setData({
        [`WayToRegion[${index}]`]: destination,
        [`formData.WayToRegion[${index}]`]: destination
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
  slideButtonTap(e){
    const { index} = e.currentTarget.dataset
    console.log('slide button tap',e, index)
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
  //签名
  goToSign(){
      this.setData({
        typeS: true,
        visible:true
      })
      //判断画布上是否已签名
      wx.setStorageSync('draw', false)
      this.startCanvas();
      this.initCanvas();
    
  },
  async confirmSign(){
      var imgUrl = await this.uploadImg();
      // debugger
      wx.showLoading({
        title: '加载中',
        mask: true
      })
      const upload = promisify(wx.uploadFile);
      if (!auth.isTokenExpired()) {
          await auth.getNewToken();
      }
      const token = app.getToken();
      //图片上传
      console.log(imgUrl)
      if (imgUrl!='') {
            try {
              const uploadres = await upload({
                url: fileEndUrl, 
                filePath: this.data.imgUrl,
                name: 'file',
                header: {
                  'systemName': 'SERVICE',
                  access_token: token
                }
              });
              if (uploadres && uploadres.data) {
                let data = JSON.parse(uploadres.data);
                const url = data[0].FilePath;
                this.setData({
                  signImgUrl:url,
                  [`formData.signImgUrl`]:url
                })
                console.log('url',url);
                //上传图片成功
                wx.hideLoading();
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
      this.cleardraw();
    this.setData({
        typeS: false,
        visible:false
    })
  },
  // 弹窗
  openTypeT: function() {
    this.setData({
        typeT: true,
        visible:true
    })
    this.timer.start();
  },
  confirmDialog(){
    this.setData({
        typeT: false,
        visible:false
    })
  },
  checkboxChange(e) {
    const checked = e.detail.value
    const changed = {}
    for (let i = 0; i < this.data.checkboxItems.length; i++) {
      if (checked.indexOf(this.data.checkboxItems[i].name) !== -1) {
        this.openTypeT();
        changed['checkboxItems[' + i + '].checked'] = true;
        changed['ifRead'] = true;
      } else {
        changed['checkboxItems[' + i + '].checked'] = false;
        changed['ifRead'] = false;
      }
    }
    this.setData(changed)
  },
    /**
   * 以下 - 手写签名 
   */
  startCanvas() {//画布初始化执行
    var that = this;
    //获取系统信息
    wx.getSystemInfo({
      success: function (res) {
        //根据需求调整
        canvasw = res.windowWidth -20;
        canvash = res.windowHeight;
        that.setData({ canvasw: canvasw ,canvash: canvash})
      }
    });
    this.initCanvas();
  },

  //初始化函数
  initCanvas() {
    const query = wx.createSelectorQuery()
    query.select('#canvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        const canvas = res[0].node
        this.setData({
              canvas
        })
        context = canvas.getContext('2d')
       
        context.lineWidth=4;
        context.lineCap='round'
        context.lineJoin='round';
        //设置width和height手写位置才不会发生偏移
        canvas.width = res[0].width
        canvas.height = res[0].height
      })
  },

  canvasStart(event) {
  //要添加 context.beginPath()后面才能清空画布
    context.beginPath()
    isButtonDown = true;
    arrz.push(0);
    arrx.push(event.changedTouches[0].x);
    arry.push(event.changedTouches[0].y);
    //画布上有东西了
    wx.setStorageSync('draw', true)
  },
  canvasMove(event) {
    if (isButtonDown) {
      arrz.push(1);
      arrx.push(event.changedTouches[0].x);
      arry.push(event.changedTouches[0].y);
    }

    for (var i = 0; i < arrx.length; i++) {
      if (arrz[i] == 0) {
        context.moveTo(arrx[i], arry[i])
      } else {
        context.lineTo(arrx[i], arry[i])
      }
    }
    context.clearRect(0, 0, context.width, context.height);
   
    context.lineWidth=3;
    context.lineCap='round';
    context.lineJoin='round';
    context.stroke();
    // canvas2D不需要context.draw(false);
  },

  canvasEnd(event) {
    isButtonDown = false;
  },
  //清除画布
  cleardraw() {
    arrx = [];
    arry = [];
    arrz = [];
    context.clearRect(0, 0, canvasw, canvash);
    
        wx.setStorageSync('draw', false)
        this.setData({
              imgUrl: '',
              //signBase64: ''
        })
  },

  //生成图片路径
  uploadImg() {
    var that = this
    return new Promise((resolve, reject) => {
      var draw = wx.getStorageSync('draw')
      if (!draw) {
        wx.showToast({
          title: '请完成签名!',
          icon: 'none'
        })
        return
      }
      wx.canvasToTempFilePath({
        canvas: this.data.canvas,//画布标识，传入 canvas 组件实例 （canvas type="2d" 时使用该属性）。
        success(res) {
          that.setData({
            imgUrl: res.tempFilePath,
          })
          resolve(res.tempFilePath);
        },
        fail(err) {
          console.log(err)
          reject(err);
          wx.showModal({
            title: '提示',
            content: '生成签名失败。微信当前版本不支持，请更新到最新版本！',
            showCancel: false
          });
        }
      })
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
          this.uploadData()
        }
     })
  },1500),
  async uploadData(){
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
      EMPNO:userInfo.EMPNO,
      IFDORM:formData.ifDorm,
      DORM:formData.dorm,
      D_PROVINCE:formData.destination[0],
      D_CITY:formData.destination[1],
      D_REGION:formData.destination[2],
      D_STREET:formData.D_street,
      D_COMMUNITY:formData.D_community,
      OUTING_MODE:formData.outingMode,
      PLAN_OUT_TIME:formData.planOutTime,
      PLAN_BACK_TIME:formData.planBackTime,
      OUT_REASON:formData.out_reason,
      // COMPANY_TYPE:formData.companyType,
      SIGN_PIC:formData.signImgUrl,
      FLOOR:formData.floor,
      BUILDING:formData.building,
      STATUS:'NEW',
      PROVINCE_FLAG:formData.destination[0]!='广东省'?'OUT_PROVINCE':'OUT_CITY',
    };
    let message='保存成功，请送签';
      try{
        let postRes = await auth.request('POST', postService,  data);
        if(postRes.statusCode==200 && postRes.data.ID!=''){
          this.putOutdetail(postRes.data);
          this.handleOutRisk(postRes.data.ID);//更新风险地区
          this.loadDetail(postRes.data.ID);//获取审核单号
          wx.hideLoading();
        }
      }catch(err){
        if(err.result.data.indexOf('unique constraint')!=-1)  message='出行时间重复，请重新填写出行时间'
        else{message='保存失败，请再试一次！'}
      }
      wx.hideLoading();
      wx.showToast({
        title: message,
        icon: 'none',
        duration:3000
      })
  },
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
              return auth.request('POST', delOutRiskService,  {id:item.ID});
            })
          ).then(v => {
            console.log('out_risk删除成功',v);  
            this.getOutRisk(this.data.ID,this.data.destination)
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
              return auth.request('POST', postRiskAreaService,  data);
            })
          ).then(v => {
            console.log('out_risk插入成功',v); 
            this.getOutRisk(this.data.ID,this.data.destination)  
          }) 
      }
      //this.getOutRisk(this.data.ID,this.data.destination)
  },
  async loadDetail(id){
    let postRes = await auth.request('GET', getService,  {id:id});
    console.log(postRes.data.result[0].DOCNO)
    console.log(postRes.data.result[0])
    this.setData({
      DOCNO:postRes.data.result[0].DOCNO,
      STATUS:postRes.data.result[0].STATUS,
      ID:postRes.data.result[0].ID,
    })
  },
  async toSign(){
    const userInfo = app.getUserInfo();
    if(this.data.STATUS!='APPROVED' && this.data.STATUS!='WAITING' && this.data.STATUS!='' && this.data.DOCNO!=''){
      wx.showLoading({
        title: '正在送签...',
        mask: true
      })
      let sendData = {
        KIND: 'MHTEPOUT', 
        DOCNO: this.data.DOCNO,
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
    }else if(this.data.DOCNO==''){
      wx.showToast({
        title: '请先保存单据，再提交送签',
        icon:'none'
      })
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
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },


})