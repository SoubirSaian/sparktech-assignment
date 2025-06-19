import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
    name: { 
        type: String 
    },
    data: { 
        type: Buffer 
    },
    contentType: {
        type: String 
    },
    fileType:{
        type: String
    },
    favourite: {
        type: Boolean,
        default: false
    },
    uploadedAt: { 
        type: Date,
        default: Date.now() 
    }
});



const FileModel = mongoose.models.File || mongoose.model("File",fileSchema);

export default FileModel;