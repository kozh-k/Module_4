declare module "stats" {
   type Comparator<T> = (a: T, b: T) => number;

   type IndexFn = <T>(input: T[], comparator: Comparator<T>) => number;
   export const getMaxIndex: IndexFn;
   export const getMinIndex: IndexFn;
   export const getMedianIndex: IndexFn;

   type ElementFn = <T>(input: T[], comparator: Comparator<T>) => T | null;
   export const getMaxElement: ElementFn;
   export const getMinElement: ElementFn;
   export const getMedianElement: ElementFn;

   export const getAverageValue: <T>(
      input: T[],
      getValue: (item: T) => number
   ) => number | null;
}
