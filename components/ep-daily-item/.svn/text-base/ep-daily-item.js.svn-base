
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    itemList: {
      type: Array,
      value:[]
    },
    typeName:{
      type:String,
      value:'daily'
    }
  },
  observers: {

  },
  /**
   * 组件的初始数据
   */
  data: {
    stepsList:{
      'i-st-bw': ['突发风险','防疫申请','返岗申请'],
    },
    stepIndex:2,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    todailyDetail(e){
      console.log(e);
      debugger
      const { index,item } = e.currentTarget.dataset
      this.triggerEvent('todailyDetail', { index, item }, {})
    },
    cancelSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      
      if(item.step==2){
        this.triggerEvent('cancelSign', { index, item,typeName:'dailybw' }, {})
      }else{
        wx.showToast({
          title: '请先完成前面的流程',
          icon:'none'
        })
      }
    },
    toSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      if(item.step==2){
        this.triggerEvent('toSign', { index, item ,typeName:'dailybw' }, {})
      }else{
        wx.showToast({
          title: '请先完成前面的流程',
          icon:'none'
        })
      }
    },
    toBackWorkDetail(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      if(item.step==2){
        this.triggerEvent('toBackWorkDetail', { index, item }, {})
      }else{
        wx.showToast({
          title: '请先完成前面的流程',
          icon:'none'
        })
      }
    },
  },
  
})