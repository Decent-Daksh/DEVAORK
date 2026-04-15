const {Schema, model} = require('mongoose');

const transactionSchema = new Schema({
    transactionId: { 
        type: String, 
        unique: true, 
        required: true 
    }, // Unique ID from the payment gateway
    orderId: { 
        type: Schema.Types.ObjectId, 
        ref: 'Order', 
        required: true 
    }, // Link to the related order
    userId: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    }, // User who initiated the transaction
    amount: { 
        type: Number, 
        required: true 
    }, // Amount paid in the transaction
    paymentMethod: { 
        type: String, 
        required: true 
    }, // e.g., "Credit Card", "UPI", "Net Banking", etc.
    status: { 
        type: String, 
        enum: ['Pending', 'Success', 'Failed'], 
        default: 'Pending' 
    }, // Current status of the transaction
    paymentGatewayResponse: { 
        type: Object, 
        default: {} 
    }, // Stores the entire response from the payment gateway for reference/debugging
    createdAt: { 
        type: Date, 
        default: Date.now 
    }, // Timestamp when the transaction was initiated
    updatedAt: { 
        type: Date, 
        default: Date.now 
    } // Timestamp when the transaction status was last updated
});

transactionSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = model('Transaction', transactionSchema);
