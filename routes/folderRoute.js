import express from "express";
import { getAllDocsApi, getAllFavouriteFileApi, getAllFileByDateApi, getAllImagesApi, getAllPdfApi } from "../controllers/folderController.js";


const folderRouter = express.Router();

folderRouter.get("/image", getAllImagesApi);
folderRouter.get("/pdf", getAllPdfApi);
folderRouter.get("/docs", getAllDocsApi);
//favourtite route
folderRouter.get("/favourite", getAllFavouriteFileApi);
//calender route
folderRouter("/calender/:date", getAllFileByDateApi);

export default folderRouter;