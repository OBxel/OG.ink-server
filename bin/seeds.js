require("dotenv").config();

const mongoose = require("mongoose");
const Draw = require("../models/Draw");

const draws = [
  {
    name: "draw1",
    image: "https://www.instagram.com/p/CANyXSwIfRt/",
    price: "10",
  },
  {
    name: "draw2",
    image: "https://www.instagram.com/p/CALEDZgIFQv/",
    price: "10",
  },
  {
    name: "draw3",
    image: "https://www.instagram.com/p/CAH4lTEoA_A/",
    price: "10",
  },
  {
    name: "draw4",
    image: "https://www.instagram.com/p/B_4jevGo7Nx/",
    price: "10",
  },
  {
    name: "draw5",
    image: "https://www.instagram.com/p/B_KXAt5IGfq/",
    price: "10",
  },
  {
    name: "draw6",
    image: "https://www.instagram.com/p/B8yaHWWIoy0/",
    price: "10",
  },
];

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
  })
  .then((self) => {
    console.log(`Connected to ${self.connection.name}`);
    Draw.create(draws)
      .then((createdSpots) => console.log(createdSpots))
      .catch((err) => console.log(err));
  })
  .catch((err) => {
    console.log(err);
  });
