// components/select-and-input/select-and-input.js
const { default: boolean } = require("../../miniprogram_npm/lin-ui/common/async-validator/validator/boolean");
const util = require("../../utils/util");

Component({
  properties: {
    options: {
      type: Array,
      value: []
    },
    defaultOption: {
      type: Object,
      value: {
        id:' ',
        name:' '
      }
    },
    key: {
      type: String,
      value: 'id'
    },
    text: {
      type: String,
      value: 'name'
    },
  },
  data: {
    result: [],
    isShow: false,
    current: {}
  },
  methods: {
    optionTap(e) {   
      let dataset = e.target.dataset;   
      this.setData({
        current:dataset,
        isShow: false
      });
      console.log(e);

      // 调用父组件方法，并传参
      this.triggerEvent("change", { ...dataset })
    },
    openClose() {
      this.setData({
        isShow: !this.data.isShow
      })
    },

    // 此方法供父组件调用
    close() {
      this.setData({
        isShow: false
      })
    },
    clean() {
      this.setData({
        current: {}
      })
    },
    set(e) {
      this.setData({
        current: e
      })
    },
    changeInput(e){
      let current=this.data.current;
      console.log(current);
      current.id=e.detail.value;
      current.name=e.detail.value;
      this.setData({
      current: current,
      isShow: false});
      console.log(this.data);

      this.triggerEvent("change", { ...current });
    }
    
  },
  lifetimes: {
    attached() {  
      let dataList = [];
    
      if (this.data.key !== 'id' || this.data.text !== 'name') {       
        for (let item of this.data.options) {
          let { [this.data.key]: id, [this.data.text]: name } = item
          dataList.push({ id, name })
        }
      }else{
        dataList = this.data.options;
      }
      this.setData({
        result:dataList
      })
      if (!util.isNull(this.data.defaultOption.id)){
        let currentData = this.data.result.filter(m => m.id === this.data.defaultOption.id); 
        this.setData({
          current: Object.assign({}, currentData[0])
        })
      }
    }
  }
})