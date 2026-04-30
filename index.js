// Dependencies
const express = require("express");
const expressSession = require("express-session");
const path = require('path')
// 2.Instantiations
const app = express();
const port = 3000;

// 3.Configurations
// set templating engine to pug

app.set('view engine','pug');
app.set('views', path.join(__dirname,'views'))
// 4.Middleware
app.use(express.static(path.join(__dirname,'public')));

// app.use((req, res, next) => {
//    console.log("A new request received at " + Date.now());

// to parse URL encoded data
app.use(express.urlencoded({ extended: false })); //very important
app.use(
  expressSession({
    secret: "My secret",
    resave: false,
    saveUninitialized: false,
  }),
);

// This function call tells that more processing is
// required for the current request and is in the next middleware
//    function/route handler.
//    next();
// });
//Simple request time logger for a specific route
app.use("/home", (req, res, next) => {
  console.log("A new request received at " + Date.now());
  next();
});
// global variable to make the logged in user available to all pug templates
app.use((req,res,next)=>{
  res.locals.User = req.User || null
  next();
})
// 5.Routes
app.get('/sales',(req,res) =>{
  res.sendFile(__dirname + "/html/salesform.html")
})
app.post('/sales',(req,res) =>{
  console.log(req.body)
})
app.get('/stock',(req,res) =>{
  res.sendFile(__dirname + "/html/stockform.html" )
});
app.post('/stock',(req,res) =>{
  console.log(req.body)
});
app.get('/signup',(req,res) =>{
  res.sendFile(__dirname + "/html/signup.html" )
});
app.post('/signup',(req,res) =>{
  console.log(req.body)
})
// app.get('/sales',(req,res) =>{
//   res.sendFile(__dirname + "/html/salesform.html")
// })
// app.post('/sales',(req,res) =>{
//   console.log(req.body)
// })
app.get('/stock',(req,res) =>{
  res.sendFile(__dirname + "/html/stockform.html" )
});
app.post('/stock',(req,res) =>{
  console.log(req.body)
});
// app.get('/',(req,res) =>{
//   res.sendFile(__dirname + "/html/salesform.html")
// })npm

// routing
// structure of a route
// app.method(Path,handler)
// app.get('/', (req,res) =>{
//     res.send('Homepage! Hello world.');
// })

app.post("/quotes", (req, res) => {
  res.send("you have posted a quote");
});

// PATH PARAMETER//
app.get("/students/:firstname", (req, res) => {
  res.send("my first name is " + req.params.firstname);
});
// this is a second last chunk of code//
app.put("/linda", (req, res) => {
  res.send("mum is my bestie for life");
});
// PATH PARAMETER//

app.delete("/keep", (req, res) => {
  res.send("keep all bestie relatives on your side");
});

// querry strings
app.get("/dog/:origin", (req, res) => {
  res.send(
    "I am looking for a dog from " +
      req.params.origin +
      " which is a " +
      req.query.breed +
      " and is " +
      req.query.color +
      " in color",
  );
});

//serving html files
// app.get('/', (req,res) =>{
//   res.sendFile(__dirname + '/index.html')
// })
// app.get("/", (req, res) => {
//   res.sendFile(__dirname + "/register.html");
// });


// this is the second last chunk of code:
app.use((req, res) => {
  res.status(404).send("oops !Route not found.");
});

// 6.Bootstrapping Server
// this is the last line of the code
app.listen(port, () => console.log(`listerning on port ${port}`));
