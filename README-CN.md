<!-- TOC -->

- [顺达微服务](#顺达微服务)
    - [语言](#语言)
    - [开始](#开始)
        - [安装开发工具](#安装开发工具)
        - [代码下载](#代码下载)
        - [申请账号](#申请账号)
        - [配置环境](#配置环境)
    - [需求文档](#需求文档)
    - [开发流程](#开发流程)
        - [数据库开发](#数据库开发)
        - [后端代码开发](#后端代码开发)
            - [确定开发环境](#确定开发环境)
            - [熟悉目录结构](#熟悉目录结构)
            - [编写代码](#编写代码)
        - [前端代码开发](#前端代码开发)
            - [确定开发环境](#确定开发环境-1)
            - [熟悉目录结构](#熟悉目录结构-1)
            - [编写代码](#编写代码-1)
        - [调试](#调试)
    - [测试流程](#测试流程)

<!-- /TOC -->
## 顺达微服务
>顺达微服务是一款给内部员工使用，提供提交表单审核流程功能的小程序服务。主要包括功能：报修管理、服务评价、宿舍管理、治具下单、公共课程、资产管理、坏料审核、防疫中心等。
### 语言
- 前端：微信小程序（小程序原生+js+css）
- 后端：PLSQL+Oracle+NODE.JS
  参考：
  - 微信小程序 <https://developers.weixin.qq.com/miniprogram/dev/framework/>
  - node.js <http://nodejs.cn/learn>
  - PLSQL <https://m.w3cschool.cn/plsql> 
  

### 开始
#### 安装开发工具
- 微信小程序开发工具：<https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html>
- VS Code:<https://code.visualstudio.com/>
- node：<http://nodejs.cn/>
- PLSQL dev：`\\10.86.0.134\MIS_Common\DevTools`

#### 代码下载

共享盘 下载：
- 后端 `\\10.86.0.134\MIS_Common\general.zhang\微信小程序\mitacProxy`
- 前端 `\\10.86.0.134\MIS_Common\general.zhang\微信小程序\miapp-wx`
- 需求文档：`\\10.86.0.134\MIS_Common\general.zhang\微信小程序\需求文档`
  


#### 申请账号
1. 登录账号：公司的测试AD账号
   
    |  账号   | 密码  |
    |  ----  | ----  |
    | sriver.he  | pass147 |
    | violet.ying  | pass147 |

2. 数据库登录账号：
    MIOATEST_10.86.3.41
    |  账号   | 密码  |
    |  ----  | ----  |
    | ****  | **** |

    配置PLSQL tnsnames.ora
    路径：<font color=blue>*D:\app\client\general.zhang\product\12.1.0\client_1\Network\Admin|tnsnames.ora*</font>
    ```
    MIOATEST_10.86.3.41=
      (DESCRIPTION=
        (ADDRESS=
          (PROTOCOL=TCP)
          (HOST=10.86.3.41)
          (PORT=1531)
        )
        (CONNECT_DATA=
          (SERVER=dedicated)
          (SID=mioa)
        )
      )
    ```

#### 配置环境

1. 下载后端代码 **mitacProxy**
   - 安装 nvm （node 的版本管理器），yarn
   - 下载node的版本 10.13.0
   - nvm use 10.13.0
   - npm install 或者 yarn install （建议用yarn）
   - npm run dev


2. 下载前端代码 **miapp-wx**
    - 用微信小程序打开 miapp-wx
    - 右上角>详情>本地设置>不校验合法域名、web-view (业务域名) 、TLS版本以及HTTPS证书
  
3. PLSQL dev 登录  MIOATEST_10.86.3.41  


成功运行：
1. 在微信小程序中成功登录
![alt 代码成功运行](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/AHAoy0DNEHRN03733229e6b4e199e8d2e75fdb5b69a4-20220718032940096.png "代码成功运行")
2. 数据库正常查询表格  
![alt 代码成功运行](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/9GLTXKNrFCKB74747343cd820578dba419088c07b297-20220718033740283.png "代码成功运行")   


>下面以**疫苗接种**为例，走一遍开发的流程

### 需求文档
需求文档：`\\10.86.0.134\MIS_Common\general.zhang\微信小程序\需求文档`

![alt 需求文档](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/cTK1rNdA3OVT236f08de544b9bf1279d0f8e77ec2ac5-20220718035330461.png "需求文档")   

### 开发流程
#### 数据库开发
1. **创建表**，根据需求的文档，先确定表的字段，和表之间的关系
参考表：moa_ep_vaccination和 moa_ep_vaccination_param
![alt 数据库设计](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/oNt6s2oZDKZV6ba17bdb9f2dff869c2424f8582d2ac2-20220718035439759.png "数据库设计")  
2. **按需创建函数、触发器、存储过程的等**根据开发需要，判断是都需要编写function ，trigger 等辅助开发
在需求中我们需要在插入的时候同步计算出 **是否需要打下一针** 、**下一针最早接种接种时间** 和 **下一针最晚接种接种时间**
实现方案：
    1. 新建基础参数表MOA_EP_VACCINATION_PARAM
    2. 编写trigger
   ```sql
    CREATE OR REPLACE TRIGGER INSERT_VACC_FORM
    BEFORE INSERT OR UPDATE ON MOA_EP_VACCINATION
    FOR EACH ROW
    DECLARE
    -- LOCAL VARIABLES HERE
    PLUSEARLIEST NUMBER;
    PLUSLATEST   NUMBER;
    BEGIN
    SELECT PLUSEARLIEST, PLUSLATEST, NEXT_INJECTION_FLAG
        INTO PLUSEARLIEST, PLUSLATEST, :NEW.NEXT_INJECTION_FLAG
        FROM MOA_EP_VACCINATION_PARAM
    WHERE INJECTION_TYPE = :NEW.INJECTION_TYPE
        AND INJECTION_TIME_NUM = :NEW.INJECTION_TIME_NUM;
    IF PLUSEARLIEST IS NOT NULL THEN
        SELECT TO_DATE(TO_CHAR(:NEW.INJECTION_DATE + PLUSEARLIEST, 'yyyy-mm-dd'),
                    'yyyy-mm-dd')
        INTO :NEW.EXPIRING_DATE
        FROM DUAL;
    END IF;
    IF PLUSLATEST IS NOT NULL THEN
        SELECT TO_DATE(TO_CHAR(:NEW.INJECTION_DATE + PLUSLATEST, 'yyyy-mm-dd'),
                    'yyyy-mm-dd')
        INTO :NEW.LATEST_EXPIRING_DATE
        FROM DUAL;
    END IF;
    exception
    WHEN NO_DATA_FOUND THEN
        RAISE_APPLICATION_ERROR(-20000,
                                :NEW.INJECTION_TYPE || :NEW.INJECTION_TIME_NUM ||
                                '疫苗数据为空');
    END INSERT_VACC_FORM;
   ```
3. **创建序列**，默认新增数据时id自动增加
![alt 创建序列](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/AQ8ZSPiqCQHIf7373e3461b7afeaf5b62d2607e5f5ed-20220718051306262.png "创建序列")

4. **汇总** 查看综合防疫相关的数据库表
```sql
SELECT * FROM  all_objects WHERE OBJECT_NAME LIKE 'MOA_EP%' AND OBJECT_TYPE='TABLE'
```

   
#### 后端代码开发

>mitacProxy项目是用node.js 编写后台的接口和代理服务器
##### 确定开发环境  
打开 `mitacProxy>config>base.js `
当npm run dev 时我们默认是开发环境，服务端口是8082，数据库连接的是10.86.3.41:1531/mioa，确认连接是测试库环境无误可以开始开发
##### 熟悉目录结构
|  文件   | 作用  | 
|---------|---------|
|  package.json |查看项目依赖、如何运行项目|
| mitacProxy/config/base.js | 正式库和测试库对应的配置信息|
| mitacProxy/tables| 数据库表 |
| mitacProxy/route | 接口路由 |

##### 编写代码
1. 声明表结构
   - mitacProxy > tables > 新建js文件
   1.1 定义表结构
   1.2 输出增删改查的方法
   ```javascript
    const db = require("../../lib/oracleDB"),
        tableUtil = require('../share/util'),
        toStoreDate = tableUtil.toStoreDate,
        toStoreString = tableUtil.toStoreString,
        {
            tableColomnType,
            TableFactory
        } = require('../share/tableFactory');

    const tableName = 'moa_ep_vaccination',
        table = new TableFactory(tableName, {
            ID: tableColomnType.number,
            EMPNO: tableColomnType.string,
            INJECTION_TIME_NUM: tableColomnType.string,
            INJECTION_DATE: tableColomnType.date,
            FACTORY_NAME: tableColomnType.string,
            INJECTION_TYPE: tableColomnType.string,
            EXPIRING_DATE: tableColomnType.date,
            NEXT_INJECTION_FLAG: tableColomnType.string,
            LATEST_EXPIRING_DATE: tableColomnType.date,
            ENABLED: tableColomnType.string,
            PIC: tableColomnType.string,
            STATUS: tableColomnType.string,
            APPROVED_EMPNO: tableColomnType.string,
            CREATION_DATE: tableColomnType.date,
            CREATED_BY: tableColomnType.number,
            LAST_UPDATED_BY: tableColomnType.number,
            LAST_UPDATED_DATE: tableColomnType.date,
        }, {
            LastUpdateDate: 'LAST_UPDATED_DATE',
            hasDeleteFlag: false,
        }),
        update = table.update;

    module.exports = {
        search: ({
            empno
        }) => {
            return table.search(`SELECT * FROM ${tableName} a WHERE EMPNO = '${empno}' order by ID`);

        },
        del: table.initDelete(),
        update
    }
   ```
   
2. 编写接口
   - mitacProxy > route > 新建文件夹 >新建index.js文件 > 编写增删改查接口
        1. 设置接口前缀
        ```javaScript
        var router = new EasyRouter({
            prefix: "/epidemic"
        });
        ```
        2. 声明定义接口
        ```javaScript
        router.setAgs(getQuery, (ctx) => ctx)
        router.get("/getPreventionList", async (query,ctx)=> {
            
            var items = await moaVacc.search(query);
            if(items.length !=0){
                ctx.body ={
                    message:'success',
                    code:200,
                    result:items
                }
            }else{
                ctx.body ={
                    message:'找不到数据',
                    code:400,
                }
            }
        })
        ```
   - mitacProxy > route > 编辑index.js > addRoute(ep_route)
3. 用Postman测试
![alt 接口自测](https://webupload.mic.com.cn:8888/Files/SERVICE/202207/Iljqn277fxDC47d3ca20dadfc08a7f4f2b9872ffd22b-20220720092222744.png "接口自测")

#### 前端代码开发
##### 确定开发环境  
打开 `miapp-wx>core>auth.js `
```javascript
//const formatUrl = 'https://miwebapi.mic.com.cn/';//正式库
const formatUrl = 'http://localhost:8082/';//测试库
```
##### 熟悉目录结构
|  文件   | 作用  | 
|---------|---------|
|  app.json |小程序的配置，新建页面|
| miapp-wx/core/auth.js| 正式库和测试库对应的接口配置信息|
| miapp-wx/pages| 页面 |
| miapp-wx/components | 公用组件 |
| miapp-wx/miniprogram_npm | weUI微信自带的UI框架 |
##### 编写代码

1. 在app.json的文件的pages数组**新增页面**,保存后开发工具会帮你新增页面文件（html，css js json）
```javascript
"pages/epidemic/vaccination/vaccination",
"pages/epidemic/vaccination/vaccdetail/vaccdetail"
```
2. 根据UI设计图搭建页面样式然后编写业务逻辑（html+css+js）
- 这里使用微信自带的weui框架进行快速开发
- 参考：https://wechat-miniprogram.github.io/weui/docs/icon.html
  2.1. **例子1** icon组件引用
  - vaccination.json 
    ```javascript
    {
        "navigationBarTitleText": "疫苗接种",
        "usingComponents": {
            "mp-icon": "weui-miniprogram/icon/icon"
        }
    }
    ```
  - vaccination.wxml
    ```html
    <mp-icon icon="arrow" color="#717D9B" size="{{10}}"></mp-icon>
    ```
  2.2. **例子2** form表单
  表单提交功能是最基础和常用的功能，一般都是使用框架开快速开发，主要的关注的地方是rules规则的设定，给用户的输入提示。
   - vaccdetail.json 
        ```javascript
        {
            "navigationBarTitleText": "疫苗接种",
            "usingComponents": {
                "mp-form-page": "weui-miniprogram/form-page/form-page",
                "mp-form": "weui-miniprogram/form/form",
                "mp-cells": "weui-miniprogram/cells/cells",
                "mp-cell": "weui-miniprogram/cell/cell",
                "mp-checkbox-group": "weui-miniprogram/checkbox-group/checkbox-group",
                "mp-checkbox": "weui-miniprogram/checkbox/checkbox",
                "mp-uploader": "weui-miniprogram/uploader/uploader",
                "mp-toptips":"weui-miniprogram/toptips/toptips"
            }
        }
        ```
  - vaccidetail.wxml
    ```html
    <mp-toptips msg="{{error}}" type="error" show="{{error}}"></mp-toptips>
    <mp-form id="form" rules="{{rules}}" models="{{formData}}" >
    <mp-cells title="" >
            <mp-cell show-error prop="injectNumIndex" ext-class="weui-cell_select weui-cell_select-after font-size28 star">
                <view slot="title" class="weui-label">针次</view>
                <picker bindchange="bindInjectNumChange" value="{{injectNumIndex}}" range="{{injectNum}}">
                    <view class="weui-select">{{injectNum[injectNumIndex]}}</view>
                </picker>
            </mp-cell>
            <mp-cell show-error prop="injectDate" title="接种日期" ext-class="font-size28 star">
                <picker data-field="injectDate" mode="date" value="{{injectDate}}" start="2020-01-01" end="2025-12-31" bindchange="bindDateChange">
                    <view class="weui-input">{{injectDate}}</view>
                </picker>
            </mp-cell>
            <mp-cell show-error prop="factoryName" title="厂家名字" ext-class="font-size28 star">
                <input bindinput="formInputChange" data-field="factoryName" value="{{factoryName}}" class="weui-input" placeholder="请输入接种疫苗厂家名字" />
            </mp-cell>
            <mp-cell show-error prop="injectTypeIndex" ext-class="weui-cell_select weui-cell_select-after font-size28 star">
                <view slot="title" class="weui-label">疫苗种类</view>
                <picker bindchange="bindInjectTypeChange" value="{{injectTypeIndex}}" range="{{injectType}}">
                    <view class="weui-select">{{injectType[injectTypeIndex]}}</view>
                </picker>
            </mp-cell>
            <mp-cell show-error prop="files" ext-class="font-size28">
                <mp-uploader upload="{{uplaodFile}}"   files="{{files}}"  max-count="{{maximgs}}" title="图片上传" 
                showDelete binddelete="delImg" bindfail="uploadError" bindsuccess="uploadSuccess" ></mp-uploader>
            </mp-cell>
        </mp-cells>
        <button class="submit" type="primary" bindtap="submitForm">提交</button>
    </mp-form>
    ```
  - vaccidetail.js
    -  页面表单校验规则设定
      ```javaScript
      rules: [
            {
                name: 'injectNumIndex',
                rules: { required: true, message: '疫苗针次是必选项' }
            },
            {
                name: 'injectDate',
                rules: { required: true, message: '接种日期是必选项' }
            },
            {
                name: 'factoryName',
                rules: { required: true, message: '请输入疫苗接种厂家名字' }
            },
            {
                name: 'injectTypeIndex',
                rules: { required: true, message: '疫苗种类是必选项' }
            }
        ]
      ```
    -  提交校验
    ```javaScript
    submitForm() {
            this.selectComponent('#form').validate((valid, errors) => {
                // console.log('valid', valid, errors)
                if (!valid) {
                    const firstError = Object.keys(errors)
                    if (firstError.length) {
                        this.setData({
                            error: errors[firstError[0]].message
                        })
                    }
                } else {
                    this.uploadForm();
                    
                }
            })
        },
    ```
    - 接口联调
        - 使用auth.request写好的公用请求接口的方法调用，详细请看源码，
        - 用async await 处理接口异步问题
        - 对异常情况进行处理
    ```javaScript
      let data= {
        ID:this.data.ID,
        EMPNO:userInfo.EMPNO,
        INJECTION_TIME_NUM:this.data.injectNum[formData.injectNumIndex],
        INJECTION_DATE:formData.injectDate,
        FACTORY_NAME:formData.factoryName,
        INJECTION_TYPE:this.data.injectType[formData.injectTypeIndex],
        PIC:imageUrl,
        ENABLED:'',
      };
      let postRes = await auth.request('POST', postService,  data);
      wx.hideLoading()
      let message='';
      if(postRes&&postRes.statusCode==200){
        message='填写成功';
      }else if(postRes.statusCode==400 &&postRes.data.indexOf('unique constraint ')!=-1){
        message='您已填写过该针次信息'
      }else{
        message='录入失败，请检查填写的数据'
      }
    ```

#### 调试

请熟练使用<font color=blue>console.log()</font> 和<font color=blue>debugger;</font>

### 测试流程
1. 编写测试用例


|  编号   | 测试项  | 用例名称   | 前置条件  | 操作步骤     | 预期结果   | 优先级  |
|  ----  | ----  |----  | ----  |----  | ----  |----  | ----  |
| 1  | 疫苗接种 | 查看疫苗接种列表  | 登录成功 | 登录>防疫中心>疫苗接种 | 数据正常 | 1  |
| 2  | 疫苗接种 | 新增疫苗接种  | 登录成功 | 登录>防疫中心>疫苗接种>新增按钮>编写数据 | 1.数据校验正常  2.数据插入正常 3.疫苗的下次接种的时间计算无误 | 1  |

2. 编写测试报告(上线需要)
   参考：`\\10.86.0.134\MIS_Common\testreport\mioa`


