export class Order {
    constructor(customer, items, shippingAddress) {
        this.id = this.generateId();
        this.customer = customer;
        this.items = items;
        this.shippingAddress = shippingAddress;
        this.status = 'pending';
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    generateId() {
        return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getSubtotal() {
        return this.getTotal();
    }

    getTax() {
        return this.getSubtotal() * 0.13; // 13% tax
    }

    getShipping() {
        return this.getSubtotal() > 100 ? 0 : 10; // Free shipping over $100
    }

    getFinalTotal() {
        return this.getSubtotal() + this.getTax() + this.getShipping();
    }

    updateStatus(newStatus) {
        const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
        if (validStatuses.includes(newStatus)) {
            this.status = newStatus;
            this.updatedAt = new Date();
            return true;
        }
        return false;
    }

    cancel() {
        return this.updateStatus('cancelled');
    }

    ship() {
        return this.updateStatus('shipped');
    }

    toJSON() {
        return {
            id: this.id,
            customer: this.customer,
            items: this.items,
            shippingAddress: this.shippingAddress,
            status: this.status,
            subtotal: this.getSubtotal(),
            tax: this.getTax(),
            shipping: this.getShipping(),
            total: this.getFinalTotal(),
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

export default Order;