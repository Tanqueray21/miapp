import moment from 'moment';
import * as Rx from '../../../lib/rxjs.umd.min';
const sendSignUrl = 'Attendance/SendSign';
const cancelSignUrl = 'Attendance/CancelSign';
const {
  switchMap,
  distinctUntilChanged,
  debounceTime
} = Rx.operators;
const searchEmp = new Rx.Subject();
const searchDept = new Rx.Subject();
const app = getApp();
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const promisify = require('../../../lib/promisify.js');
const getUserUrl = 'Guid/GetUserLikeNoSite';
const getDeptUrl = 'visitor/getAllDepts';
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';
let mySub,mySub1;
Page({

  /**
   * 页面的初始数据
   */
  data: {
    page: '',             // 跳轉頁面類型
    colleague: [],        // 单据申请人
    deptlists: [],        // 费用部门
    parmData: [],         // 治具參數  
    engineerList: [],     // 治具工程师
    processList: [],      // 治具进度
    selectProcess: '',    // 选择进度
    ProcessRemark: '',    // 进度备注
    recordList: [],       // 最新版本进度，用于判断maxVersion值
    maxVersion: 0,       // 最新版本：进度version、报告version
    imgList: [],      // 驗收報告以及實物图list
    signList: [],         // 签核名单
    uploadSampleFile: [], // 樣品板上傳組件
    uploadReportFile: [], // 驗收報告上傳組件
    uploadMouldFile: [],  // 治具實物上傳組件
    sampleimagesUrls: [], // 樣品板圖片顯示
    reportimagesUrls: [], // 驗收報告圖片顯示
    mouldimagesUrls: [],  // 治具實物圖片顯示
    sending:false,        // 提交防呆按鈕，避免用戶多次點擊提交
    userInfo: [],
    userEdit: false,
    engineerEdit: false,
    formData: {
      ID: 0,
      SITE: 'MSL',
      IS_OUTSIDE: false,
      TYPE: '',
      MD_NO: '',
      PARM:'',
      ENGINEER:'',
      MD_NUMBER:'',
      PRICE: 0,
      CHARGE_DEPTNO:'',
      CHARGE_DEPTNAME:'',
      MACHINE:"",
      SAMPLE_IMG:'',
      // REPORT_IMG:'',
      // MOULD_IMG:'',
      DATA_PATH:'',
      EXPECT_DATE: '',
      ACTUAL_DATE: '',
      STATUS: '',
      PROCESS_FLAG: 0,
      MAKING_FLAG: 0,
      ADVANCE_FLAG: 0,
      APPLY_NAME:'',
      APPLY_EMPNO:'',
      APPLY_DEPT_NAME:'',
      CREATED_EMPNO:'',
      CREATION_DATE:'',
      CREATED_BY: 0,
      REMARK:'',
      PR_NO:'',
    },
    requiredRules: {
      required: true,
    },
    isClear: false,
    // isEngineer: false,
    isOpen: false,
    timetitle: '交付時間',
    action: '查看'
  },

  /**
   * 生命周期函数--监听页面加载
   *    傳遞參數
   *     type：page=是apply頁帶過來的治具類型，用于查詢治具參數與
   *           對應工程師
   *     detail：apply選擇的治具類型名稱，用於顯示
   *     data：list帶過來的單據詳情
   *     page：源跳轉頁面，配合判斷字段顯示與可改控制(apply、mine、search、cinfirm、process、upload、close)
   */
  onLoad: async function (options) {
    wx.showLoading({
      title: '加載中',
      mask: true,
    })
    mySub = new Rx.Subscription();
    mySub1 = new Rx.Subscription();
    mySub = searchEmp.asObservable().pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((term) => {
        if (term.trim().length > 2) {
          const empname = term.trim().toUpperCase().replace(/^\"/g, '').replace(/\"$/g, '');
          return auth.request('GET', getUserUrl, {
            emp_name: empname
          })
        } else {
          this.colleague = [];
          return Rx.of([]);
        }
        return Rx.of([]);
      }),
    ).subscribe(
      (res) => {
        this.setData({
          colleague: res.data
        })
      },
      err => {
        console.log(err);
      },
    );

    mySub1 = searchDept.asObservable().pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((term) => {
        if (term.trim().length > 2) {
          const dept_infor = term.trim().toUpperCase().replace(/^\"/g, '').replace(/\"$/g, '');
          return auth.request('GET', getDeptUrl, {
            dept_infor: dept_infor
          })
        } else {
          this.deptlists = [];
          return Rx.of([]);
        }
        return Rx.of([]);
      }),
    ).subscribe(
      (res) => {
        this.setData({
          deptlists: res.data
        })
      },
      err => {
        console.log(err);
      },
    );

    let userData, res = [], res1 = [], res2 = [], res3= [], res4=[], signData = [], sampleUrlArr = [], reportUrlArr = [], mouldUrlArr = [];
    let versions = 0;

    let userInfo = app.getUserInfo();
    // 獲取user角色權限
    // let isEngineer=  auth.hasPrivilege('MOULD_ENGINEER','mould/comfirm');
    
    this.setData({
    //  isEngineer:isEngineer,
     action:options.type == 'mine' ? '查看':'編輯',
     page: options.page,
    });
    if(options.dataID){
      // let datas = JSON.parse(options.dataID);
      // 查詢單據詳情
      res = await auth.request('GET', 'mould/getDataList', {
        id: options.dataID
      });
      userData = res.data[0];
     
      // 查詢單據簽核名單
      res4 = await auth.request('GET', 'mould/getSignList', {
        md_no: userData.MD_NO
      });
      if(res4.data){
        // 取最新版本數據簽核名單
        let arr = res4.data.map(e => e.REVISION);
        let max = Math.max.apply(null, arr);
        signData = res4.data.filter(e => Number(e.REVISION) === max);
      }
     
      // 製作進度所有步驟
      res3 = await auth.request('GET', 'mould/getProcessList', {
        num: userData.STATUS == 'ADVANCED' ? 2 : 1
      });
      userData.IS_OUTSIDE = userData.IS_OUTSIDE == 'Y' ;
     
      // 日期格式化
      userData.EXPECT_DATE = userData.EXPECT_DATE === null ? '' : moment(userData.EXPECT_DATE).format('YYYY-MM-DD');
      userData.ACTUAL_DATE = userData.ACTUAL_DATE === null ? '' : moment(userData.ACTUAL_DATE).format('YYYY-MM-DD');
      // 獲取模具參數
      if(userData.PARM == null){ //治具参数为空时用治具类型查询
        res1 = await auth.request('GET', 'mould/getParameterList', {
          num: 3,
          type: userData.TYPE
        });
      } else {
        res1 = await auth.request('GET', 'mould/getParameterList', {
          num: 2,
          type: userData.PARM
        });
      }
      

      if(userData.ENGINEER == '劉建華'){
        res2 = [];
        userData.IS_OUTSIDE = true;
      }else {
        // 獲取模具工程師
        res2 = await auth.request('GET', 'mould/getEngineerrList', {
          num: 2,
          type: userData.ENGINEER
        });
      }
      // 確定版本值
      if(options.page =='process'){
        if (userData.recordList.length > 0) {
          let cur = userData.recordList.filter(e => e.PROJECT == 'TE驗收');
          versions = cur.length+1;
        }else {
          versions =1;
        }
      }else if(options.page =='upload'){
        if (userData.recordList.length > 0) {
          let cur = userData.recordList.filter(e => e.PROJECT == 'TE驗收');
          versions = cur.length;
        }else {
          versions =1;
        }
      }else {
        versions = 0; // 不需要用到的時候
      }
      // 圖片批量顯示處理
      if(!util.isNull(userData.SAMPLE_IMG)){
        sampleUrlArr = userData.SAMPLE_IMG.split(",").map(e=> 
          e.indexOf('http') > -1 ? e : 'https://miwebapi.mic.com.cn/'+e
        )
      }

      if(userData.imgList.length > 0){
        userData.imgList.forEach( e => {
          let arr1 = [], arr2 = [];
          if(e.REPORT_IMG !==null){
            arr1 = e.REPORT_IMG.split(",").map(e=>
              e.indexOf('http') > -1 ? e : 'https://miwebapi.mic.com.cn/'+e
            )
          }
          if(e.MOULD_IMG !== null){
            arr2 = e.MOULD_IMG.split(",").map(e=>e.indexOf('http') > -1 ? e : 'https://miwebapi.mic.com.cn/'+e)
          }
          e.REPORT_IMG = arr1;
          e.MOULD_IMG = arr2;
        })

        let l = userData.imgList.length;
        if(userData.STATUS == 'FINISHED'){
          reportUrlArr = userData.imgList[l-1].REPORT_IMG;
          mouldUrlArr = userData.imgList[l-1].MOULD_IMG;
        }else if(userData.STATUS == 'CHECKED' && userData.imgList && userData.imgList.length > 0 && userData.imgList[userData.imgList.length - 1].CLOSE_TIME == null){
          reportUrlArr = userData.imgList[l-1].REPORT_IMG;
          mouldUrlArr = userData.imgList[l-1].MOULD_IMG;
        }
      }
      
    }else {
      userData = {
        APPLY_NAME:userInfo.NICK_NAME,
        APPLY_EMPNO:userInfo.EMPNO,
        APPLY_DEPT_NAME:userInfo.DEPT_NAME,
        CREATED_EMPNO:userInfo.EMPNO + ',' + userInfo.NICK_NAME + ',' + userInfo.USER_NAME,
        CREATED_BY:userInfo.ID,
        TYPE:options.detail
      }

      // 獲取模具參數
      res1 = await auth.request('GET', 'mould/getParameterList', {
        num: 1,
        type: options.type
      });

      // 獲取模具工程師
      res2 = await auth.request('GET', 'mould/getEngineerrList', {
        num: 1,
        type: options.type
      });
    }

    this.setData({
      parmData: res1.data,
      engineerList: res2.data,
      recordList: userData.recordList ? userData.recordList : [],
      imgList: userData.imgList ? userData.imgList : [],
      processList: res3.data ? res3.data : [],
      signList: signData,
      sampleimagesUrls: sampleUrlArr,
      reportimagesUrls: reportUrlArr,
      mouldimagesUrls: mouldUrlArr,
      formData: Object.assign(this.data.formData, userData),
      userInfo: userInfo,
      maxVersion:versions
    })
    this.JudgeStatus();
    wx.hideLoading();
    wx.lin.initValidateForm(this);
  },

  //样品板图片
  YPBpreview: function (e) {
    wx.previewImage({
      current: e.currentTarget.dataset.url, // 当前显示图片的http链接
      urls: this.data.sampleimagesUrls // 需要预览的图片http链接Array
    })
  },

  YSpreview: function (e) {
    wx.previewImage({
      current: e.currentTarget.dataset.url, // 当前显示图片的http链接
      urls: this.data.imgList[e.currentTarget.dataset.index].REPORT_IMG // 需要预览的图片http链接Array
    })
  },

  SWpreview: function (e) {
    wx.previewImage({
      current: e.currentTarget.dataset.url, // 当前显示图片的http链接
      urls: this.data.imgList[e.currentTarget.dataset.index].MOULD_IMG // 需要预览的图片http链接Array
    })
  },

  // 字段動態顯示編輯
  JudgeStatus(){
    let status = this.data.formData.STATUS;
    let user = this.data.userInfo;
    let userValue = false,engValue = false;
    // 未送簽狀態的只有用戶本人可以修改，無論是哪個頁面（apply、mine、search）
    if ((status == '' || status == 'NEW' || status == 'CANCELED' || status == 'REJECTED') && (user.EMPNO ==  this.data.formData.APPLY_EMPNO || user.ID == this.data.formData.CREATED_BY)) {
      userValue = true;
      engValue = false;
    } else if (status == 'WAITING') {
      userValue = false;
      engValue = false;
    } else if (status == 'APPROVED') {// 工程師確認頁面修改
      if (this.data.page == 'confirm') {
        engValue = true;
      } else {
        engValue = false;
      }
      userValue = false;
    } else if (status == 'RECEIVED' || status == 'ADVANCED') {// 工程師更新進度
      if (this.data.page == 'process') {
        engValue = true;
      } else {
        engValue = false;
      }
      userValue = false;
    } else if (status == 'MAKED' || status == 'CHECKED') {
      if (this.data.page == 'upload' || this.data.page == 'close') { // 工程師上傳資料和結案
        engValue = true;
      } else {
        engValue = false;
      }
      userValue = false;
    }
    this.setData({
      userEdit: userValue,
      engineerEdit: engValue,
    })
  },

  //
  typeSelect(e) {
    if (e.detail.key >0) {
      this.setData({
        formData: Object.assign(this.data.formData, {
          IS_OUTSIDE: true,
          ENGINEER: '劉建華'
        })
      })
    } else {
      this.setData({
        formData: Object.assign(this.data.formData, {
          IS_OUTSIDE: false,
          ENGINEER: ''
        })
      })
    }
  },

  // 模糊查詢申請人
  applyKeyIn(item) {
    if (item.detail.value.length < 3) {
      this.setData({
        colleague: []
      })
    } else {
      searchEmp.next(item.detail.value);
    }
  },

  // 選擇申請人
  chooseKeyPerson(e) {
    const target = e.currentTarget.dataset.item;
    const applyDate = {
      APPLY_NAME: target.NICK_NAME,
      APPLY_DEPT_NAME: target.DEPT_NAME,
      APPLY_EMPNO: target.EMPNO
    }
    this.setData({
      formData: Object.assign(this.data.formData, applyDate)
    })
    this.setData({
      colleague: []
    });
  },

  // 清空申請人
  clearKeyPersonInput() {
    const applyDate = {
      APPLY_NAME: '',
      APPLY_DEPT_NAME: '',
      APPLY_EMPNO: ''
    }
    this.setData({
      colleague: [],
      formData:Object.assign(this.data.formData, applyDate)
    })
  },

  // 模糊查詢费用部门
  deptKeyIn(item) {
    if (item.detail.value.length < 3) {
      this.setData({
        deptlists: []
      })
    } else {
      searchDept.next(item.detail.value);
    }
  },


  // 選擇费用部门
  chooseKeyDept(e) {
    const target = e.currentTarget.dataset.item;
    const deptData = {
      CHARGE_DEPTNAME: target.SHORT_NAME,
      CHARGE_DEPTNO: target.DEPTNO
    }
    this.setData({
      formData: Object.assign(this.data.formData, deptData)
    })
    this.setData({
      deptlists: []
    });
  },

  // 清空费用部门
  clearKeyDeptInput() {
    const deptData = {
      CHARGE_DEPTNAME: '',
      CHARGE_DEPTNO: ''
    }
    this.setData({
      deptlists: [],
      formData:Object.assign(this.data.formData, deptData)
    })
  },

  // 费用部门
  newdeptKeyIn(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        CHARGE_DEPTNO: e.detail.value,
      })
    })
  },


  // 選擇模具參數
  selectParm(e){
    this.setData({
      formData: Object.assign(this.data.formData, {
        PARM: e.detail.name,
      })
    })
  },

  // 選擇模具工程師
  selectEngineer(e){
    this.setData({
      formData: Object.assign(this.data.formData, {
        ENGINEER: e.detail.name,
      })
    })
  },

   // 申請理由
   remarkKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        REMARK: event.detail.value
      })
    })
  },

  // 機種名
   machineKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        MACHINE: event.detail.value
      })
    })
  },

  // 数量
  mdnumberKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        MD_NUMBER: event.detail.value
      })
    })
  },

  // 價格
   priceKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        PRICE: event.detail.value
      })
    })
  },

  // PR單號
  prKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        PR_NO: event.detail.value
      })
    })
  },

  // 添加樣品圖片
  addSampleImage(e) {
    this.setData({
      uploadSampleFile: e.detail.all
    })
  },

  // 移除樣品圖片
  removeSampleImg(e){
    this.setData({
      sampleimagesUrls: e.detail.all
    })
  },

  // 添加驗收報告圖片
  addReportImage(e) {
    this.setData({
      uploadReportFile: e.detail.all
    })
  },

  // 移除驗收報告圖片
  removeReportImg(e){
    this.setData({
      reportimagesUrls: e.detail.all
    })
  },

  // 上傳治具實物圖片
  addMouldImage(e) {
    this.setData({
      uploadMouldFile: e.detail.all
    })
  },

  // 移除治具實物圖片
  removeMouldImg(e){
    this.setData({
      mouldimagesUrls: e.detail.all
    })
  },

  //相關資料路徑
  pathKeyIn(event) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        DATA_PATH: event.detail.value
      })
    })
  },

  // 期望交付時間
  etimeChange(idate) {
    let todaytime = Date.parse(moment(new Date()).format('YYYY-MM-DD'));
    let etime = Date.parse(moment(idate.detail.value).format('YYYY-MM-DD')) - todaytime;
    if (etime <= 0) {
      wx.showToast({
        title: '不能選擇過去的時間',
        icon: 'none'
      })
      return
    }else {
      this.setData({
        formData: Object.assign(this.data.formData, {
          EXPECT_DATE: idate.detail.value
        })
      })
    }
  },

  // 實際交付時間
  atimeChange(idate) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        ACTUAL_DATE: idate.detail.value
      })
    })
  },


  /**
   * 
   * 進度反饋
   * 
   */
  // 選擇進度
  selectProject(e){
    this.setData({
      selectProcess: e.detail.name
    })
  },

  //進度備註
  rmarkKeyIn(e){
    this.setData({
      ProcessRemark: e.detail.value
    })
  },

  // 製作進度弹出框
  progressDetail(){
    this.setData({
      isOpen:!this.data.isOpen
    })
  },

  // 上传图片
  async uploadImg(imgArr = []){
    const upload = promisify(wx.uploadFile);
    const token = app.getToken();
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    let imageUrl = '';
    for (let i = 0; i < imgArr.length; i++) {
      try {
          if(imgArr[i].indexOf('/tmp') > -1){
            const uploadres = await upload({ 
              url: fileEndUrl, 
              filePath: imgArr[i],
              name: 'file',
              header: {
                'systemName': 'MOULD',
                access_token: token
              }
            });
            if (uploadres && uploadres.data) {
              let data = JSON.parse(uploadres.data);
              const url = data[0].FilePath;
              if (util.isNull(imageUrl)) {
               imageUrl = url;
              } else {
               imageUrl = imageUrl + ',' + url;
              }
            }
          } else {
            if (util.isNull(imageUrl)) {
             imageUrl = imgArr[i];
            } else {
             imageUrl = imageUrl + ',' + imgArr[i];
            }
          // }
        }
      } catch (error) {
        wx.hideLoading();
        wx.showToast({
          title: '上传图片失败，请联系MIS',
          icon: 'none'
        })
        return
      }
    }
    return imageUrl;
  },

  changeSend(){
    this.setData({
      sending:!this.data.sending
    });
  },

  /**
   * 
   * submit操作類型
   * save 保存、上傳驗收報告、治具實物
   * send 送簽                                                  
   * confirm 確認訂單（修改單據狀態、價格、交付時間）
   * progress 更新製作進度（修改進度標識；勾選“TE驗收”修改單據狀態）
   * advanced 版本進階（修改單據狀態）                            
   * close 結案（修改單據狀態+實際交付時間）
   */
  async submit(e) {
    this.changeSend();
    let buttontype = e.currentTarget.dataset.type; // 操作類型
    // 處理數據
    let saveData = this.data.formData;
   
    // if (util.isNull(saveData.PARM)) {
    //   this.changeSend();
    //   wx.showToast({
    //     title: '請選擇參數',
    //     icon: 'none'
    //   })
    //   return;
    // }

    // if (util.isNull(saveData.ENGINEER)) {
    //   this.changeSend();
    //   wx.showToast({
    //     title: '请填具体工程師',
    //     icon: 'none'
    //   })
    //   return
    // }

    if (util.isNull(saveData.MACHINE)) {
      this.changeSend();
      wx.showToast({
        title: '请填写機種名',
        icon: 'none'
      })
      return
    }

    if (util.isNull(saveData.CHARGE_DEPTNO)) {
      this.changeSend();
      wx.showToast({
        title: '请填写費用部門',
        icon: 'none'
      })
      return
    }

    if (util.isNull(saveData.DATA_PATH)) {
      this.changeSend();
      wx.showToast({
        title: '请填写相關資料路徑',
        icon: 'none'
      })
      return
    }
    let todaytime = Date.parse(moment(new Date()).format('YYYY-MM-DD'));
    let etime = Date.parse(saveData.EXPECT_DATE) - todaytime;
    if (util.isNull(saveData.EXPECT_DATE)) {
      this.changeSend();
      wx.showToast({
        title: '請選擇交付時間',
        icon: 'none'
      })
      return;
    }else if((saveData.STATUS =='' || saveData.STATUS =='NEW' || saveData.STATUS =='CANCELED' || saveData.STATUS == 'REJECTED') && etime < 0){
      this.changeSend();
      wx.showToast({
        title: '不能選擇過去的時間为交付时间',
        icon: 'none'
      })
      return;
    }
    let wxs = false;  // 微信通知
    if(buttontype == 'save' || buttontype == 'send'){// 單據保存或送簽；上傳圖片
      saveData.STATUS = saveData.ID == 0 ?'NEW': this.data.page =='upload'&& saveData.STATUS=='MAKED' ? 'CHECKED': saveData.STATUS;
      saveData.CREATION_DATE = saveData.ID == 0 ? moment().format('YYYY-MM-DD HH:mm:ss') : saveData.CREATION_DATE;
    }else if(buttontype =='confirm'){// 內置：確認訂單 外製：直接結案
      if(saveData.IS_OUTSIDE){
        saveData.STATUS = 'FINISHED';
        saveData.ACTUAL_DATE = moment().format('YYYY-MM-DD');
      }else {
        saveData.STATUS = 'RECEIVED';
        if(saveData.PRICE < 1){
          this.changeSend();
          wx.showToast({
            title: '價格不能為0',
            icon: 'none'
          })
          return;
        }
      }
    }else if (buttontype =='progress'){// 進度反饋
      let flag = this.data.processList.filter(e=>e.PROJECTS ==this.data.selectProcess)[0].LOOKUP_CODE;
      if(saveData.MAKING_FLAG == 6 && saveData.STATUS == 'ADVANCED'){
        saveData.ADVANCE_FLAG = flag;
      }else {
        saveData.MAKING_FLAG = flag;
      }
      saveData.recordList.push({
        ID: 0,
        MASTER_ID: 0,
        VERSION: this.data.maxVersion,
        REMARK: '',
        PROJECT: this.data.selectProcess,
        CREATION_DATE: ''
      })
      if(this.data.selectProcess == 'TE驗收'){// 更新進度到最後一步，自動將狀態改為待驗收
        if(saveData.STATUS == 'ADVANCED'){  // 治具升級最後一步的LOOKUP_CODE是91，改為10
          saveData.ADVANCE_FLAG = 10;
        }
        saveData.STATUS = 'MAKED';
        saveData.CNSTATUS = '待驗收';
        wxs = true;
      }
    }else if(buttontype =='advanced'){// 治具進階
      saveData.STATUS = 'ADVANCED';
      saveData.ADVANCE_FLAG = 0;
      saveData.CNSTATUS = '再製作';
    }else if (buttontype =='close'){// 結案
      if(this.data.reportimagesUrls.length == 0){
        wx.showToast({
          title: '请上传治具实物图片',
          icon: 'none'
        })
        return;
      }else {
        saveData.STATUS = 'FINISHED';
        saveData.ACTUAL_DATE = moment().format('YYYY-MM-DD');
      }     
    }
  
    // 樣品板图片上传  
    let imageUrl = '';
    if (this.data.uploadSampleFile.length > 0) {
      await this.uploadImg(this.data.uploadSampleFile).then(res=>{
        imageUrl = res;
      })
    } else if(this.data.uploadSampleFile.length == 0 && this.data.sampleimagesUrls.length == 0) {
      this.changeSend();
      wx.showToast({
        title: '请至少上傳一張樣品圖片',
        icon: 'none'
      })
      return;
    }
   // 驗收報告图片上传
    let imageUrl2 = '';
    if(this.data.page == 'upload'){
      if (this.data.uploadReportFile.length > 0) {
        await this.uploadImg(this.data.uploadReportFile).then(res=>{
          imageUrl2 = res;
        })
      }else if(this.data.uploadReportFile.length == 0 && this.data.reportimagesUrls.length == 0) {
        this.changeSend();
        wx.showToast({
          title: '请至少上傳一張報告圖片',
          icon: 'none'
        })
        return;
      }
    }
   // 治具成品图片上传
    let imageUrl3 = '';
    if(this.data.page == 'upload'){ // && this.data.reportimagesUrls.length > 0
      if (this.data.uploadMouldFile.length > 0) {
        await this.uploadImg(this.data.uploadMouldFile).then(res=>{
          imageUrl3 = res;
        })
      }
    }
    if(saveData.STATUS == 'MAKED' || saveData.STATUS == 'CHECKED'){
      if (this.data.imgList.length > 0 && this.data.imgList[this.data.imgList.length - 1].CLOSE_TIME == null) {
        // 修改
        Object.assign(this.data.imgList[this.data.imgList.length - 1], {
          REPORT_IMG: imageUrl2 == '' ? this.data.reportimagesUrls.join(",") :imageUrl2,
          MOULD_IMG: imageUrl3 == '' ? this.data.reportimagesUrls.join(",") :imageUrl3,
        })
      } else {
        // 新增
        let data = {
          ID: 0,
          MASTER_ID: 0,
          VERSION: this.data.maxVersion,
          REPORT_IMG: imageUrl2,
          MOULD_IMG: imageUrl3,
          CLOSE_TIME: ''
        }
        this.data.imgList.push(data);
      }
    }
    
    if(buttontype =='close'){
      Object.assign(this.data.imgList[this.data.imgList.length - 1], {
        CLOSE_TIME: moment(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      })
    }
    
    // 圖片格式轉換，數組轉字符串
    this.data.imgList.forEach(i=>{
      i.REPORT_IMG = typeof(i.REPORT_IMG) == 'object' ? i.REPORT_IMG.join(",") : i.REPORT_IMG;
      i.MOULD_IMG = typeof(i.MOULD_IMG) == 'object' ? i.MOULD_IMG.join(",") : i.MOULD_IMG;
    })
    saveData.imgList = this.data.imgList;
    
    saveData.IS_OUTSIDE  = saveData.IS_OUTSIDE ? 'Y' : 'N';
    
    // 提交API
    let postRes = await auth.request('POST', 'mould/applyMouldData', Object.assign(saveData, {
      SAMPLE_IMG:imageUrl == '' ? this.data.sampleimagesUrls.join(",") :imageUrl,
    }));
    
    if (postRes && postRes.statusCode == 200) {
      // 推送微信通知
      if(wxs){
        let res = await auth.request('GET', 'mould/getEngineerEmpno', {
          name: saveData.ENGINEER
        });
        let one = {
          empno: saveData.APPLY_EMPNO,
          md_no: saveData.MD_NO,
          machine: saveData.MACHINE,
          date: moment(saveData.EXPECT_DATE).format('YYYY-MM-DD')
        }
    
        let two = {
          empno: res.data[0].EMPNO,
          md_no: saveData.MD_NO,
          machine: saveData.MACHINE,
          date: moment(saveData.EXPECT_DATE).format('YYYY-MM-DD')
        }

        let postRes1 = await auth.request('POST', 'mould/sendWxMessage', [one, two]);
        if (postRes1 && postRes1.statusCode == 204) {
          this.progressDetail();
          wx.hideLoading();
          wx.navigateBack();
          wx.showToast({
            title: '提交成功',
            icon: 'none'
          })
        }
      }

      if (buttontype == 'send'){
        let sendData = {
          KIND: 'MHTMOULD', 
          DOCNO: postRes.data.MD_NO,
          EMPNO: this.data.formData.APPLY_EMPNO
        };
        auth.request('POST', sendSignUrl, sendData);
        wx.hideLoading();
        wx.navigateTo({
          url: '/pages/mould/mould'
        })
        wx.showToast({
          title: '送签成功',
          icon: 'none'
        })
      } else {
        wx.hideLoading();
        if(this.data.formData.ID == 0){
          wx.navigateTo({
            url: '/pages/mould/mould'
          })
        } else {
          this.setData({
            sending:!this.data.sending,
            formData: Object.assign(this.data.formData, postRes.data)
          })
          // this.changeSend();
          wx.showToast({
            title: '提交成功！',
            icon: 'none'
          })
          if(buttontype == 'progress'){
            this.progressDetail();
            wx.navigateBack();
          }
          if((buttontype == 'confirm' && saveData.IS_OUTSIDE == 'Y') || saveData.STATUS =='MAKED' || saveData.STATUS =='CHECKED'){
            wx.navigateBack();
          }
        }
      }  
    } else {
      this.changeSend();
      wx.hideLoading();
      wx.showToast({
        title: '提交失败，请联系MIS',
        icon: 'none'
      })
    }
  },

  // 取消送簽
  async cancelSendForm() {
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    let sendData = {
      KIND: 'MHTMOULD',
      DOCNO: this.data.formData.MD_NO,
    };
    try {
      auth.request('POST', cancelSignUrl, sendData);  
      wx.hideLoading();
      wx.showToast({
        title: '取消送签成功',
        icon: 'none'
      });
      wx.navigateBack();
      // wx.navigateTo({
      //   url: '/pages/mould/mould'
      // })
    } catch (e) {
      this.changeSend();
      wx.hideLoading();
      wx.showToast({
        title: '取消送签失败',
        icon: 'none'
      });
    }
  },

})