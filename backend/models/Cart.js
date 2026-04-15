const {Schema, model} = require('mongoose');

const cartSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    items: [
        {
            productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true, default: 1 },
            addedAt: { type: Date, default: Date.now }
        }
    ]
});

module.exports = model('Cart', cartSchema);
