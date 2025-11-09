import express from "express";
const app=express();
import path from "path";
const port=8000;
import { fileURLToPath } from "url";
import methodOverride from "method-override";
app.use(methodOverride("_method"));


// recreate __dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));


let users=["muskan","lakshya","mehak","raghav"];
let about=["Enthusiast","Discipline+hardwork","do it anyway","having purpose"];


app.use("/home",(req,res)=>{
    res.render("home");
})

app.get("/ig/:id",(req,res)=>{
    let user=req.params;
    console.log("user is",user);
    res.render("instagram.ejs",{user});

})

app.delete("/quora/delete/:id",(req,res)=>{
    let {id}=req.params;

     let idx=parseInt(id);

    users.splice(idx,1)
    about.splice(idx,1);
    res.redirect("/quora");

})

app.get("/quora/:id",(req,res)=>{
    let {id}=req.params;
    let idx=parseInt(id);
     if (idx < 0 || idx >= users.length || isNaN(idx)) {
        return res.status(404).send("User not found");
    }

 res.render("show.ejs", {idx,users,about});
})
app.get("/quora",(req,res)=>{
    res.render("quora.ejs",{users,about});
})


app.listen(port,(req,res)=>{
    console.log("app is listining");
})