const carImages = {
  f250: "https://i.imgur.com/fDkqV6l.png",
  silverado: "https://i.imgur.com/d9J8STw.png",
  corvette: "https://i.imgur.com/6HjDq3C.png",
  hellcat: "https://i.imgur.com/ppdI3BC.png",
  porsche: "https://i.imgur.com/vSji4YT.png",
  supra: "https://i.imgur.com/Wv8bZDs.png",
  mustang: "https://i.imgur.com/ZC8JWq9.png",
  raptor: "https://i.imgur.com/8XWEM0A.png",
  tacoma: "https://i.imgur.com/oj4TErD.png",
  tesla: "https://i.imgur.com/b5NhGBk.png"
};

const carPositions = { car1: 0 };

function moveCar(carId, amount) {
  carPositions[carId] += amount;
  if (carPositions[carId] > 90) carPositions[carId] = 90;
  document.getElementById(carId).style.left = carPositions[carId] + "%";
}

function changeCar(carId, carType) {
  document.getElementById(carId).style.backgroundImage =
    `url(${carImages[carType]})`;
}
