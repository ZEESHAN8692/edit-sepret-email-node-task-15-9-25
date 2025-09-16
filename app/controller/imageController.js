import Image from "../model/imageModel.js";
import path from 'path';
import fs from 'fs';

class ImageController {
    async dashboard(req, res){
        const images = await Image.find({});
        res.render('dashboard' , {images});
        
    }
    async getOne(req, res){
        const image = await Image.findById(req.params.id);
        res.render('edit' , {image});
    }
    async createGet(req, res){
        res.render('add');
    }
    async updateGet(req, res){
        const image = await Image.findById(req.params.id);
        res.render('edit' , {image});
    }

    async create(req, res){
        const {name , email}=req.body
        if(req.files.length > 0){
            const images = req.files.map(file => file.filename);
            const image = new Image({name,email, images});
            await image.save();
            res.redirect('/dashboard');
        }
    }
async update(req, res) {
    const { name, email, existingImages = [] } = req.body;
    const id = req.params.id;

    // In case only one existing image is there, ensure it's in array format
    const retainedImages = Array.isArray(existingImages) ? existingImages : [existingImages];

    // Handle new uploads
    let newImages = [];
    if (req.files && req.files.length > 0) {
        newImages = req.files.map(file => file.filename);
    }

    // Final images to save
    const finalImages = [...retainedImages, ...newImages];

    // Get old document before update
    const oldImageDoc = await Image.findById(id);

    // Update DB
    const updatedImage = await Image.findByIdAndUpdate(id, { name, email, images: finalImages }, { new: true });

    // Remove images that were not retained
    const imagesToDelete = oldImageDoc.images.filter(img => !retainedImages.includes(img));
    imagesToDelete.forEach(img => {
        const filePath = path.join(process.cwd(), 'uploads', img);
        fs.promises.unlink(filePath).catch(err => console.error("Failed to delete image:", img, err));
    });

    res.redirect('/dashboard');
}
    async delete(req, res){
        const image = await Image.findByIdAndDelete(req.params.id);
        if(image){
            const filePaths = image.images.map(image => path.join(process.cwd(), 'uploads', image));
            filePaths.forEach(filePath => fs.promises.unlink(filePath).catch(err => console.error(err)));
        }
        res.redirect('/dashboard');

    }
}

export default new ImageController();