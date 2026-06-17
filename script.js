const carImage = document.getElementById('car-image');
const carLabel = document.getElementById('car-label');
const carDescription = document.getElementById('car-description');

const cars = {
  button: {
    src: 'img/jeep.JPG',
    label: 'Jeep',
    description: 'The Jeep Wrangler is a red 2020 SUV with 285 horsepower, seating for 5, and a price of $35,000.'
  },
  button1: {
    src: 'img/BMW.JPG',
    label: 'BMW',
    description: 'The BMW X5 is a blue 2019 SUV with diesel power, 335 horsepower, seating for 5, and a price of $45,000.'
  },
  button2: {
    src: 'img/cool.JPG',
    label: 'Lamborghini',
    description: 'The Lamborghini Huracan is a yellow 2021 supercar with 630 horsepower, seating for 2, and a price of $90,000.'
  },
  button3: {
    src: 'img/mercedes.JPG',
    label: 'Mercedes',
    description: 'The Mercedes S-Class is a black 2020 luxury sedan with hybrid power, 362 horsepower, seating for 5, and a price of $80,000.'
  },
  button4: {
    src: 'img/Chevy.JPG',
    label: 'Chevrolet Corvette',
    description: 'The Chevrolet Corvette C8 is a yellow 2020 sports car with 495 horsepower, seating for 2, and a price of $150,000.'
  }
};

Object.keys(cars).forEach((buttonId) => {
  const button = document.getElementById(buttonId);
  if (!button) return;

  button.addEventListener('click', () => {
    const car = cars[buttonId];
    carImage.src = car.src;
    carImage.alt = car.label;
    carLabel.textContent = car.label;
    carDescription.textContent = car.description;
  });
});

let car={
  Jeep:{
    name:"Jeep",
    model:"Wrangler",
    year:2020,
    color:"Red",
    price:35000,
    fuelType:"Gasoline",
    horsepower:285,
    seatingCapacity:5,
    describe:function(){
        return `The ${this.name} ${this.model} is a ${this.color} car from ${this.year} with a price of $${this.price}. It has a fuel type of ${this.fuelType}, produces ${this.horsepower} horsepower, and can seat ${this.seatingCapacity} people.`;
    },
},
BMW:{
    name:"BMW",
    model:"X5",
    year:2019,
    color:"Blue",
    price:45000,
    fuelType:"Diesel",
    horsepower:335,
    seatingCapacity:5,
     performanceRating:10,
    PriceCategory:"Luxury",
    describe:function(){        
      return `The ${this.name} ${this.model} is a ${this.color} car from ${this.year} with a price of $${this.price}. It has a fuel type of ${this.fuelType}, produces ${this.horsepower} horsepower, and can seat ${this.seatingCapacity} people.`;
    },
},
Lamborghini:{
    Make:"Lamborghini",
    model:"Huracan",
    year:2021,
    color:"Yellow",
    price:90000,
    fuelType:"Gasoline",
    horsepower:630,
    seatingCapacity:2,
    performanceRating:9.5,
    PriceCategory:"Luxury",

    describe:function(){
        return `The ${this.name} ${this.model} is a ${this.color} car from ${this.year} with a price of $${this.price}. It has a fuel type of ${this.fuelType}, produces ${this.horsepower} horsepower, and can seat ${this.seatingCapacity} people.`;
    }
},
Mercedes:{
    name:"Mercedes",
    model:"S-Class",
    year:2020,
    color:"Black",
    price:80000,
    fuelType:"Hybrid",
    horsepower:362,
    seatingCapacity:5,
    describe:function(){
        return `The ${this.name} ${this.model} is a ${this.color} car from ${this.year} with a price of $${this.price}. It has a fuel type of ${this.fuelType}, produces ${this.horsepower} horsepower, and can seat ${this.seatingCapacity} people.`;
    }
},
ChevroletCorvette:{
    name:"Chevrolet Corvette",
    model:"C8",
    year:2020,
    color:"yellow",
    price:150000,
    fuelType:"Gasoline",
    horsepower:495,
    seatingCapacity:2,
    describe:function(){
        return `The ${this.name} ${this.model} is a ${this.color} car from ${this.year} with a price of $${this.price}. It has a fuel type of ${this.fuelType}, produces ${this.horsepower} horsepower, and can seat ${this.seatingCapacity} people.`;
    },
},
};
