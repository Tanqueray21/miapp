Component({
  /**
   * 组件的属性列表
   */
  properties: {
    itemList: {
      type: Array,
      value:[]
    }
  },
  observers: {

  },
  /**
   * 组件的初始数据
   */
  data: {
    stepsList:{
      'o-st':['出行申请','防疫申请'],
      'o-bw':['出行申请','返岗申请'],
      'o-bw-st':['出行申请','返岗申请','防疫申请'],
      'o-b-bw': ['出行申请','返顺申请','返岗申请'],
      'o-b-bw-st':['出行申请','返顺申请','返岗申请','防疫申请'],
      'o-b-st-bw':['出行申请','返顺申请','防疫申请','返岗申请'],
      'o-b-st':['出行申请','返顺申请','防疫申请']
    },
    stepIndex:2,
  },

  /**
   * 组件的方法列表
   */
  methods: {
    toDetail(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      this.triggerEvent('toDetail', { index, item: item}, {})
    },
    cancelSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      this.triggerEvent('cancelSign', { index, item: item,typeName:'out' }, {})
    },
    toSign(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset
      this.triggerEvent('toSign', { index, item: item,typeName:'out' }, {})
    },
    showSignProgress(e){
      console.log(e);
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showSignProgress', { index, item: item,typeName:'out' }, {})
    },
    showErrMessage(e){
      const { index,item } = e.currentTarget.dataset;
      this.triggerEvent('showErrMessage', { index, item: item,typeName:'out' }, {})
    }
  },
  
})