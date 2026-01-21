const bool: boolean = true;
const nullOrUndefined: null | undefined = null;
let numOrStr: number | string = "string";
numOrStr = 1;
const str: string = "some string";

const tupleValue: [number, string] = [1, "string"];
const obj: object = {
   a: 1,
   b: 3,
};
const arr1: Array<number> = [1, 2, 3];
const arr2: string[] = ["", "", ""];

//не проверяет тип
function toStr(value: any): string {
   return value.toUpperCase();
}

//не даст без проверки типа делать что либо
function toStr2(value: unknown): string {
   if (typeof value === "string") {
      return value.toUpperCase();
   } else {
      return "value is not string";
   }
}

console.log(toStr(str));
//TypeError
try {
   console.log(toStr(numOrStr));
} catch (error) {
   console.log(error);
}

console.log(toStr2(str));
console.log(toStr2(numOrStr));

function infiniteLoop(): never {
   while (true) {
      //do smth
   }
}

function logArg(arg: any): void {
   console.log(arg);
}