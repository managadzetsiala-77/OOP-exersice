interface ICar {
  brand: string;
  model: string;
  color: string;
  speed: number;
  year: number;

  start(): void;
  stop(): void;
}
class Car implements ICar {
  brand: string;
  model: string;
  color: string;
  speed: number;
  year: number;

  constructor(
    brand: string,
    model: string,
    color: string,
    speed: number,
    year: number,
  ) {
    this.brand = brand;
    this.model = model;
    this.color = color;
    this.speed = speed;
    this.year = year;
  }
  start(): void {
    console.log(`${this.brand} start`);
  }

  stop(): void {
    console.log(`${this.brand} stop`);
  }
}

const BMW = new Car("BMW", "X6", "black", 260, 2020);

console.log(BMW);
BMW.start()
BMW.stop()
