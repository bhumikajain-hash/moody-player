
const { ImageKit, toFile } = require("@imagekit/nodejs");
const mongoose = require("mongoose")

const imagekit = new ImageKit({
    publicKey: process.env.PUBLIC_KEY,
    privateKey: process.env.PRIVATE_KEY,
    urlEndpoint: process.env.URL_ENDPOINT
});

// Using async/await makes the flow "flat" and easier to read
async function uploadfile(file) {
    try {
        if (!file || !file.buffer) {
            throw new Error("No file buffer found. Make sure Multer is set to memoryStorage.");
        }

        console.log("Preparing file for upload...");

        // Note:tofile ka use karna compulsory hai kyunki imagekit ko file object chahiye hota hai jisme buffer aur filename dono ho, toFile ye kaam karta hai ki multer se aayi hui file ko imagekit ke liye compatible file object main convert kar deta hai, aur kyunki ye async function hai to humein await ka use karna padega 
        const result = await imagekit.files.upload({
            file: await toFile(file.buffer, file.originalname),
            fileName: (new mongoose.Types.ObjectId()).toString() + "_" + file.originalname, // Unique filename using MongoDB ObjectId
            folder: "moody_player_songs",
            useUniqueFileName: true
        });

        console.log("Upload Success!");
        return result; // This returns the ImageKit data back to your route

    } catch (err) {
        console.error("ImageKit Error:", err.message);
        throw err; // This tells your route that the upload failed
    }
}

module.exports = uploadfile;