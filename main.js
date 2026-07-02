
const express=require("express")
const app=express()
const path=require("node:path")
const {Pool}=require("pg")
const nodemailer=require("nodemailer")
require("dotenv").config();
const session=require("express-session")

app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname,'public')))
app.set("view engine","ejs")
app.use(express.urlencoded({extended:true}))
app.use(session({
    secret:"liphalane",
    resave:false,
    saveUninitialized:true
}))

const con = new Pool({
  connectionString: process.env.DATABASE_URL,
});

con.connect().then(()=>{
    console.log("Connected Succesfully")
}).catch(()=>{
    console.log("connecting Failed!!!")
})

const transporter = nodemailer.createTransport({
    service: "gmail",
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
    auth: {
        user: process.env.MY_ACCOUNT,
        pass: process.env.PASSWORD,
    },
});
async function testEmail(subject, html) {
  try {
    console.log("Attempting email...");

    const info = await transporter.sendMail({
      from: process.env.MY_ACCOUNT,
      to: process.env.MY_ACCOUNT,
      subject,
      html,
    });

    console.log("Email sent!");
    console.log(info);
  } catch (err) {
    console.error("EMAIL ERROR:");
    console.error(err);
  }
}
transporter.verify((error, success) => {
  if (error) {
    console.log(error);
  } else {
    console.log("SMTP Ready");
  }
});



//////////////////////////ASYNC FUNCTINS///////////////////////

async function date(obj) {
    const {date,time}=obj
    console.log(time)
    console.log(date)

    await con.query(`INSERT INTO date(date,time)VALUES($1,$2)`,[date,time])
}

async function orderedFood(obj) {
    const {food}=obj
    await con.query(`INSERT INTO date(food)VALUES($1)`,[food])
}


/////////////////////////////////////////////////////////////////

let crushId
app.get("/",(req,res)=>{
    res.render("home")

})

app.get("/comment1",(req,res)=>{
    res.render("yes")
})

app.get("/date",(req,res)=>{
    res.render("date")
})

app.post("/date",async(req,res)=>{
    console.log(req.body)
 req.session.date=req.body.date
 req.session.time=req.body.time
 res.render("food")
})

app.get("/food",(req,res)=>{
  res.render("food")   
})
app.post("/food",async(req,res)=>{
    console.log(req.body)
  req.session.food=req.body.food
   res.render("username")
})
app.get("/username",(req,res)=>{
    res.render("username")
})






console.log("MY_ACCOUNT:", process.env.MY_ACCOUNT);
console.log("PASSWORD exists:", !!process.env.PASSWORD);

const webApk="https://go-out.onrender.com/"

app.post("/username",async(req,res)=>{
    
    req.session.phone=req.body.phone
    req.session.name=req.body.name

   
        try{

    await con.query(
 `INSERT INTO date(date,time,food,name,phone)
     VALUES($1,$2,$3,$4,$5)`,
    [
        req.session.date,
        req.session.time,
        req.session.food,
        req.session.name,
        req.session.phone
    ]
);
   let imageSrc=""
    if(req.session.food==="fts"){
imageSrc="/kota.jpg" 
    }else if(req.session.food ==="ice-cream"){
        imageSrc="/ice-cream.jpeg"
    }
    else if(req.session.food==="pizza"){
        imageSrc="/pizza.jpg" 
    }else if(req.session.food === "burger"){
        imageSrc="/burger.jpeg"
    }
    else if(req.session.food ==="kasi chill"){
        imageSrc="/kasi chill.jpg"
    }else{
        imageSrc="/mystery.webp"
    }
    const subject=`${req.session.name} Said Yes To the Date.Isn't that wonderful`
    const msg = `
<h2>Date Confirmed!</h2>
<p>The Date is on: ${new Date(req.session.date).toDateString()}</p>
<p>Time: ${req.session.time}</p>
<p>Food: ${req.session.food.toUpperCase()}</p>
<img src="${webApk}${imageSrc}" alt="${req.session.food}" width="300">
`;
  await testEmail(subject, msg);
    res.render("complete",{username:req.session.name,dateChosen:req.session.date,timeChosen:req.session.time,foodChosen:req.session.food,src:imageSrc})
    
        }catch(err){
 console.error(err);
        res.status(500).send(err.message);
        }

})

app.get("/complete",async(req,res)=>{

    
})
app.get("/no",(req,res)=>{
    res.render("no")
})

app.get("/mission-failed",(req,res)=>{
    res.render("mission-failed")
})

const port = process.env.PORT || 4000;

app.listen(port,()=>{
    console.log(`app is runnng on..... ${port}`)
})