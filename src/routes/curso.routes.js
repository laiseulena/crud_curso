import cursoController from "../controller/curso.controller.js";
import {Router} from "express";

const cursoRouter = Router();

cursoRouter.post("/cursos", cursoController.createCursoController);

cursoRouter.get("/cursos", cursoController.readAllCursoController);

cursoRouter.put("/cursos/:id", cursoController.updateCursoController);

cursoRouter.delete("/cursos/:id", cursoController.deleteCursoController);

export default cursoRouter;