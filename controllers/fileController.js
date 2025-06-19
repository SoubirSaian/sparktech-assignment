import multer from "multer";
import FileModel from "../models/fileModel";
import ImageModel from "../models/imgModel";


//api endpoint for adding image
export async function addImageApi(req,res){
    
    try {

         if (!req.file) {
            return res.status(400).json({
                 success: false,
                 message: 'failed to upload image' 
            });
        }

        const newImg = new FileModel({
            name: req.file.originalname,
            data: req.file.buffer,
            contentType: req.file.mimetype,
            fileType: 'image'
        });

        await newImg.save();

        res.status(201).send({
            success: true,
            message: "successfully added new image",
            newImg
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "add image api failed",
            error
        });
    }
}

//api endpoint for adding pdf file
export async function addPdfFileApi(req,res){

    try {
        if (!req.file) {
            return res.status(400).json({
                 success: false,
                 message: 'failed to upload pdf' 
            });
        }

        const newPdf = new FileModel({
            name: req.file.originalname,
            data: req.file.buffer,
            contentType: req.file.mimetype,
            fileType: 'pdf'
        });

        await newPdf.save();

        res.status(201).send({
            success: true,
            message: "successfully added new pdf",
            newPdf
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "add pdf file api failed",
            error
        });
    }
}
//api endpoint for adding docs file
export async function addDocsFileApi(req,res){

    try {
        if (!req.file) {
            return res.status(400).json({
                 success: false,
                 message: 'failed to upload docs' 
            });
        }

        const newDocs = new FileModel({
            name: req.file.originalname,
            data: req.file.buffer,
            contentType: req.file.mimetype,
            fileType: 'docs'
        });

        await newDocs.save();

        res.status(201).send({
            success: true,
            message: "successfully added new docs",
            newDocs
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "add docs file api failed",
            error
        });
    }
}