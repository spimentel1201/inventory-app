const productModel = require('../models/productModel');
const { deleteImage } = require('../middleware/upload');

const index = async (req, res) => {
  try {
    const productos = await productModel.getAll();
    res.render('index', { productos, success: req.query.success || null });
  } catch (err) {
    console.error('[productController] index:', err);
    res.render('index', { productos: [], success: null });
  }
};

const getCreate = (_req, res) => res.render('create', { error: null });

const postCreate = async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;

  if (!nombre || precio === undefined || stock === undefined) {
    if (req.file) deleteImage(req.file.filename);
    return res.render('create', { error: 'Nombre, precio y stock son obligatorios.' });
  }

  try {
    await productModel.create({
      nombre:      nombre.trim(),
      descripcion: descripcion?.trim() || '',
      precio:      parseFloat(precio),
      stock:       parseInt(stock, 10),
      imagen:      req.file ? req.file.filename : null,
    });
    res.redirect('/?success=Producto creado correctamente');
  } catch (err) {
    console.error('[productController] postCreate:', err);
    if (req.file) deleteImage(req.file.filename);
    res.render('create', { error: 'Error al guardar el producto.' });
  }
};

const getEdit = async (req, res) => {
  try {
    const producto = await productModel.findById(req.params.id);
    if (!producto) return res.redirect('/');
    res.render('edit', { producto, error: null });
  } catch (err) {
    console.error('[productController] getEdit:', err);
    res.redirect('/');
  }
};

const postEdit = async (req, res) => {
  const { nombre, descripcion, precio, stock } = req.body;
  const productoActual = await productModel.findById(req.params.id);

  if (!productoActual) {
    if (req.file) deleteImage(req.file.filename);
    return res.redirect('/');
  }

  if (!nombre || precio === undefined || stock === undefined) {
    if (req.file) deleteImage(req.file.filename);
    return res.render('edit', { producto: productoActual, error: 'Nombre, precio y stock son obligatorios.' });
  }

  try {
    let imagenFinal = productoActual.imagen;

    if (req.file) {
      deleteImage(productoActual.imagen);
      imagenFinal = req.file.filename;
    } else if (req.body.eliminarImagen === '1') {
      deleteImage(productoActual.imagen);
      imagenFinal = null;
    }

    await productModel.update(req.params.id, {
      nombre:      nombre.trim(),
      descripcion: descripcion?.trim() || '',
      precio:      parseFloat(precio),
      stock:       parseInt(stock, 10),
      imagen:      imagenFinal,
    });

    res.redirect('/?success=Producto actualizado correctamente');
  } catch (err) {
    console.error('[productController] postEdit:', err);
    if (req.file) deleteImage(req.file.filename);
    res.redirect('/');
  }
};

const destroy = async (req, res) => {
  try {
    const producto = await productModel.findById(req.params.id);
    if (producto) deleteImage(producto.imagen);
    await productModel.remove(req.params.id);
    res.redirect('/?success=Producto eliminado correctamente');
  } catch (err) {
    console.error('[productController] destroy:', err);
    res.redirect('/');
  }
};

module.exports = { index, getCreate, postCreate, getEdit, postEdit, destroy };
