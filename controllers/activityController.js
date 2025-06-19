import FileModel from "../models/fileModel";




//api ending point to make a file favourite
export async function makeaFileFavouriteApi(req,res){
    const { id } = req.params;
    try {

        const favouriteFile = await FileModel.findByIdAndUpdate(
            id, {favourite: true}, { new: true}
        );

        if(!favouriteFile){
            return res.status(400).send({
                success: false,
                message: 'favourite file updation failed',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'make a file favourite successful',
            favouriteFile
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'make a file favourite api failed',
            error
        });
    }
}

//api ending point to rename a file 
export async function renameaFileApi(req,res){
    const fileId = req.params.id;
    const rename = req.body;

    if(!fileId || !rename){
        return res.status(400).send({
            success: false,
            message: 'name and file id is required',
            
        });
    }

    try {
        const renamedFile = await FileModel.findByIdAndUpdate(
            fileId, {name: rename}, { new: true}
        );

        if(!renamedFile){
            return res.status(400).send({
                success: false,
                message: 'failed to rename a file name',
                
            });
        }

        res.status(201).send({
            success: true,
            message: 'successfully changed the file name',
            renamedFile
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'rename a file api failed',
            error
        })
    }
}

//api ending point to delete a file 
export async function deleteaFileApi(req,res){
    const fileId = req.params.id;
    if(!fileId){
        return res.status(400).send({
            success: false,
            message: 'file id is required to delete file',
                
        });
    }

    try {
        
        //find by id and delete
        await FileModel.findByIdAndDelete(fileId);

        res.status(201).send({
            success: true,
            message: 'successfully delete a file',
            
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'delete a file api failed',
            error
        })
    }
}

//api ending point to duplicate a file
export async function duplicateaFileApi(req,res){
    const { id } = req.params;

    try {

        // Find the file to duplicate
        const originalFile = await FileModel.findById(id);
        if (!originalFile) {
            return res.status(404).send({ 
                message: 'File not found' 
            });
        }

        // Create a new file with same data
        const duplicatedFile = new FileModel({
            name: `${originalFile.name}_copy`,
            data: originalFile.data,
            contentType: originalFile.contentType,
            fileType: originalFile.fileType,
        
        });

        await duplicatedFile.save();

        res.status(201).send({
            success: false,
            message: 'File duplicated successfully',
            fileId: duplicatedFile._id,
            duplicatedFile
        });

        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'duplicate a file api failed',
            error
        })
    }
}

//api ending point to copy a file 
export async function copyaFileApi(req,res){
    try {
        
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: 'copy a file api failed',
            error
        })
    }
}