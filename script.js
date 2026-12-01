// Complete the js code
class Car{
	constructor (make, model) {
		this.make = make;
		this.model = model;
	}
	getMakeModel(){
		return this.make+ " "+ this.model;
	}
}

class SportsCar extends Car{
	constructor (make, model, topSpeed) {
		super(make, model);
		this.topSpeed = topSpeed;
	}
	getTopSpeed(){
		return this.topSpeed;
	}
}

const car1 = new SportsCar("Ferrari", "Testarossa", 200);
console.log(car1.getMakeModel());
console.log(car1.getTopSpeed());

// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;
