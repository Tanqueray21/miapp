import moment from 'moment';
const auth = require('../../core/auth');
const cancelApply = 'course/cancelApply';
const apply =  'course/apply';

// components/course-apply/course-apply.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    courseData: {
      type: Object
    },
    displayType:String
  },

  /**
   * 组件的初始数据
   */
  data: {
     isOvertime : false
  },
  observers:{
    ['courseData.IDATE'](val) {
      let _date = moment(val).add(1, 'days')
      let now = moment();
      let res=false;
      if (now > _date) {
        res = true
      } else {
        res = false;
      }
      this.setData({
        isOvertime: res
      })
    },
  },
  /**
   * 组件的方法列表
   */
  methods: {
    overtime(date ) {
      
      let _date = moment(date).add(1, 'days')
      let now = moment();
      // return false;
      if (now > _date) {
        return true
      } else {
        return false;
      }
    },
  async apply(event){
    let type = event.currentTarget.dataset.type; 
    let course_id = event.currentTarget.dataset.id;  
    wx.showLoading({
      title: '提交中',
      mask: true,
    })

    let res = await auth.request('GET', apply, {type:type,course_id:course_id});

    if (res.data.message === 'OK') {
      wx.showToast({
        title: '報名成功',
        icon: 'none'
      })
      this.triggerEvent("update")
      wx.hideLoading()
    } else {
      wx.hideLoading()
      wx.showToast({
        title: 'res.data.message',
        icon: 'none'
      })
    }
  },
  async cancelApply(event){
     let course_id = event.currentTarget.dataset.id;
     wx.showLoading({
      title: '提交中',
      mask: true,
    })

     let res = await auth.request('GET', cancelApply, {course_id:course_id});
     if (res.data.message === 'OK') {
      wx.showToast({
        title: '取消成功',
        icon: 'none'
      })
      this.triggerEvent("update")
      wx.hideLoading()
    } else {
      wx.hideLoading()
      wx.showToast({
        title: 'res.data.message',
        icon: 'none'
      })
    }
    },
    goToCommentPage(event){
      let course_id = event.currentTarget.dataset.id;
      wx.navigateTo({
        url: `/pages/course/comment/comment?course_id=${course_id}`,
      })
    }
  }
})
