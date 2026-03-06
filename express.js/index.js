const express = require("express");
const server = express();
const PORT = 8087;


server.get("/", (req, res) => {
    res.write("Welcome to the home page EXPRESS JS ");
    res.write("Hello utkarsh ");
    res.end("");
})

server.get("/v1/abouts", (req, res) => {
    res.write("hello manraj");
    res.write("hello youraj");
    res.end("");
    });

server.get("/v2/abouts/:id", (req, res) => {
});

server.get("/abouts", (req, res) => {
    res.status(200),json(
        {
            phone:"223353554",
            name: "Utkarsh",
            age: 27,
            city: "Pune",
            street:"minto read",
            officenumber:"1100"
        }
    )
    res.status(200).json(data);
});

server.listen(PORT, () => {
    console.log("THUMBS UP SERVER IS RUNNING AT PORT ", PORT);
});

//advanced urls
//concept of query parrams
server.get("/v1/user/name", (req, res) => {
    const query=req.query;
    const urlName = query.name;
    const urlAge = query.age;

const user = user = userData.data.find(user => user)
if(user){
    res.status(200).json(user)
}else{
    res.status(404).json({message: "User not found"})
}
}) //11:20


//concept of Params
// get the user detail via its name
//google: google is using query params

server.get("/v1/user/getDetails", (req, res) => {
    const query = req.query
    const name = query.name;
    const age = query.age;
    const city = query.city;
    const street = query.street;

    console.log("get details")
})


server.get("/v1/user/:name", (req, res) => {
    const query = req.query
    const name = query.name;
    const age = query.age;

    const user = user = userData.data.find(user => user.name === name);

    if(user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({message: "User not found"})
    }
})

server.get("/v1/user/users", (req,res)=>{
    res.status(200).json(user)
});
