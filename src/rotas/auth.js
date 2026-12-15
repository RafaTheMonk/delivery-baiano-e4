import { Router } from "express";
import * as authController from "../controllers/authController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { autorizar } from "../middlewares/autorizar.js";
import { validarCadastro, validarLogin } from "../middlewares/validar.js";

const rotas = Router();

rotas.post("/auth/cadastro", validarCadastro, authController.cadastrar);
rotas.post("/auth/login", validarLogin, authController.entrar);
rotas.get("/auth/eu", autenticar, authController.eu);
rotas.delete("/auth/conta", autenticar, autorizar("cliente"), authController.excluirConta);

export default rotas;
