const express = require("express");
const app = express();

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=>{
    res.sendFile(__dirname + "/index.html");
});

//to rpocess the data from user
app.post("/calculate-bmi", (req, res)=>{
    const height = parseFloat(req.body.height);
    const weight = parseFloat(req.body.weight);

    if ( weight <= 0 || height <= 0) {
        return res.status(400).send(`<script>alert("Error: type invalid values")</script>`);
    }
    
    const bmi = weight / (height*height);
    let result = "";
    let color;
    if(bmi<18.5){
        result = "Underweight";
        color = "red";
    } else if(bmi<24.9){
        result = "Normal weight";
        color = "#50C878";
    } else if(bmi<29.9){
        result = "Overweight";
        color = "orange";
    } else{
        result = "Obese";
        color = "red";
    }

    res.send(`
        <link href="styles.css" rel="stylesheet" >
        <div class="container-fluid" style="background-color: ${color};">
        <div class="child-container">
            <h2> Your BMI Results: </h2>
            <h3> BMI: ${bmi.toFixed(1)}</p>
            <h3> Category:<span style="color: ${color}"> ${result}</span></p>
        </div>
        </div>
        `);
});
app.get("/about/:id", (req, res)=>{
    res.send(`Hello user ${req.params.id}`)
}
)
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000")
})