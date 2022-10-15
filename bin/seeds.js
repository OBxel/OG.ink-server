require("dotenv").config();

const mongoose = require("mongoose");
const Tattoo = require("../models/Tattoo");
const Draw = require("../models/Draw");
const Flash = require("../models/Flash");

const Tattoos = [
  {
    name: "Tattoo1",
    image:"https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/tattous/1_krlp0l.png",
    price: "10",
  },
  {
    name: "Tattoo2",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/tattous/2_qmvhq6.png",
    price: "10",
  },
  {
    name: "Tattoo3",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/tattous/3_npwuz2.png",
    price: "10",
  },
  {
    name: "Tattoo4",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/tattous/4_zzaz3h.png",
    price: "10",
  },
  {
    name: "Tattoo5",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/tattous/5_knb8xg.png",
    price: "10",
  },
  {
    name: "Tattoo6",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/tattous/6_hz2ukt.png",
    price: "10",
  },
  {
    name: "Tattoo7",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/tattous/7_d5m1be.png",
    price: "10",
  },
  {
    name: "Tattoo8",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543556/OG-ink/tattous/8_zszmeg.png",
    price: "10",
  },
  {
    name: "Tattoo9",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543556/OG-ink/tattous/9_r4kbsf.png",
    price: "10",
  },
];

const Draws = [
  {
    name: "Draw1",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543168/OG-ink/draws/draw1_tejsqe.png",
    price: "10",
  },
  {
    name: "Draw2",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draws/draw2_r8jdzs.png",
    price: "10",
  },
  {
    name: "Draw3",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draws/draw3_qwg6gs.png",
    price: "10",
  },
  {
    name: "Draw4",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draws/draw4_bg0g4u.png",
    price: "10",
  },
  {
    name: "Draw5",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draws/draw5_ncb6zm.png",
    price: "10",
  },
  {
    name: "Draw6",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1590154877/OG-ink/draws/IMG_20200522_124410_011.png.png",
    price: "10",
  },
]

const Flashs = [
  {
    name: "Flash1",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/flash/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash2",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/flash/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash3",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/flash/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash4",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/flash/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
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

  mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
  })
  .then((self) => {
    console.log(`Connected to ${self.connection.name}`);
    Flash.create(Flashs)
      .then((NewFlash) => console.log(NewFlash))
      .catch((err) => console.log(err));
  })
  .catch((err) => {
    console.log(err);
  });
