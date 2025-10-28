import { Produto } from "../models/Produto.js";

export async function listarProdutos(req, res) {
  try {
    const produtos = await Produto.findAll();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}

export async function criarProduto(req, res) {
  try {
    const produto = await Produto.create(req.body);
    res.status(201).json(produto);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
}
