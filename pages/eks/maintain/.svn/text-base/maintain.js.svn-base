import getLessLimitSizeImage2  from '../../../utils/photoCompress';
import moment from 'moment';
const promisify = require('../../../lib/promisify.js');
const util = require('../../../utils/util');
const auth = require('../../../core/auth');
const app = getApp();
const  getMainflag='eks/getMainFlag';
const  getMainItem='eks/getMaintainItem';
const  createMaintainRecordUrl='eks/createMaintainRecord';
const   uploadUrl='eks/uploadFile';
Page({
  /**
   * 页面的初始数据
   */
  data: {
    SERIAL_NUMBER:'',
    isCompress:true,
    imgUploadFile:[],
    checkAll:false,
    maintainList:[],
    header:{},
    calendar:{showCalendar: false,
    maxDate: new Date().setDate(new Date().getDate()+7),
    minDate: new Date().getTime() },
    canvasList:[],
    isUploadImg:false
  },
  /** 掃碼 */
  async scanCode(){
    //識別qrCode
      const  that=this;
     wx.scanCode({
      scanType:['barCode','qrCode','datamatrix'],
      success: async function(res) { 
        let user = app.getUserInfo();
        let res2 = await auth.request('GET', getMainflag, {
          SERIAL_NUMBER: res.result,
          MAINTAIN_DEPT:user.DEPTNO,
          MAINTAIN_EMPNO:user.EMPNO
        });
        if (res2 &&  res2.data) {
          if(res2.data.code==1){
            wx.showToast({
              title: res2.data.message,
              icon: 'none'
            });
          }else{
            let res3 = await auth.request('GET', getMainItem, {
              SERIAL_NUMBER: res.result,
              MAINTAIN_DEPT:user.DEPTNO,
              MAINTAIN_EMPNO:user.EMPNO
            }); 
            let maintainList=res3.data.lines;
            let header=res3.data.header;
            header.remark="";
            for(let i=0; i<maintainList.length;i++){
              maintainList[i].checked=false;
            }
            header.remark='';
            header.FILE_ID='';
            header.MAINTAIN_DATE = moment(new Date()).format('YYYY/MM/DD');
            that.setData({
              header:header,
              maintainList:maintainList,
              SERIAL_NUMBER:res.result,
              isCompress:true,
              isUploadImg:res3.data.isUploadflag
            });
          }
        }
      },
      fail: function(res) {   
        wx.showToast({
          title: '扫描失败',
          duration: 1000,
          icon: 'none'
        });
      }
    });

   
  },
 async search(){
   let SERIAL_NUMBER=this.data.SERIAL_NUMBER;
   wx.showLoading({
    title: '查询中',
    mask: true,
  })
  let user = app.getUserInfo();
    let res2 = await auth.request('GET', getMainflag, {
      SERIAL_NUMBER: SERIAL_NUMBER,
      MAINTAIN_DEPT:user.DEPTNO,
      MAINTAIN_EMPNO:user.EMPNO
    });
    if (res2 &&  res2.data) {
      if(res2.data.code==1){
        wx.showToast({
          title: res2.data.message,
          icon: 'none'
        });
      }else{
        let res3 = await auth.request('GET', getMainItem, {
          SERIAL_NUMBER: SERIAL_NUMBER,
          MAINTAIN_DEPT:user.DEPTNO,
          MAINTAIN_EMPNO:user.EMPNO
        }); 
        let maintainList=res3.data.lines;
        let header=res3.data.header;
        header.remark="";
        for(let i=0; i<maintainList.length;i++){
          maintainList[i].checked=false;
        }
        header.remark='';
        header.FILE_ID='';
        header.MAINTAIN_DATE = moment(new Date()).format('YYYY/MM/DD');
        this.setData({
          header:header,
          maintainList:maintainList,
          isCompress:true,
          isUploadImg:res3.isUploadflag
        });
      }
      wx.hideLoading();
    }else{
      wx.showToast({
        title: '保養信息查詢失敗，請檢查資產編號是否正確',
        duration: 1000,
        icon: 'none'
      });
    }
  },
  /**增加圖片 */
  addImage(e){
    //檢查文件類型
    let isPicture=util.isPicture(e.detail.all[0]);
    if(!isPicture){
      wx.showToast({
        title: '文件類型有誤，請上傳圖片類型',
        duration: 1000,
        icon: 'none'
      });
    }else{
      this.setData({
        imgUploadFile: e.detail.all
      });
      //圖片壓縮
      //this.imageCompress();
  }
  },
  removeImage(e){
    this.setData({
      imgUploadFile: e.detail.all
    });
  },
  /** 提交 */
  submit:function (){
    //let user = app.getUserInfo();
    let maintainList=this.data.maintainList;
    let  checkMaintainItem=0;
    for (let i = 0; i < maintainList.length; i++) {
       if(maintainList[i].checked){
        checkMaintainItem++;
       }
    }
    if(checkMaintainItem==0){
      wx.showToast({
        title: '至少勾選一個保養項目',
        duration: 3000,
        icon: 'none'
      });
      return false;
    }
    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    //圖片上傳
    //有部門不上傳圖片
   if (this.data.isUploadImg){
    this.upload();
   }else{
    this.createMaintainRecord();
   }
  },
 
  /** 圖片壓縮 */
  upload(){
    let that=this;
    let user = app.getUserInfo();
    let  uploadFile= this.data.imgUploadFile;
    if (uploadFile.length > 0) {
      for (let i = 0; i < uploadFile.length; i++) {
          let canvasId='zipCanvas'+i;
          let limitSize=200;//大小限制200kb
          let drawWidth=wx.getSystemInfoSync().windowWidth;
          getLessLimitSizeImage2(that,canvasId,uploadFile[i],drawWidth,limitSize,async (resPath)=>{
             console.log('Url:'+resPath);
            let uploadImg= wx.getFileSystemManager().readFileSync(resPath,'base64');

            let formData={file:uploadImg,MAINTAIN_DATE:that.data.header.MAINTAIN_DATE,serial_number:that.data.SERIAL_NUMBER,empno:user.EMPNO,SEQ:i+1};
                
            let uploadRes =await auth.request('POST',uploadUrl,formData);
    
            if(uploadRes && uploadRes.data.code==0){
              let header = that.data.header;
              header.FILE_ID+=(header.FILE_ID.length>0?",":"")+uploadRes.data.image_id;
              that.setData({
                header: header
              });
              if(i+1==uploadFile.length){
                setTimeout(this.createMaintainRecord,i*1000);
              }
            }else{
              wx.showToast({
                title: '圖片上傳失敗，請聯繫MIS',
                duration: 3000,
                icon: 'none'
              });
            }
          }); 
     }

    }else{
      wx.showToast({
        title: '請拍照上傳保養圖片',
        duration: 3000,
        icon: 'none'
        });
     }
  },
   /** 保養記錄創建 */
   async createMaintainRecord(){
    let user = app.getUserInfo();
      let header = this.data.header;
      let param={
        SERIAL_NUMBER: this.data.SERIAL_NUMBER,
        lines:this.data.maintainList,
        header:header,
        EMPNO:user.EMPNO
      };
      //創建保養資料
       let create=await auth.request('POST', createMaintainRecordUrl, param);

    if(create && create.data && create.data.code==0){
      wx.showToast({
        title: '設備保養成功',
        duration: 3000,
        icon: 'none'
      });
      this.setData({
          SERIAL_NUMBER:'',
          imgUploadFile:[],
          checkAll:false,
          maintainList:[],
          header:{},
      });
    }else{
      wx.showToast({
        title: '設備保養失敗，請聯繫MIS',
        duration: 3000,
        icon: 'none'
      });
    }
  },
  /** 全部勾選保養項目 */
  ChangeCheckAll(e){
    let  maintainList=this.data.maintainList;
    for(let i=0; i<maintainList.length;i++){
      maintainList[i].checked=e.detail.checked;
    }
    this.setData({
      checkAll:e.detail.checked,
      maintainList:maintainList
    });
  },
  /** 單個勾選保養項目 */
  clickMaintainItem(e){
    let  maintainList=this.data.maintainList;
    let key=e.detail.key;
    let checkedCount=0;
    let checkAll=false;
    for(let i=0; i<maintainList.length;i++){
      if(key==maintainList[i].SEQ){
        maintainList[i].checked=e.detail.checked;
      }
      if(maintainList[i].checked){checkedCount++;}
    }
    if(checkedCount==maintainList.length){
      checkAll=true;
    }

    this.setData({
      checkAll:checkAll,
      maintainList:maintainList
    });
  },
  /**備註 */
  changeComment(e){
    this.setData({
      header: Object.assign(this.data.header, {
        remark: e.detail.value
      })
    });
  },
  /**顯示時間 */
  showDatePicker() {
    this.setData({
      calendar: Object.assign(this.data.calendar, {
        showCalendar: true
      })
    })
  },
  /**選擇時間 */
  onChangeDate(e) {
    let header = this.data.header;
    header.MAINTAIN_DATE = moment(new Date(e.detail)).format('YYYY/MM/DD');
    this.setData({
      header: header,
      calendar: Object.assign(this.data.calendar, {
        showCalendar: false
      })
    });
  },
  /**手動輸入編號 */
  serialNumberKeyIn(e){
    this.setData({
      SERIAL_NUMBER: e.detail.value
    });
  }
})