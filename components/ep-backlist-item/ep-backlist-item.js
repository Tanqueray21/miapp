
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    itemList: {
      type: Array,
      value:[]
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
    toBackDetail(e){
      console.log(e);
      const { item,index } = e.currentTarget.dataset
      if( item.BACK_STATUS!='WAITING' && item.BACK_STATUS!='APPROVED'){
        this.triggerEvent('toBackDetail',{item,index},{})
      }else{
        wx.showToast({
          title: '当前单据不能编辑',
          icon:'none'
        })
      }
    },
    expandBack(e){
      console.log(e);
      const { index } = e.currentTarget.dataset
      var bool =this.data.backShow;
      bool[index]=!bool[index]
      console.log(bool,index)
      this.setData({
        backShow:bool
      })
    },
    cancelSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      this.triggerEvent('cancelSign', { index, item: this.data.itemList[index],typeName:'back' }, {})
    },
    toSign(e){
      console.log(e);
      const { index ,item} = e.currentTarget.dataset 
      this.triggerEvent('toSign', { index, item: this.data.itemList[index],typeName:'back' }, {})
    },
    showSignProgress(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showSignProgress', { index, item: item,typeName:'back' }, {})
    },
    showErrMessage(e){
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showErrMessage', { index, item: item,typeName:'back' }, {})
    }
  },
  
})