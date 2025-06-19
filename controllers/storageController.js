import mongoose from "mongoose";
import FileModel from "../models/fileModel.js";


//api ending point to get total occupied storage
export async function getTotalStorageApi(req,res){
    try {
        const stats = await mongoose.connection.collection('Sparcktech').stats();
        if(!stats){
            return res.status(400).send({
                success: false,
                message: 'failed to get total collection size'
            });
        }

        //returns size in bytes . you convert this to kb, mb, gb etc.
        res.status(201).send({
            success: false,
            collectionSize: stats.size,
            storageSize: stats.storageSize,
            stats
        });

    } catch (error) {
        console.log();
        res.status(500).send({
            success: false,
            message: 'Get total collection size api failed',
            error
        });
        
    }
}

//api ending point to get total occupied storage by image folder
export async function getTotalImageSizeApi(req,res){
    try {
        const images = await FileModel.find({fileType: 'image'});
        if(!images){
            return  res.status(400).send({
                success: false,
                message: 'failed to get all image',
                
            });
        }
        //convert the images array to json file
        const jsonString = JSON.stringify(images);
        //then calculate total size of array in bytes
        const sizeInBytes = Buffer.byteLength(jsonString, 'utf8');

         res.status(201).send({
            success: true,
            message: 'successfully got all image',
            count: images.length,
            sizeInBytes
        });
        
    } catch (error) {
        console.log(error);
         res.status(500).send({
            success: false,
            message: 'Get total size of image api failed',
            error
        });
        
    }
}

//api ending point to get total occupied storage by pdf file
export async function getTotalPdfSizeApi(req,res){
    try {
        const pdfs = await FileModel.find({fileType: 'pdf'});
        if(!pdfs){
            return  res.status(400).send({
                success: false,
                message: 'failed to get all pdf',
                
            });
        }
        //convert the images array to json file
        const jsonString = JSON.stringify(pdfs);
        //then calculate total size of array in bytes
        const sizeInBytes = Buffer.byteLength(jsonString, 'utf8');

         res.status(201).send({
            success: true,
            message: 'successfully got all pdf',
            count: pdfs.length,
            sizeInBytes
        });

    } catch (error) {
        console.log(error);
         res.status(500).send({
            success: false,
            message: 'Get all pdf size api failed',
            error
        });
    }
}

//api ending point to get total occupied storage
export async function getTotalDocsSizeApi(req,res){
    try {
        const docs = await FileModel.find({fileType: 'docs'});
        if(!docs){
            return  res.status(400).send({
                success: false,
                message: 'failed to get all docs',
                
            });
        }
        //convert the images array to json file
        const jsonString = JSON.stringify(docs);
        //then calculate total size of array in bytes
        const sizeInBytes = Buffer.byteLength(jsonString, 'utf8');

         res.status(201).send({
            success: true,
            message: 'successfully got all docs',
            count: docs.length,
            sizeInBytes
        });

    } catch (error) {
        console.log(error);
         res.status(500).send({
            success: false,
            message: 'Get all docs size api failed',
            error
        });
        
    }
}