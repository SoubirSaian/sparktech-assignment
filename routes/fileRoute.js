import express from "express";
import multer from "multer";
import { addDocsFileApi, addImageApi, addPdfFileApi } from "../controllers/fileController.js";

const fileRouter = express.Router();

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only images, PDFs, and DOC/DOCX files are allowed'));
  }
};

const upload = multer({ storage, fileFilter });

fileRouter.post("/add-image",upload.single('file') ,addImageApi);
fileRouter.post("/add-pdf", upload.single('file') ,addPdfFileApi);
fileRouter.post("/add-docs", upload.single('file'), addDocsFileApi);

export default fileRouter;