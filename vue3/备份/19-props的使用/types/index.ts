// 定义一个接口  用于限制person对象的具体属性 
// 暴露：默认暴露   分别暴露（export）  统一暴露
export interface PersonInter{   //分别暴露
  id:string,
  name:string,
  age:number,
  x?:number
}
// 一个自定义类型
// 写法一
// export type Persons = Array<PersonInter>
// 写法二
export type Persons = PersonInter[]
