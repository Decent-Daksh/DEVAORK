const {Schema, model} = require('mongoose');

const orderSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    orderDate: { type: Date, default: Date.now },
    totalAmount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], 
        default: 'Pending' 
    },
    paymentMethod: { type: String },
    shippingAddress: { type: String },
    billingAddress: { type: String },
    // notes for special message like deliver after 5pm or deliver direct at my home
    notes: { type: String },
    items: [
        {
            productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true }
        }
    ]
});

module.exports = model('Order', orderSchema);
