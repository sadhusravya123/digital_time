const router = require("express").Router();
const fs = require("fs");

const file = "./data/capsules.json";


router.get("/", (req, res) => {

    const capsules = JSON.parse(
        fs.readFileSync(file)
    );

    res.json(capsules);

});


router.post("/", (req, res) => {

    const capsules = JSON.parse(
        fs.readFileSync(file)
    );

    const capsule = {
        id: Date.now(),
        ...req.body
    };

    capsules.push(capsule);

    fs.writeFileSync(
        file,
        JSON.stringify(capsules, null, 2)
    );

    res.json(capsule);

});


router.delete("/:id", (req,res)=>{

    let capsules = JSON.parse(
        fs.readFileSync(file)
    );

    capsules = capsules.filter(
        c => c.id != req.params.id
    );


    fs.writeFileSync(
        file,
        JSON.stringify(capsules,null,2)
    );

    res.json({
        message:"Deleted"
    });

});


module.exports = router;