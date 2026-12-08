import Order from '../models/Order.js';
import Product from '../models/Product.js';

export async function createOrder(req, res) {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    if (!items?.length || !shippingAddress?.fullName || !shippingAddress?.phone || !shippingAddress?.address) return res.status(400).json({ message: 'Cart and complete shipping address are required' });
    let total = 0;
    const orderItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'A product in your cart no longer exists' });
      if (product.stock < item.quantity) return res.status(400).json({ message: `${product.name} has only ${product.stock} items in stock` });
      total += product.price * item.quantity;
      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, quantity: item.quantity });
    }
    for (const item of orderItems) await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, paymentMethod: paymentMethod || 'Cash on Delivery', totalAmount: total });
    res.status(201).json({ order });
  } catch (error) { res.status(500).json({ message: error.message }); }
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
}

export async function allOrders(req, res) {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json({ orders });
}

export async function updateOrderStatus(req, res) {
  const allowed = ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' });
  const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ order });
}
