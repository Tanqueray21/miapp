import moment, {
  months
} from 'moment';

const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return [year, month, day].map(formatNumber).join('/') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}
const  format=(ts, option)=> {
  var date = new Date(ts)
  var year = date.getFullYear()
  var month = date.getMonth() + 1
  var day = date.getDate()
  var week = date.getDay()
  var hour = date.getHours()
  var minute = date.getMinutes()
  var second = date.getSeconds()
  
  //获取 年月日
  if (option == 'YY-MM-DD') return [year, month, day].map(formatNumber).join('-')

  //获取 年月
  if (option == 'YY-MM') return [year, month].map(formatNumber).join('-')

  //获取 年
  if (option == 'YY') return [year].map(formatNumber).toString()

  //获取 月
  if (option == 'MM') return  [mont].map(formatNumber).toString()

  //获取 日
  if (option == 'DD') return [day].map(formatNumber).toString()

  //获取 年月日 周一 至 周日
  if (option == 'YY-MM-DD Week')  return [year, month, day].map(formatNumber).join('-') + ' ' + getWeek(week)

  //获取 月日 周一 至 周日
  if (option == 'MM-DD Week')  return [month, day].map(formatNumber).join('-') + ' ' + getWeek(week)

  //获取 周一 至 周日
  if (option == 'Week')  return getWeek(week)

  //获取 时分秒
  if (option == 'hh-mm-ss') return [hour, minute, second].map(formatNumber).join(':')

  //获取 时分
  if (option == 'hh-mm') return [hour, minute].map(formatNumber).join(':')

  //获取 分秒
  if (option == 'mm-dd') return [minute, second].map(formatNumber).join(':')

  //获取 时
  if (option == 'hh')  return [hour].map(formatNumber).toString()

  //获取 分
  if (option == 'mm')  return [minute].map(formatNumber).toString()

  //获取 秒
  if (option == 'ss') return [second].map(formatNumber).toString()

  //默认 时分秒 年月日
  return [year, month, day].map(formatNumber).join('-') + ' ' + [hour, minute, second].map(formatNumber).join(':')
}
class Timer{
    constructor(page, second) {
      this.page = page;
      this.page.setData({ time: second});
      this.initSeconds = second;
    }
    start() {
        console.log("进入倒计时");
        var that = this;
        var seconds = that.initSeconds;
        that.page.setData({ time: seconds});
        let promise = new Promise((resolve, reject) => {
            let setTimer = setInterval(() => {
            seconds -= 1;
            that.page.setData({time: seconds})
            if (seconds <= 0) {
            that.page.setData({time: '0'})
            resolve(setTimer)
            }}, 1000)
        })
        promise.then((setTimer) => {
        console.log("清除计时器");
        clearInterval(setTimer)
        })
    }
  }

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : '0' + n
}

function isNull(arg1) {
  return !arg1 && arg1 !== 0 && typeof arg1 !== 'boolean' ? true : false;
}

function null2str(data) {
  if (typeof data != 'object' || data === null || data === 'null') {
    data = '';
    return data;
  } else {
    for (let x in data) {
      if (data[x] === null || data[x] === 'null') { // 如果是null 把直接内容转为 ''
        data[x] = '';
      } else {
        if (Array.isArray(data[x])) { // 是数组遍历数组 递归继续处理
          data[x] = data[x].map(z => {
            console.log(z)
            return null2str(z);
          });
        }
        if (typeof (data[x]) === 'object') { // 是json 递归继续处理
          data[x] = null2str(data[x])
        }
      }
    }
    return data;
  }
}
function throttle(fn, gapTime) {
  if (gapTime == null || gapTime == undefined) {
      gapTime = 1500
  }
  let _lastTime = null
  // 返回新的函数
  return function () {
      let _nowTime = + new Date()
      if (_nowTime - _lastTime > gapTime || !_lastTime) {
          fn.apply(this, arguments)   //将this和参数传给原函数
          _lastTime = _nowTime
      }
  }
}

function  isPicture(filename){
	   //判断是否是图片 - strFilter必须是小写列举
	   var strFilter=".jpeg|.gif|.jpg|.png|.bmp|.pic|.svg|"
	   if(filename.indexOf(".")>-1)
	   {
		   var p = filename.lastIndexOf(".");
		   var strPostfix=filename.substring(p,this.length) + '|';
		   strPostfix = strPostfix.toLowerCase();
		   if(strFilter.indexOf(strPostfix)>-1)
		   {
			   return true;
		   }
	   }
	   return false;
   }


module.exports = {
  isNull,
  null2str,
  format,
  Timer,
  throttle,
  isPicture,
  replaceQuery: function (url, query, opts) {
    for (let prop in query) {
      if (opts && typeof opts.propMap === 'function') {
        prop = opts.propMap.call(null, prop);
      }
      url = url.replace(`{${prop}}`, query[prop]);
    }
    url = url.replace(/\{\w+\}/g, opts && opts.nullVal ? opts.nullVal : '');
    return url;
  },
  isArray: function(ar) {
    return Object.prototype.toString.call(ar) === '[object Array]';
  },
  sortUtils: {
    byCharCode: (a, b, isAscend = true) => {
      a = a + '';
      b = b + '';
      const res = a > b ? 1 : a === b ? 0 : -1;
      return isAscend ? res : -res;
    },
    byDate: (a, b, isAscend = true, format) => {
      const toDateA = moment(a, format);
      const toDateB = moment(b, format);
      const isValida = toDateA.isValid(),
        isValidb = toDateB.isValid();
      let res;
      
      if (!isValida && !isValidb) {
        return sortUtils.byCharCode(a, b, isAscend);
      } else if (isValida && !isValidb) {
        res = 1;
      } else if (!isValida && isValidb) {
        res = -1;
      } else {
        res = toDateA.toDate().getTime() - toDateB.toDate().getTime();
      }
      return isAscend ? res : -res;
    },
    byTime: (
      a,
      b,
      isAscend = true,
      format = 'HH:mm:ss',
    ) => {
      const toDateA = moment('2018-01-01T ' + a, 'YYYY-MM-DDT ' + format);
      const toDateB = moment('2018-01-01T ' + b, 'YYYY-MM-DDT ' + format);
      const isValida = toDateA.isValid(),
        isValidb = toDateB.isValid();
      let res;
      if (!isValida && !isValidb) {
        return sortUtils.byCharCode(a, b, isAscend);
      } else if (isValida && !isValidb) {
        res = 1;
      } else if (!isValida && isValidb) {
        res = -1;
      } else {
        res = toDateA.toDate().getTime() - toDateB.toDate().getTime();
      }
      return isAscend ? res : -res;
    },
    byNumber: (a, b, isAscend = true) => {
      const isValida = isNumber(a),
        isValidb = isNumber(b);
      let res;
      if (!isValida && !isValidb) {
        return sortUtils.byCharCode(a, b, isAscend);
      } else if (isValida && !isValidb) {
        res = 1;
      } else if (!isValida && isValidb) {
        res = -1;
      } else {
        res = Number(a) - Number(b);
      }
      return isAscend ? res : -res;
    },
  },
}

// module.exports = {
//   formatTime: formatTime
// }
