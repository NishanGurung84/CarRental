
import User from "../models/User.js";
import fs from "fs";
import imagekit from "../configs/imageKit.js";




//API to change role of user
export const changeRoleToOwner = async (req, res) => {
    try{
        const{_id} = req.user;
        await User.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "Now you can list cars"})
    } catch (error){
        console.log(error.message);
        res.json({success: false, message: error.message})

    }
}

//API to list car 

export const addCar = async (req, res) => {
    try{
        const {_id} = req.user;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.files;

        //Upload Image to ImageKit
        const fileBuffer = fs.readFileSync(imageFile.path)
        const reesponse =await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.orginalname,
            folder: '/cars'

        })

        // Optimization through imagekit URL transformation
        var optimizedImageUrl = imagekit.url({
            path: reesponse.filePath,
            transformation: [
                {width: '1280'},  //Width resizing
                {quality: 'auto'}, //Auto compression
                {format: 'webp'}   //Convert to modern format
            ]

        });

        const image = optimizedImageUrl;
        await Car.create({...car, owner: _id, image})

        res.json({success: true, message: "Car Added"})



    } catch (error){
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

