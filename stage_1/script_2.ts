// interfaces, classes, type aliases
interface IHuman {
   type: 'human',
   name: string;
   height?: number;
   weight?: number;
}

interface IRobot {
   type: 'robot',
   id: number;
   height?: number;
   weight?: number;
}

type Entity = IHuman | IRobot;

const entity: Entity = {
   type: 'human',
   name: 'Bill'
}

class Robot implements IRobot {
   readonly type: 'robot' = 'robot';
   id: number;
   public height?: number;
   public weight?: number;

   constructor(id: number, height?: number, weight?: number) {
      this.id = id;

      if (height) {
         this.height = height;
      }

      if (weight) {
         this.weight = weight;
      }
   }
}

const robot1 = new Robot(1);

const max: IHuman = {
   type: 'human',
   name: "Max",
   height: 100
};


// types narrowing, functions
// typeof
function numberOrString(value: number | string): number | string {
   if (typeof value === "string") {
      return value.toUpperCase();
   } else {
      return value.toFixed();
   }
}

// truthiness
function arrayOrNull(value: number[] | null | undefined): string {
   if (value) {
      return "value is array";
   } else {
      return "value is null or undefined";
   }
}

// equality
function printId(id: number | null): number | void {
   if (id === null) {
      throw new Error("id not found");
   } else {
      return id;
   }
}

// in operator
function isHumanType(entity: IHuman | IRobot): boolean {
   return "name" in entity;
}

// instanseof
function isRobotInstance(entity: IHuman | IRobot): boolean {
   return entity instanceof Robot;
}

// type predicates
if (isHumanType(max)) {
   console.log(max.name);
}

// discriminated union
function getEntityName(entity: Entity): string {
   switch(entity.type) {
      case 'human':
         return entity.name;
      
      case 'robot':
         return entity.type;
   }
}