import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';

const data = [
  ['Classic Cotton T-Shirt','Clothing',699,999,'photo-1521572163474-6864f9cf17ab'],['Everyday Hoodie','Clothing',1499,1999,'photo-1556821840-3a63f95609a7'],['Slim Fit Denim Jeans','Clothing',1899,2499,'photo-1542272604-787c3835535d'],['Floral Summer Dress','Clothing',2199,2999,'photo-1515372039744-b8f02a3ae446'],['Casual Linen Shirt','Clothing',1299,1699,'photo-1598033129183-c4f50c736f10'],['Running Sneakers','Shoes',2499,3299,'photo-1542291026-7eec264c27ff'],['Classic White Sneakers','Shoes',1999,2699,'photo- sneakers'],['Leather Formal Shoes','Shoes',2999,3999,'photo-1614252369475-531db9fd5c'],
  ['Chronograph Watch','Watches',3499,4999,'photo-1524592094714-0f0654e20314'],['Minimalist Watch','Watches',2799,3699,'photo-1524805444758-089113d48a6d'],['Sport Digital Watch','Watches',1899,2499,'photo-1523275335684-37898b6baf30'],['Aviator Sunglasses','Accessories',999,1499,'photo-1511499767150-a48a237f0083'],['Classic Eyeglasses','Accessories',1299,1799,'photo-151眼镜'],['Leather Handbag','Accessories',2999,3999,'photo-犀'],['Travel Backpack','Accessories',1799,2399,'photo-1553062407-98eeb64c6a62'],['Slim Wallet','Accessories',799,1199,'photo-1627123424574-724758594e93'],
  ['Wireless Headphones','Electronics',2999,3999,'photo-1505740420928-5e560c06d30e'],['Bluetooth Earbuds','Electronics',1799,2499,'photo-1606220945770-b5b6c2c55bf1'],['Smart Watch Pro','Electronics',4999,6999,'photo-1523275335684-37898b6baf30'],['Portable Speaker','Electronics',2299,2999,'photo-1608043152269-423dbba4e7e1'],['Mechanical Keyboard','Electronics',3499,4499,'photo-1511467687858-23d96c32e4ae'],['Wireless Mouse','Electronics',899,1299,'photo-1527814050087-3793815479db'],['HD Webcam','Electronics',2199,2999,'photo- webcam'],['Power Bank 20000mAh','Electronics',1599,2199,'photo-1609091839311-d5365f9ff1c5'],
  ['Hydrating Face Serum','Health & Beauty',899,1199,'photo-1608248543803-ba4f8c70ae0b'],['Daily Moisturizer','Health & Beauty',649,899,'photo-1601049541289-9b1b7bbbfe19'],['Sunscreen SPF 50','Health & Beauty',599,799,'photo-1556228720-195a672e8a03'],['Premium Perfume','Health & Beauty',1999,2699,'photo-1541643600914-78b084683601'],['Hair Care Kit','Health & Beauty',1199,1599,'photo-1527799820374-dcf8d9d4a388'],['Yoga Mat','Sports',999,1399,'photo-1592432678016-e910b452f9a2'],['Gym Water Bottle','Sports',499,699,'photo-1602143407151-7111542de6e8'],['Fitness Dumbbell Set','Sports',2499,3299,'photo-1583454110551-21f2fa2afe61'],
  ['Ceramic Coffee Mug','Home & Living',399,599,'photo-1514228742587-6b1558fcca3d'],['Minimal Table Lamp','Home & Living',1499,1999,'photo-150 flamp'],['Decorative Plant Pot','Home & Living',599,899,'photo-1485955900006-10f4d324d411'],['Soft Cushion Set','Home & Living',899,1299,'photo-1584100936595-c0654b55a2e2'],['Stainless Cookware Set','Home & Living',3299,4299,'photo-1584990347449-a9f5d2a8c1f2'],['LED Desk Light','Electronics',1199,1599,'photo-1507473885765-e6ed057f782c'],['Laptop Sleeve','Accessories',899,1299,'photo-1588872657578-7efd1f1555ed'],['Travel Duffel Bag','Accessories',1699,2299,'photo-1565026057447-bc90a3dceb87'],
  ['Kids Casual Sneakers','Kids',1299,1799,'photo-靴'],['Kids Backpack','Kids',999,1399,'photo- schoolbag'],['Kids Cotton T-Shirt','Kids',499,699,'photo-1503919005314-30d93d07d823'],['Premium Bedsheet Set','Home & Living',1899,2499,'photo-1631049307264-da0ec9d70304'],['Bluetooth Gaming Controller','Electronics',2799,3699,'photo-1593305841991-05c297ba4575'],['Portable SSD 1TB','Electronics',5999,7499,'photo-1597872200969-2b65d56bd16b'],['Leather Belt','Accessories',699,999,'photo-1624222247344-550fb8f6a7'],['Polarized Sports Sunglasses','Accessories',1199,1699,'photo-1473496169904-658ba7c44d8a'],['Premium Polo T-Shirt','Clothing',899,1299,'photo-1586790170083-2f9ceadc732d'],['Canvas Casual Shoes','Shoes',1799,2399,'photo-1525966222134-fcfa99b8ae77']
];

const imageOverrides = {6:'photo-1525966222134-fcfa99b8ae77',12:'photo-1511499767150-a48a237f0083',13:'photo-1584917865442-de89df76afd3',22:'photo- webcam',33:'photo-1507473885765-e6ed057f782c',40:'photo-1525966222134-fcfa99b8ae77',41:'photo-1553062407-98eeb64c6a62'};
const cleanPhoto = (p, i) => (p.includes('photo-') && !/[\s\u0900-\uFFFF]/.test(p) ? p : ['photo-1523275335684-37898b6baf30','photo-1505740420928-5e560c06d30e','photo-1542291026-7eec264c27ff'][i%3]);
await connectDB();
const adminEmail = (process.env.ADMIN_EMAIL || 'admin@flipmart.com').toLowerCase();
let admin = await User.findOne({ email: adminEmail });
if (!admin) {
  admin = await User.create({ name: process.env.ADMIN_NAME || 'Flipmart Admin', email: adminEmail, password: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'ChangeMe123!', 12), role: 'admin' });
  console.log(`Admin created: ${adminEmail}`);
} else { admin.role = 'admin'; await admin.save(); console.log(`Admin already exists: ${adminEmail}`); }
if (await Product.countDocuments() === 0) {
  await Product.insertMany(data.map((p, i) => ({ name:p[0], category:p[1], price:p[2], oldPrice:p[3], image:`https://images.unsplash.com/${cleanPhoto(imageOverrides[i] || p[4],i)}?auto=format&fit=crop&w=800&q=85`, description:`Discover the ${p[0]} at Flipmart. Quality, style and everyday value in one great choice.`, stock:15 + (i%25), featured:i<8, rating:Number((4.1 + (i%9)/10).toFixed(1)) })));
  console.log(`Inserted ${data.length} sample products`);
} else console.log('Products already exist; seed skipped');
await mongoose.disconnect();
