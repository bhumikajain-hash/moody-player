const express = require("express")
const multer = require("multer")
const uploadfile = require("../service/storage.service")
//express.Router() se hum ek router banate hain jisme hum apne routes define karte hain, isse hum apne app.js main use karenge
const router = express.Router()
const Songmodels = require("../models/song.model")
//formdata ke jis format main data aayega usko handle karne ke liye multer ka use karte hain or raw data ke liye express ka json middleware use karte hain
const upload = multer({storage:multer.memoryStorage()})


router.post('/song',upload.single('audio'), async(req,res)=>{
    console.log(req.body) 
    console.log(req.file)
    const filedata = await uploadfile(req.file)
    const song = await Songmodels.create({
        title : req.body.title,
        artist: req.body.artist,
        audio : filedata.url,
        mood  : req.body.mood
    })
    console.log(filedata)
    res.status(201).json({message:"File uploaded successfully",data:filedata})
})

router.get('/song', async (req, res) => {
    try {
        const { mood } = req.query;
        // Find songs where the mood matches the query parameter
        const songs = await Songmodels.find({
            mood: mood
        });

        
        res.status(200).json({
            message: "Songs fetched successfully",
            songs
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error });
    }
}); // <-- The function should end here





module.exports = router