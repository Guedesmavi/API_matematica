const questaoModels = require('../Models/questaoModel.js');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /questao
// DESCRIÇÃO: Lista todos os questao do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const questao = await questaoModels.listarTodos();
    res.status(200).json(questao);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar questão',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPoridc (ASSÍNCRONA)
// ROTA: GET /questao/:idc
// ============================================================
async function buscarPoridc(req, res) {
  try {
    const idc = parseInt(req.params.idc);
   
    if (isNaN(idc)) {
      return res.status(400).json({        mensagem: 'idc inválido'  
      });
    }
   
    const questoes = await questaoModels.buscarPoridc(idc);
   
    if (questoes) {
      res.status(200).json(questoes);
    } else {
      res.status(404).json({
        mensagem: `questões ${idc} não encontradas`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar questoes',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /questao
// ============================================================
async function criar(req, res) {
  try {
    const { topicoid, enunciado,resposta,link_bib,dtinclusao} = req.body;
   
    // Validações
    if (!topicoid || !enunciado || !resposta || !link_bib || !dtinclusao) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novoquestoes = await questaoModels.criar({
      topicoid,
      enunciado,
      resposta,
      link_bib,
      dtinclusao
    });
   
    res.status(201).json(novoquestoes);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar questao',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /questao/:idc
// ============================================================
async function atualizar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    const { topicoid, enunciado, resposta, link_bib, dtinclusao } = req.body;
   
    if (isNaN(idc)) {
      return res.status(400).json({
        mensagem: 'idc inválidco'
      });
    }
   
    if (!topicoid || !enunciado || !resposta || !link_bib || !dtinclusao) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const questoesAtualizado = await questaoModels.atualizar(idc, {
      topicoid,
      enunciado,
      resposta,
      link_bib,
      dtinclusao
    });
   
    if (questoesAtualizado) {
      res.status(200).json(questoesAtualizado);
    } else {
      res.status(404).json({
        mensagem: `questoes ${idc} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar questoes',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /questao/:idc
// ============================================================
async function deletar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
   
    if (isNaN(idc)) {
      return res.status(400).json({
        mensagem: 'idc inválidco'
      });
    }
   
    const deletado = await questaoModels.deletar(idc);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `questao ${idc} removido com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `questao ${idc} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar questoes',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPoridc,
  criar,
  atualizar,
  deletar,
};