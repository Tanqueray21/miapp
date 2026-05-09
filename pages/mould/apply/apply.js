const auth = require('../../../core/auth');

Page({

  /**
   * 页面的初始数据
   */
  data: {
    productData : [],
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: async function (options) {
    await auth.request('GET', 'mould/getProductList').then( res => {
      let map = {},
      dest = [];
      res.data.forEach( e => {
         let newdata = {
          NAME: e.NAME,
          LOOKUP_CODE: e.LOOKUP_CODE,
          DESCRIPTION: e.DESCRIPTION,
        };
        if (!map[e.NAME]) {
          dest.push({
            NAME: e.NAME,
            DATA: [newdata]
          });
          map[e.NAME] = e;
        } else {
          for (let j = 0; j < dest.length; j++) {
            let dj = dest[j];
            if (dj.NAME === e.NAME) {
              dj.DATA.push(newdata);
              break;
            }
          }
        }
      });
      this.setData({
        productData: dest
      })
    });
  },

   /**
   * 下一步，
   */
  toNext(e) {
    // var dataitem = JSON.stringify(e.currentTarget.dataset.item)
    let type = e.currentTarget.dataset.item.NAME;
    let detailtype = e.currentTarget.dataset.item.LOOKUP_CODE;
    let dataitem = '';
    if(type === 'ICT產品圖冊'){
      dataitem = 'ICT';
    }else if (type === 'BFT產品圖冊'){
      dataitem = 'BFT';
    }else {
      dataitem = '載具';
    }
    wx.navigateTo({
      url: '/pages/mould/detail/detail?type=' + dataitem + '&detail='+ detailtype + '&page=apply'
    })
  }
})