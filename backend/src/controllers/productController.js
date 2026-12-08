import Product from '../models/Product.js';

export async function getProducts(req, res) {
  try {
    const { search, category, sort, featured } = req.query;
    const filter = {};
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.featured = true;
    if (search) filter.$or = [{ name: { $regex: search, $options: 'i' } }, { description: { $regex: search, $options: 'i' } }];
    const sortMap = { priceLow: { price: 1 }, priceHigh: { price: -1 }, newest: { createdAt: -1 }, rating: { rating: -1 } };
    const products = await Product.find(filter).sort(sortMap[sort] || { featured: -1, createdAt: -1 });
    res.json({ count: products.length, products });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function getProduct(req, res) {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ product });
}

export async function createProduct(req, res) {
  try { const product = await Product.create(req.body); res.status(201).json({ product }); }
  catch (error) { res.status(400).json({ message: error.message }); }
}

export async function updateProduct(req, res) {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (error) { res.status(400).json({ message: error.message }); }
}

export async function deleteProduct(req, res) {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted successfully' });
}
