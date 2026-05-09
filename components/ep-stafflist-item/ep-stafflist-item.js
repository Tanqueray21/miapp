Component({
  /**
   * 组件的属性列表
   */
  properties: {
    itemList: {
      type: Array,
      value:[]
    },
    backType:{
      type: String,
      value:''
    },
  },
  observers: {
    ['itemList'](val) {
      var bool =val.map(item=>{return false})
      this.setData({
        backShow: bool
      })
    },
  },
  /**
   * 组件的初始数据
   */
  data: {
    backShow:[],
    extraClasses: '',
  },

  /**
   * 组件的方法列表
   */
  methods: {
    toStaffDetail(e){
      console.log(e);
      const { item,index } = e.currentTarget.dataset
      var backType =this.data.backType;
        this.triggerEvent('toStaffDetail',{item,index,backType},{})
    },
    cancelSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      var backType =this.data.backType;
      var typeName = backType=='DAILY'?'daily':'staff'
      this.triggerEvent('cancelSign', { index, item,typeName,backType }, {})
    },
    toSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      var backType =this.data.backType;
      var typeName = backType=='DAILY'?'daily':'staff'
      this.triggerEvent('toSign', { index, item,typeName,backType }, {})
    },
    showSignProgress(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showSignProgress', { index, item: item }, {})
    },
    showErrMessage(e){
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showErrMessage', { index, item: item }, {})
    }
  },
  
})