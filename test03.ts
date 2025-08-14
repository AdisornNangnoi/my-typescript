//Function
//no parameter no return
function dtiFun1() {
  console.log("Hello...");
}
dtiFun1();
//have parameter no return
function dtiFun2(data1: number, data2: number, data3: string) {
  console.log(`${data1} + ${data2} = ${data1 + data2}`);
  console.log(data3);
}
dtiFun2(10, 20, "EiEi");
//no parameter has return
function dtiFun3(): string {
  return "Wow wow wow";
}

//have parameter has return
function dtiFun4(n1: number, n2: number): number {
  return n1 + n2;
}

console.log(dtiFun3());
let sum: number = dtiFun4(100, 500);
console.log(sum);
