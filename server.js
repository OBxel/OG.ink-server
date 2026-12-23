require("dotenv").config();
require("./config/dbConnection");

const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const session = require("express-session");
const MongoStore = require("connect-mongo");

const app = express();
const cors = require("cors");

/**
 * Middlewares
 */
const corsOptions = { origin: process.env.FRONTEND_URL, credentials: true, };
app.use(cors(corsOptions));
app.use(logger("dev")); // This logs HTTP reponses in the console.

app.use(express.json()); // Access data sent as json @req.body
app.use(express.urlencoded({ extended: false }));


app.use(express.static(path.join(__dirname, 'public')));


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});


app.use(cookieParser());

// app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }), // Persist session in database.
    secret: process.env.SESSION_SECRET,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
    },
    resave: true,
    saveUninitialized: true,
  })
);

// Test to see if user is logged In before getting into any router.
app.use(function (req, res, next) {
  console.log(req.session.currentUser);
  next();
});

/**
 * Routes
 */
require("./models/User");

const indexRouter = require("./routes/index");
const authRouter = require("./routes/auth");
const galleryRouter = require("./routes/gallery");
const drawsRouter = require("./routes/draws");
const tattooRouter = require("./routes/tattoos");
const flashRouter = require("./routes/flashs");

app.use("/", indexRouter);
app.use("/api/auth", authRouter);
app.use("/", galleryRouter);
app.use("/", drawsRouter);
app.use("/", tattooRouter);
app.use("/", flashRouter);

app.get('/*', function (req, res) {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  }
  console.log("An error occured");
  res.status(err.status || 500);
  if (!res.headersSent) {
    // A limited amount of information sent in production
    if (process.env.NODE_ENV === "production") {
      res.json(err);
    } else {
      res.json(
        JSON.parse(JSON.stringify(err, Object.getOwnPropertyNames(err)))
      );
    }
  }
});

module.exports = app;
