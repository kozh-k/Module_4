export class ObjectManipulator<T> {
   constructor(protected obj: T) {}

   public set<K extends string, V>(
      key: K,
      value: V
   ): ObjectManipulator<T & Record<K, V>> {
      return new ObjectManipulator({ ...(this.obj as any), [key]: value });
   }

   public get<K extends keyof T>(key: K): T[K] {
      return this.obj[key];
   }

   public delete<K extends keyof T>(key: K): ObjectManipulator<Omit<T, K>> {
      const newObj = { ...this.obj };
      delete (newObj as any)[key];
      return new ObjectManipulator(newObj as Omit<T, K>);
   }

   public getObject(): T {
      return this.obj;
   }
}
