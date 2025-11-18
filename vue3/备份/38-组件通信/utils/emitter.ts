// 引入mitt
import mitt from 'mitt'   //创建全局事件总线

// 调用mitt得到emitter，emitter能：绑定事件、触发事件
const emitter = mitt()

// emitter语法
// 1.绑定事件 emitter.on
emitter.on('test1', () => {
  console.log('test1被调用了')
})
emitter.on('test2', () => {
  console.log('test2被调用了')
})

// 2.触发事件 emitter.emit
setInterval(() => {
  emitter.emit('test1')
  emitter.emit('test2')
}, 1000);

// 3.解绑事件 emitter.off
setTimeout(() => {
  // emitter.off('test1')
  // emitter.off('test2')
  // 4.清空emitter.all
  emitter.all.clear()
}, 3000);


// 暴露emitter
export default emitter