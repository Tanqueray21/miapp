const promisify = require('../../../lib/promisify.js');
const auth = require('../../../core/auth');
const util = require('../../../utils/util');
const { async } = require('../../../lib/regeneratorRuntime.js');
const fileEndUrl = 'https://webupload.mic.com.cn:8888/SystemOperation/UploadFiles';

const getPartNo = 'badMaterial/getPartNo';
const getMakerName = 'badMaterial/getMakerName';
const getVendorName = 'badMaterial/getVendorName';
const getBillByID = 'badMaterial/getBmMasterByStatusPersonID';
const getRoleMember = 'badMaterial/getRoleMember';
const applyBMMaster = 'badMaterial/applyBMMaster';
//const applyBMMasterTest = 'badMaterial/applyBMMasterTest';

const app = getApp();
let userInfo;

// pages/badMaterial/detail/detail.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    action: '', // 操作类型
    defectImagesUrls: [], // 不良图片，用于显示
    uploadImageFiles: [], // 不良图片，用于上传
    //newBill: true, // 创建单据
    canEdit: false, // 是否可编辑
    canUploadImage: false, // 是否可上传图片
    canAssignQE: false, // 是否可指定QE
    canJudge: false, // 是否可审核
    canAssignSQE: false, // 是否可指定SQE
    //canSQEJudge: false, // 是否SQE审核
    showAssignSQE: false,
    assignQEName: '',
    assignSQEName: '',
    vendorList: [],
    makerList: [],
    qeList: [],
    sqeList: [],
    sending: false,
    formData: {
      ID: 0,
      //BILL_NO: '',
      PART_NO: '',
      MODEL: '',
      MATERIAL_TYPE: '',
      VENDOR: '',
      MAKER: '',
      DEFECT_DESCRIPTION: '',
      DEFECT_QUANTITY: 1,
      DATE_CODE: '',
      IMAGE_URL: '',
      ASSIGNED_QE: '',
      OTHERS_REMARK: '',
      RESPONSIBILITY: '',
      ASSIGNED_SQE: '',
      JUDGE_REMARK_QE: '',
      JUDGE_REMARK_SQE: '',
      JUDEE_RESULT: '',
      STATUS: '',
      CREATE_BY: '',
      CREATE_TIME: ''
    },
    requiredRules: {
      required: true,
    },
  },

  /**
   * 生命周期函数--监听页面加载
   * 传递参数：
   * acion：用于控制界面的显示，有new, draft, qe, sqe, admin, query
   */
  onLoad: async function (options) {
    wx.showLoading({
      title: '加載中',
      mask: true,
    })

    this.userInfo = app.getUserInfo();

    // 初始化操作类型 action
    if (typeof(options.action) !== "undefined") {
      this.setData({
        action: options.action
      });
    } else {
      // For Test
      // this.setData({
      //   action: 'query'
      // });
    }

    if(options.id) {
      await this.getBillByID(options.id);
    }

    switch (this.data.action) {
      case 'new':
      case 'draft':
        this.setData({
          canEdit: true,
          canUploadImage: true,
          canAssignQE: true,
        });

        if (!this.data.formData.CREATE_BY)
        {
          this.setData({
            formData: Object.assign(this.data.formData, {
              CREATE_BY: this.userInfo.EMPNO,
            })
          })
        }

        break;
      case 'qe':
        this.setData({
          canEdit: true,
          canAssignQE: true,
          canJudge: true,
        });
        break;
      case 'sqe':
        this.setData({
          canEdit: true,
          //canAssignQE: true,
          canJudge: true,
          canAssignSQE: true,
        });
        break;
      case 'query':
        this.setData({
          showAssignSQE: true
        });
        break;
      case 'admin':
        let canAssignQE = false;
        let canAssignSQE = false;
        if(this.data.formData.STATUS === "QE") {
          canAssignQE = true;
        }

        if(this.data.formData.STATUS === "SQE") {
          canAssignSQE = true;
        }

        this.setData({
          canAssignQE: canAssignQE,
          canAssignSQE: canAssignSQE,
        });
        break;
      default:
        break;
    }

    // 获取QE，SQE人员
    this.getJudgeMembers();

    wx.hideLoading();
    wx.lin.initValidateForm(this);
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

   

  //#region 初始化

  // 获取单据信息
  getBillByID: async function(mstID) {
    let res = await auth.request('GET', getBillByID, {id: mstID});
      if (res && res.data.length > 0) {
        this.setData({
          formData: res.data[0],
        })
      }

    let imagesUrls = [];
    // 图片显示处理
    if(this.data.formData.IMAGE_URL) {
      this.data.formData.IMAGE_URL.split(",").forEach(e=>{
        imagesUrls.push(e);
      })
    }  

    this.setData({
      defectImagesUrls: imagesUrls
    })

    await this.getVendorAndMakerList(this.data.formData.PART_NO);  
  },

  // 获取QE，SQE清单
  getJudgeMembers: async function () {
    let roleName = 'BM_QE';
    let res = await auth.request('GET', getRoleMember, {
      roleName
    });
    if (res && res.data.length > 0) {
      this.setData({
        qeList: res.data,
      })
    }  

    roleName = 'BM_SQE';
    res = await auth.request('GET', getRoleMember, {
      roleName
    });
    if (res && res.data.length > 0) {
      this.setData({
        sqeList: res.data,
      })
    }

    if (!this.data.canAssignQE) {
      this.getAssignQEName();
    }

    if (this.data.showAssignSQE) {
      this.getAssignSQEName();
    }
  },

  // 取得指定QE并显示
  getAssignQEName: function () {
    let qeEMPNO = this.data.formData.ASSIGNED_QE;
    let qeName = qeEMPNO;
    for (var item of this.data.qeList) {
      if (item.EMPNO === qeEMPNO) {
        qeName = item.NICK_NAME;
        break;
      }
    }

    this.setData({
      assignQEName: qeName,
    })
  },

  // 取得指定SQE并显示
  getAssignSQEName: function() {
    let sqeEMPNO = this.data.formData.ASSIGNED_SQE;
    let sqeName = sqeEMPNO;
    for (var item of this.data.sqeList) {
      if (item.EMPNO === sqeEMPNO) {
        sqeName = item.NICK_NAME;
        break;
      }
    }

    this.setData({
      assignSQEName: sqeName,
    })
  },

  //#endregion

  //#region 输入操作相关

  // 料号输入完毕
  inputPartNo: async function (e) {
    // 清空供应商，制造商清单
    this.setData({
      vendorList: [],
      makerList: [],
    });

    let partNo = e.detail.value.trim();
    this.setData({
      formData: Object.assign(this.data.formData, {
        PART_NO: partNo,
        MATERIAL_TYPE: '',
      })
    })

    if(!partNo){
      wx.showToast({
        title: '料号为空',
        icon: 'error'
      })
      return
    }

    // 料号检查
    let res = await auth.request('GET', getPartNo, {partNo});
    if(!res || res.data.length == 0) {
      wx.showToast({
        title: '料号不存在',
        icon: 'error'
      })
      return
    }

    let materialType = '';
    if (res.data[0].MATERIAL_TYPE) {
      materialType = res.data[0].MATERIAL_TYPE;
    } else {
      materialType = res.data[0].PART_DESCRIPTION;
    }

    this.setData({
      formData: Object.assign(this.data.formData, {
        MATERIAL_TYPE: materialType,
      })
    });

    this.getVendorAndMakerList(partNo);
  },

  // 获取供应商，制造商清单
  getVendorAndMakerList: async function(partNo) {
    if (partNo) {
      // 获取Vendor
      let vendor = await auth.request('GET', getVendorName, {partNo});
      if (vendor && vendor.data.length > 0) {
        this.setData({
          vendorList: vendor.data,
        })
      }

      // 获取Maker
      let maker = await auth.request('GET', getMakerName, {partNo});
      if (maker && maker.data.length > 0) {
        this.setData({
          makerList: maker.data,
        })
      }
    }
  },

  // 输入料号
  inputModel(e) {
    let model = e.detail.value.trim();

    this.setData({
      formData: Object.assign(this.data.formData, {
        MODEL: model,
      })
    })
  },

  // 输入材料类别
  inputMaterialType(e) {
    let materialType = e.detail.value.trim();

    this.setData({
      formData: Object.assign(this.data.formData, {
        MATERIAL_TYPE: materialType,
      })
    })
  },

  // 选择供应商
  selectVendor(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        VENDOR: e.detail.name,
      })
    })
  },

  // 选择制造商
  selectMaker(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        MAKER: e.detail.name,
      })
    })
  },

  // 输入不良描述
  inputDefectDesc(e) {
    let defectDesc = e.detail.value.trim();

    this.setData({
      formData: Object.assign(this.data.formData, {
        DEFECT_DESCRIPTION: defectDesc,
      })
    })
  },

  // 不良数量， 数字输入辨析
  inputDefectQTY(e) {
    let value = e.detail.value.replace(/\D/g, '');
    this.setData({
      formData: Object.assign(this.data.formData, {
        DEFECT_QUANTITY: value
      })
    })
  },

  // 输入D/C
  inputDateCode(e) {
    let dateCode = e.detail.value.trim();

    this.setData({
      formData: Object.assign(this.data.formData, {
        DATE_CODE: dateCode,
      })
    })
  },

  // 增加不良图片
  addImage(e) {
    this.setData({
      uploadImageFiles: e.detail.all
    })
  },

  // 移除不良图片
  removeImage(e) {
    this.setData({
      uploadImageFiles: e.detail.all
    })
  },

  // 上传图片
  uploadImages: async function () {
    //图片上传
    const upload = promisify(wx.uploadFile);
    const token = app.getToken();
    let imageUrl = '';
    let uploadFile = this.data.uploadImageFiles; 

    if (uploadFile.length > 0) {
      for (let i = 0; i < uploadFile.length; i++) {
        try {
          if (uploadFile[i].indexOf('Files/bad_material') > -1) {
            if (util.isNull(imageUrl)) {
              imageUrl = uploadFile[i];
            } else {
              imageUrl = imageUrl + ',' + uploadFile[i];
            }
          } else {
            const uploadRes = await upload({
              url: fileEndUrl,
              filePath: uploadFile[i],
              name: 'file',
              header: {
                'systemName': 'bad_material',
                access_token: token
              }
            });
            if (uploadRes && uploadRes.data) {
              let data = JSON.parse(uploadRes.data);
              const url = data[0].FilePath;
              if (util.isNull(imageUrl)) {
                imageUrl = url;
              } else {
                imageUrl = imageUrl + ',' + url;
              }
            }
          }
        } catch (error) {
          wx.hideLoading()
          wx.showToast({
            title: '上传图片失败，请联系MIS。',
            icon: 'none'
          })
          console.log(error);
          return 'failed'
        }
      }
    } else {
      imageUrl = this.data.formData.IMAGE_URL;
    }

    return imageUrl;
  },

  // 选择QE
  selectQE(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        ASSIGNED_QE: e.detail.id,
      })
    })
  },

  inputOthersRemark(e) {
    let remark = e.detail.value.trim();

    this.setData({
      formData: Object.assign(this.data.formData, {
        OTHERS_REMARK: remark,
      })
    })
  },

  // 不良责任归属
  selectResponsibility(e) {
    let canAssignSQE = false;
    if (e.detail.key === 'VID') {
      canAssignSQE = true;
    }
    this.setData({
      canAssignSQE: canAssignSQE,
      formData: Object.assign(this.data.formData, {
        RESPONSIBILITY: e.detail.key,
        ASSIGNED_SQE: '',
      })
    });
  },

  // 选择SQE
  selectSQE(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        ASSIGNED_SQE: e.detail.id,
      })
    })
  },

  // 输入QE判定说明
  inputJudgeRemarkQE(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        JUDGE_REMARK_QE: e.detail.value,
      })
    })
  },

  // 输入SQE判定说明
  inputJudgeRemarkSQE(e) {
    this.setData({
      formData: Object.assign(this.data.formData, {
        JUDGE_REMARK_SQE: e.detail.value,
      })
    })
  },

  //#endregion

  //#region 数据提交

  // 检查录入的数据
  checkInputs(saveData) {
    if (!saveData.PART_NO) {
      wx.showToast({
        title: '料号必填',
        icon: 'error'
      });
      return false;
    }

    if (!saveData.MODEL) {
      wx.showToast({
        title: '机种必填',
        icon: 'error'
      });
      return false;
    }

    if (!saveData.MATERIAL_TYPE) {
      wx.showToast({
        title: '材料类别必填',
        icon: 'error'
      });
      return false;
    }

    if (!saveData.VENDOR) {
      wx.showToast({
        title: '供应商必选',
        icon: 'error'
      });
      return false;
    }

    if (!saveData.MAKER) {
      wx.showToast({
        title: '制造商必选',
        icon: 'error'
      });
      return false;
    }

    if (!saveData.DEFECT_DESCRIPTION) {
      wx.showToast({
        title: '不良描述必填',
        icon: 'error'
      });
      return false;
    }

    // 数字输入检查
    if(!this.checkNumberInputs(saveData)) {
      return false;
    };

    // 不良图片
    if (util.isNull(saveData.IMAGE_URL) && this.data.uploadImageFiles.length == 0) {
      wx.showToast({
        title: '请上传不良实物图片。',
        icon: 'none'
      })
      return false;
    }

    // QE
    if (!saveData.ASSIGNED_QE) {
      wx.showToast({
        title: 'QE必选',
        icon: 'error'
      });
      return false;
    }

    // SQE
    if (saveData.canAssignSQE && !saveData.ASSIGNED_SQE) {
      wx.showToast({
        title: 'SQE必选',
        icon: 'error'
      });
      return false;
    }

    return true;
  },

  // 数字输入检查
  checkNumberInputs(saveData) {
    if (!saveData.DEFECT_QUANTITY || saveData.DEFECT_QUANTITY <= 0 || typeof(saveData.DEFECT_QUANTITY) == "undefined") {
      wx.showToast({
        title: '不良数量需大于0',
        icon: 'none'
      });

      return false;
    }

    return true;
  },

  // qeJudgecheckInputs(saveData) {
  //   // if (!saveData.RESPONSIBILITY) {
  //   //   wx.showToast({
  //   //     title: '不良责任必填',
  //   //     icon: 'error'
  //   //   });

  //   //   return false;
  //   // }
  // },
  
  // sqeJudgecheckInputs(saveData) {

  // },

  // 提交数据
  async submit(e) {
    if (this.data.sending) {
      return;
    }

    const saveData = this.data.formData;

    let type = e.currentTarget.dataset.type;
    let status = "DRAFT";
    let remark = "";
    let responsibility = saveData.RESPONSIBILITY;
    if(type === "save") {
      if(!this.checkNumberInputs(saveData)) {
        return;
      };
    }
    else {
      // check
      if (!this.checkInputs(saveData)) {
        return;
      };

      //#region PL
      
      if (type === "toQE") {
        // 送签
        status = "QE";
        remark = saveData.OTHERS_REMARK;
      }

      //#endregion

      //#region QE

      if (type === "qeAccept") {
        if(saveData.RESPONSIBILITY === 'VID') {
          // 转SQE审核
          status = "SQE";
        }
        else if (saveData.RESPONSIBILITY === 'PID') {
          // 结单
          status = "END";
        }

        remark = saveData.JUDGE_REMARK_QE;
      }

      if (type === "rejectToPL") {
        // 退回草稿
        status = "DRAFT";
        remark = saveData.JUDGE_REMARK_QE;
        responsibility = ''; // 退单清空
      }

      if (type === "qeClose") {
        // 结单
        status = "END";
        remark = saveData.JUDGE_REMARK_QE;
        responsibility = ''; // 异常结单清空
      }

      //#endregion

      //#region SQE

      if (type === "sqeAccept") {
        // 结单
        status = "END";
        remark = saveData.JUDGE_REMARK_SQE;
      }

      if (type === "rejectToQE") {
        // 退回QE
        status = "QE";
        remark = saveData.JUDGE_REMARK_SQE;
      }

      //#endregion

      //#region Admin

      //#endregion

      //#region forward 

      // QE,SQE,Admin都会有forward，只需要变更人员
      if (type === "forward") {
        //
      }

      //#endregion
    }

    wx.showLoading({
      title: '提交中',
      mask: true,
    })
    this.setData({
      sending: true
    });
    
    //#region  上传图片，目前只有PL操作时可以上传图片

    const imageUrl = await this.uploadImages();
    if (imageUrl === 'failed') {
      this.setData({
        sending: false
      });
      
      // 上传失败，中止
      return;
    }

    //#endregion

    //#region  提交数据

    let postRes = await auth.request('POST', applyBMMaster,
      util.null2str(Object.assign(saveData, {
        RESPONSIBILITY: responsibility,
        STATUS: status,
        IMAGE_URL: imageUrl,
        operator: this.userInfo.EMPNO,
        action: this.data.action.toUpperCase(),
        remark: remark,
      })));
    if (postRes && postRes.data > 0) {
      wx.hideLoading()
      // if(status === 'DRAFT') {
      //   wx.navigateBack();
      // }
      wx.reLaunch({
        //url: '/pages/badMaterial/badMaterial'
        url: '/pages/application/application'
      });

      wx.showToast({
        title: '提交成功',
        icon: 'none'
      })
    } else {
      wx.hideLoading()
      // wx.navigateBack();
      wx.showToast({
        title: '提交失败，请联系MIS',
        icon: 'none'
      })
    }

    //#endregion

    this.setData({
      sending: false
    });
  },

  //#endregion
})