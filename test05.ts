//class-แม่แบบ object-ตัวแทนคลาส

class person {
  //data
  fullname: string = "";
  age: number = 0;

  //constructor
  constructor() {
    console.log("Wow wow wow");
  }
  //method
  showInfo(): void {
    console.log(`Hello...${this.fullname}`);
    console.log(`Your age...${this.age}`);
  }
}

let p1 = new person();
let p2 = new person();

p1.fullname = "Mod";
console.log(p2.age);
p1.showInfo;
