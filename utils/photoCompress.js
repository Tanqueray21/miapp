function imageSizeIsLessLimitSize(imagePath,limitSize,lessCallback,moreCallback){
  //获取文件信息
 let  fileManager=wx.getFileSystemManager();
 fileManager.getFileInfo({
  //wx.FileSystemManager.getFileInfo({
    filePath:imagePath,
    success:(res)=>{
     // console.log("压缩前图片大小",res.size/1024,'kb');
      if(res.size>1024*limitSize){
         moreCallback();
      }else{
        lessCallback();
      }
    }
  })
}

//将图片画在画布上并获取画好之后的图片的路径
function getCanvasImage(canvasId,imagePath,imageW,imageH,getImgSuccess){
  //创建画布内容
  const ctx=wx.createCanvasContext(canvasId);
  //图片画上去，imageW和imageH是画上去的尺寸，图像和画布间隔都是0
  ctx.drawImage(imagePath,0,0,imageW,imageH);
  //这里一定要加定时器，给足够的时间去画（所以每次递归最少要耗时200ms，多次递归很耗时！）
  ctx.draw(false,setTimeout(function(){
    //把当前画布指定区域的内容导出生成指定大小的图片，并返回文件路径
    wx.canvasToTempFilePath({
      canvasId:canvasId,
      x:0,
      y:0,
      width:imageW,
      height:imageH,
      quality:1, //最高质量
      success:(res)=>{
      	//将取出的图片路径通过回调函数返回
        getImgSuccess(res.tempFilePath);
      }
    })
  },200));
}

//主函数，默认限制大小1024kb即1mb,drawWidth是绘画区域的大小
//初始值传入为画布自身的边长（我们这是一个正方形的画布）
function getLessLimitSizeImage(canvasId,imagePath,limitSize=1024,drawWidth,callback){
  //判断图片尺寸是否满足要求
  imageSizeIsLessLimitSize(imagePath,limitSize,
    (lessRes)=>{
      //满足要求走callback，将压缩后的文件路径返回
      callback(imagePath);
    },
    (moreRes)=>{
      //不满足要求需要压缩的时候
      wx.getImageInfo({
        src:imagePath,
        success:(imageInfo)=>{
          let maxSide=Math.max(imageInfo.width,imageInfo.height);
          let windowW=drawWidth;
          let scale=1;
          if(maxSide>windowW){
            scale=windowW/maxSide;
          }
          //trunc是去掉小数
          let imageW=Math.trunc(imageInfo.width*scale);
          let imageH=Math.trunc(imageInfo.height*scale);
          // 調整畫布尺寸為imageW  imageH
           
          //console.log('调用压缩',imageW,imageH);
          //图片在规定绘画区域上画并获取新的图片的path
          getCanvasImage(canvasId,imagePath,imageW,imageH,
            (pressImgPath)=>{
              getLessLimitSizeImage(canvasId,pressImgPath,limitSize,drawWidth*0.95,callback);
            }
          )
        }
      })
    }
  )
}


function  getLessLimitSizeImage2(page,canvasId,imagePath,drawWidth,limitSize,callback){
  imageSizeIsLessLimitSize(imagePath,limitSize,
    (lessRes)=>{callback(imagePath);},
    (moreRes)=>{
      wx.getImageInfo({
        src:imagePath,
        success:(imageInfo)=>{
          let maxSide=Math.max(imageInfo.width,imageInfo.height);
          let windowW=drawWidth;
          let scale=1;
          if(maxSide>windowW){
            scale=windowW/maxSide;
          }
          //trunc是去掉小数
          let imageW=Math.trunc(imageInfo.width*scale);
          let imageH=Math.trunc(imageInfo.height*scale);
          // 創建畫布  設置畫布大小
          page.setData({compressImageSize:{"width":imageW,"height":imageH}});
          //console.log('调用压缩',imageW,imageH);
          //图片在规定绘画区域上画并获取新的图片的path
          getCanvasImage(canvasId,imagePath,imageW,imageH,
            (pressImgPath)=>{
              getLessLimitSizeImage(canvasId,pressImgPath,limitSize,drawWidth*0.95,callback);
            }
          )
        }
      })
    });
}

export default getLessLimitSizeImage2;