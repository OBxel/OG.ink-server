require("dotenv").config();

const mongoose = require("mongoose");
const Tattoo = require("../models/Tattoo");
const Draw = require("../models/Draw");

const Tattoos = [
  {
    name: "Tattoo1",
    image:"https://d2r8r0qhs4bt8m.cloudfront.net/wp-content/uploads/2019/10/18174710/stupid-tat-choices3.jpg",
    price: "10",
  },
  {
    name: "Tattoo2",
    image: "https://2.bp.blogspot.com/-c4l7_ELHM3o/USDjyv4QzHI/AAAAAAAAbZY/TpY-VlT2yOc/s1600/-stupid-human-1309476994.jpg",
    price: "10",
  },
  {
    name: "Tattoo3",
    image: "https://static.boredpanda.com/blog/wp-content/uploads/2018/06/funny-worst-tattoo-fails-208-5b1bb208e1a8d__605.jpg",
    price: "10",
  },
  {
    name: "Tattoo4",
    image: "https://www.toytowngermany.com/forum/uploads/monthly_2019_04/image.png.b655b01448f001037d90241d5f202f4c.png",
    price: "10",
  },
  {
    name: "Tattoo5",
    image: "https://bp1.blogger.com/_mmBw3uzPnJI/RkhH8k-th-I/AAAAAAAAEQA/kLi8W-FFxSg/s1600/stupid_tattoos_54.jpg",
    price: "10",
  },
  {
    name: "Tattoo6",
    image: "https://i.pinimg.com/236x/e8/bf/0e/e8bf0e402e13ba6789cd683ead90ff5f.jpg",
    price: "10",
  },
  {
    name: "Tattoo7",
    image: "https://i.redd.it/2r1h05gtiot01.jpg",
    price: "10",
  },
  {
    name: "Tattoo8",
    image: "https://www.sadanduseless.com/wp-content/uploads/2019/03/bad-tattoo4.jpg",
    price: "10",
  },
  {
    name: "Tattoo9",
    image: "https://www.stayathomemum.com.au/wp-content/uploads/2016/08/teamjimmyjoe.jpg",
    price: "10",
  },
  {
    name: "Tattoo10",
    image: "https://i.pinimg.com/originals/bb/da/20/bbda20458a3232753823addfa715bd73.png",
    price: "10",
  },
];

const Draws = [
  {
    name: "Draw",
    image: "/draw/IMG_20200522_124327_011.png",
    price: "10",
  },
  {
    name: "Draw",
    image: "/OG.ink-server/public/stylesheets/draw/IMG_20200522_124356_011.png",
    price: "10",
  },
]

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
  })
  .then((self) => {
    console.log(`Connected to ${self.connection.name}`);
    Tattoo.create(Tattoos)
      .then((NewTattoo) => console.log(NewTattoo))
      .catch((err) => console.log(err));
  })
  .catch((err) => {
    console.log(err);
  });

  mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
  })
  .then((self) => {
    console.log(`Connected to ${self.connection.name}`);
    Draw.create(Draws)
      .then((NewDraw) => console.log(NewDraw))
      .catch((err) => console.log(err));
  })
  .catch((err) => {
    console.log(err);
  });
