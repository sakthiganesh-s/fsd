// Example User model
const userSchema = {
  _id: 'ObjectId',
  username: 'string (required)',
  email: 'string (required, unique)',
  password: 'string (required, hashed)',
  createdAt: 'Date'
};

// Example Product model
const productSchema = {
  _id: 'ObjectId',
  name: 'string (required)',
  description: 'string',
  price: 'number (required)',
  imageUrl: 'string',
  stock: 'number',
  createdAt: 'Date'
};

// Example Order model
const orderSchema = {
  _id: 'ObjectId',
  userId: 'ObjectId (ref: User)',
  items: '[{ productId, quantity, price }]',
  totalPrice: 'number',
  status: 'string (pending, completed, cancelled)',
  createdAt: 'Date'
};

module.exports = { userSchema, productSchema, orderSchema };
