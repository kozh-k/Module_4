//enums
enum Color {
   red,
   green,
   blue,
}

const color: number = 1;

if (color === Color.red) {
   //do smth
}

//as operator
const value: any = "string";
const valueLength: number = (value as string).length;

//generics
function printValue<T>(value: T): T {
   console.log(value);
   return value;
}

interface PaymentInfo<T> {
   id: string;
   amount: number;
   currency: T;
}

const dollarPayment: PaymentInfo<Currency> = {
   id: '1',
   amount: 100,
   currency: '$'
}

type Currency = '$' | '€';

class Payment<T extends Currency> {
   amount: number;
   currency: T;

   constructor(currency: T, amount: number) {
      this.amount = amount;
      this.currency = currency;
   }

   getCurrency(): T {
      return this.currency;
   }

   setCurrency(sign: T): void {
      this.currency = sign;
   }
}

// Utility types
type PartialPaymentInfo = Partial<PaymentInfo<Currency>>;

type RequiredPaymentInfo = Required<PaymentInfo<Currency>>;

type ReadonlyPaymentInfo = Readonly<PaymentInfo<Currency>>;