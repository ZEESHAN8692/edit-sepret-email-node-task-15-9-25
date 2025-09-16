import express from 'express';
import imageController from '../controller/imageController.js';
const router = express.Router();
import upload from '../middleware/uploadImage.js';


router.get('/', (req, res) => {
  res.render('index');
});

// Image Upload 
router.get('/dashboard', imageController.dashboard);
router.get('/images/:id', imageController.getOne);
router.get("/upload",imageController.createGet);
router.get("/update/:id",imageController.updateGet);


router.post('/upload',upload.array('images', 10), imageController.create);
router.post('/update/:id',upload.array('images', 10), imageController.update);
router.get('/delete/:id', imageController.delete);

export default router;