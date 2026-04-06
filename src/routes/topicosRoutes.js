// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const topicosController = require('../controllers/topicosControllers');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /topicos - Listar todos os topicos
router.get('/', topicosController.listarTodos);

router.get('/view', topicosController.listarPorView);

// GET /topicos/:idt - Buscar curso específico por idt
router.get('/:idt', topicosController.buscarPoridt);

router.get('/topicos/:topicos', topicosController.buscarPorTopico);

// POST /topicos - Criar novo curso
router.post('/', topicosController.criar);

// PUT /topicos/:idt - Atualizar curso
router.put('/:idt', topicosController.atualizar);

// DELETE /topicos/:idt - Deletar curso
router.delete('/:idt', topicosController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

