require("dotenv").config();

const mongoose = require("mongoose");
const Tattoo = require("../models/Tattoo");
const Draw = require("../models/Draw");
const Flash = require("../models/Flash");

const Tattoos = [
  {
    name: "Tattoo1",
    image:"https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/1_krlp0l.png",
    price: "10",
  },
  {
    name: "Tattoo2",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/2_qmvhq6.png",
    price: "10",
  },
  {
    name: "Tattoo3",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543554/OG-ink/3_npwuz2.png",
    price: "10",
  },
  {
    name: "Tattoo4",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/4_zzaz3h.png",
    price: "10",
  },
  {
    name: "Tattoo5",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/5_knb8xg.png",
    price: "10",
  },
  {
    name: "Tattoo6",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/6_hz2ukt.png",
    price: "10",
  },
  {
    name: "Tattoo7",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543555/OG-ink/7_d5m1be.png",
    price: "10",
  },
  {
    name: "Tattoo8",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543556/OG-ink/8_zszmeg.png",
    price: "10",
  },
  {
    name: "Tattoo9",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543556/OG-ink/9_r4kbsf.png",
    price: "10",
  },
];

const Draws = [
  {
    name: "Draw",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543168/OG-ink/draw1_tejsqe.png",
    price: "10",
  },
  {
    name: "Draw",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draw2_r8jdzs.png",
    price: "10",
  },
  {
    name: "Draw",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draw4_bg0g4u.png",
    price: "10",
  },
  {
    name: "Draw",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draw3_qwg6gs.png",
    price: "10",
  },
  {
    name: "Draw",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543205/OG-ink/draw5_ncb6zm.png",
    price: "10",
  },
]

const Flashs = [
  {
    name: "Flash",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
    price: "10",
  },
  {
    name: "Flash",
    image: "https://res.cloudinary.com/dvszsomqb/image/upload/v1665543926/OG-ink/a2444350079053.58c6ec080fd1f_f4i8qb.webp",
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
