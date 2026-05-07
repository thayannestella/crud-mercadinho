const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    
    if (!name || !description || price === undefined) {
      return res.status(400).json({ message: 'Name, description e price são obrigatórios.' });
    }

    const product = await Product.create({
      name,
      description,
      price,
      user: req.user.id
    });
    
    res.status(201).json({ message: 'Produto criado com sucesso.', product });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar produto.', error: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('user', 'name email').sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar produtos.', error: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('user', 'name email');
    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar produto.', error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });

    // Apenas o criador ou admin pode atualizar
    if (product.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acesso negado. Apenas o criador ou um admin pode editar este produto.' });
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = price;

    await product.save();
    res.status(200).json({ message: 'Produto atualizado com sucesso.', product });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar produto.', error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: 'Produto não encontrado.' });

    // Apenas o criador ou admin pode deletar
    if (product.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acesso negado. Apenas o criador ou um admin pode deletar este produto.' });
    }

    await Product.deleteOne({ _id: product._id });
    res.status(200).json({ message: 'Produto removido com sucesso.' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao remover produto.', error: error.message });
  }
};
