const topicoModels = require('../Models/topicoModel.js');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /topico
// DESCRIÇÃO: Lista todos os topico do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const topico = await topicoModels.listarTodos();
    res.status(200).json(topico);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao listar topico',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPoridt (ASSÍNCRONA)
// ROTA: GET /topico/:idt
// ============================================================
async function buscarPoridt(req, res) {
  try {
    const idt = parseInt(req.params.idt);
   
    if (isNaN(idt)) {
      return res.status(400).json({
        mensagem: 'idt inválidto'
      });
    }
   
    const topicos = await topicoModels.buscarPoridt(idt);
   
    if (topicos) {
      res.status(200).json(topicos);
    } else {
      res.status(404).json({
        mensagem: `topicos ${idt} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao buscar topicos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /topico
// ============================================================
async function criar(req, res) {
  try {
    const { disciplina, professor,descricao_topico } = req.body;
   
    // Validtações
    if (!disciplina || !professor || !descricao_topico) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const novotopicos = await topicoModels.criar({
      disciplina,
      professor,
      descricao_topico
    });
   
    res.status(201).json(novotopicos);
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao criar topico',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /topico/:idt
// ============================================================
async function atualizar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    const { disciplina, professor, descricao_topico } = req.body;
   
    if (isNaN(idt)) {
      return res.status(400).json({
        mensagem: 'idt inválidto'
      });
    }
   
    if (!disciplina || !professor || !descricao_topico) {
      return res.status(400).json({
        mensagem: 'Todos os campos são obrigatórios'
      });
    }
   
    const topicosAtualizado = await topicoModels.atualizar(idt, {
      disciplina,
      professor,
      descricao_topico
    });
   
    if (topicosAtualizado) {
      res.status(200).json(topicosAtualizado);
    } else {
      res.status(404).json({
        mensagem: `topicos ${idt} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao atualizar topicos',
      erro: erro.message
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /topico/:idt
// ============================================================
async function deletar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
   
    if (isNaN(idt)) {
      return res.status(400).json({
        mensagem: 'idt inválidto'
      });
    }
   
    const deletado = await topicoModels.deletar(idt);
   
    if (deletado) {
      res.status(200).json({
        mensagem: `topicos ${idt} removidto com sucesso`
      });
    } else {
      res.status(404).json({
        mensagem: `topicos ${idt} não encontrado`
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: 'Erro ao deletar topicos',
      erro: erro.message
    });
  }
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPoridt,
  criar,
  atualizar,
  deletar,
};