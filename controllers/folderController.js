import FileModel from "../models/fileModel";



//api ending point to get all images
export async function getAllImagesApi(req,res){
    try {
        const allImage = await FileModel.find({fileType: 'image'});
        //returns an array
        if(!allImage){
            return res.status(400).send({
                success: false,
                message: 'failed to get all image',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'successfully got all image',
            allImage,
            count: allImage.length
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Get all images api failed',
            error
        });
    }
}

//api ending point to get all pdf
export async function getAllPdfApi(req,res){
    try {
        const allPdf = await FileModel.find({fileType: 'pdf'});
        //returns an array
        if(!allPdf){
            return res.status(400).send({
                success: false,
                message: 'failed to get all pdf',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'successfully got all pdf',
            allPdf,
            count: allPdf.length
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Get all pdf api failed',
            error
        });
    }
}

//api ending point to get all docs file
export async function getAllDocsApi(req,res){
    try {
        const allDocs = await FileModel.find({fileType: 'docs'});
        //returns an array
        if(!allDocs){
            return res.status(401).send({
                success: false,
                message: 'failed to get all docs',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'successfully got all docs',
            allDocs,
            count: allDocs.length
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Get all docs api failed',
            error
        });
    }
}

//api ending point to get all favourite file
export async function getAllFavouriteFileApi(req,res){
    try {
        const allFavourite = await FileModel.find({favourite: true});
        //returns an array
        if(!allFavourite){
            return res.status(401).send({
                success: false,
                message: 'failed to get all favourite file',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'successfully got all favourite file',
            allFavourite,
            count: allFavourite.length
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Get all favourite file api failed',
            error
        });
    }
}

//api ending point to get all file , filtering by date
export async function getAllFileByDateApi(req,res){
    const { date } = req.params;
    try {
        
        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Please provide date'
            });
            
        } 

        // Match specific date (00:00 to 23:59)
        const start = new Date(date);
        const end = new Date(date);
        end.setDate(end.getDate() + 1);
        
        const dateWiseFiles = await FileModel.find({
            uploadedAt: { $gte: start, $lt: end }
        });
        
        if(!dateWiseFiles){
            return res.status(401).send({
                success: false,
                message: 'Failed to get date wise files'
            });
        }

        res.status(201).send({
            success: true,
            dateWiseFiles,
            count: dateWiseFiles.length
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'Get all file by date api failed',
            error
        });
    }
}

//api ending point to get most recent item
export async function getMostRecentFiles(req,res){

    try {
          const files = await FileModel.find()
            .sort({ uploadedAt: -1 })  // most recent first
            .limit(5)
            .exec();

            if (files.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'No files found' 
                });
            }

            res.status(201).send({
                success: true,
                count: files.length,
                files
            });

    } catch (error) {
        console.log(error);
        res.status(201).send({
            success: false,
            message: "get most recent file api failed",
            error
        });
    }
}