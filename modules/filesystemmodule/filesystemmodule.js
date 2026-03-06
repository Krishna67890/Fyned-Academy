const fs = require("node:fs");

//-------- CREATE A FILE ----------

fs.appendFile("../modules/HttpModule.js","hi there nodejs"
    (error)={
        if(error){
            console.log("error ",error);
        }
    }
)

// ------------- Read A File
fs.appendFile("../modules/HttpModule.js",(err,data)=>{
  if(err){
     console.log("error is ",err);
  } else {
    console.log("Hires is my data")
    console.log(data);
    console.log(data.tostring());
  }
})

//------ update a file ------

fs.appendFile("../modules","\nsecond line", (error)=>{
  if(error){
    console.log("error", error);
  }
});
//--------Delete A file---

fs.unlink("../modules/HttpModules.js", error => {
  if(error){
    console.log("error", error);
  }else{
    console.log("file is deleted");
  }
})

//----- Rename a file --------

fs.rename("../Modules/HttpModule.js",(err)=>{
  if(error){
    console.log("error", error);
  }else{
    console.log("file is renamed");
  }
})

//---------aync ---------
console.log("e");
fs.appendFile("../modules/HttpModule.js","hi there js world");
(error)=>{
  if(error){
    console.log("error", error);
  }else{
    console.log("file is created succesfull")
  }
}
console.log("b")

//------- SYNC ----------

// in node js as very careful and mindful if you are using any method ends with sync.
console.log("a");
fs.appendFile("../modules/HttpModule.js","hi there js world");
console.log("b");
const string = ""
fs.appendFileSync("")
console.log("")

// read file

const filecontentstring = fs.readFileSync("../modules/httpModules.js")
const filecontentbuffer = fs.readFileSync("../modules/httpModules.js")
console.log(filecontentstring)
console.log(filecontentbuffer)