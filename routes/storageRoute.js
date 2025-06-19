import express from "express";
import { getTotalDocsSizeApi, getTotalImageSizeApi, getTotalPdfSizeApi, getTotalStorageApi } from "../controllers/storageController.js";


const storageRouter = express.Router();

storageRouter.get("/total", getTotalStorageApi);
storageRouter.get("/images", getTotalImageSizeApi);
storageRouter.get("/pdfs", getTotalPdfSizeApi);
storageRouter.get("/docs", getTotalDocsSizeApi);


export default storageRouter;