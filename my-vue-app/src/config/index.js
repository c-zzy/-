// 存放一些配置
// 线上的mock

const EnvConfig = {
  development: {     // 开发环境（development）
    baseApi: '/api',    //这里是假地址，真实还需看真实地址
    mockApi: 'https://apifoxmock.com/m1/4068509-0-default/api',
  },
  text: {       // 测试环境 （text）  
    baseApi: '//text.future.com/api',   //这里是假地址，真实还需看真实地址
    mockApi: 'https://apifoxmock.com/m1/4068509-0-default/api',
  },
  prod: {      // 线上环境 （prod）
    baseApi: '//future.com/api',     //这里是假地址，真实还需看真实地址
    mockApi: 'https://apifoxmock.com/m1/4068509-0-default/api',
  },
};

const env = import.meta.env.MODE || 'prod';   // 读取环境模式，默认线上环境（prod）
console.log("env", env)
// 向外暴露
export default {
  env,
  ...EnvConfig[env],
  mock: true,       // 线上的mock
};