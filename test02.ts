//ตัวแปล Variable (JS : Var Let Const)
//ตัวแปล Variable (TS : Let Const)

let data1 : number
let data2 : string
let data3 : boolean
let data4 : number = 100
//array
let data5 : string[] = ['aaa', 'bbb', 'ccc']
let data6 : (string | number)[] = ['aaa', '222', 'ccc']
let data7 : (number | boolean | string)[] = []
data7[0] = 111
data7[1] = 111
data7[2] = false
data7[3] = 'ABC'
//Object
let data8 : {
    fullname : string,
    age : number,
    salary : number,
    status : boolean
}

data8 = {
    fullname : 'xxx',
    age : 20,
    salary : 15000,
    status : true
}

console.log(data7[3])