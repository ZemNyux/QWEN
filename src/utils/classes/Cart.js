export class Cart {
    constructor(items = []) {
        this.items = items;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    addItem(product, quantity = 1) {
        const existingItem = this.items.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: product.image || null,
                category: product.category || null
            });
        }

        this.updatedAt = new Date();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.updatedAt = new Date();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.updatedAt = new Date();
            }
        }
    }

    clear() {
        this.items = [];
        this.updatedAt = new Date();
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    isEmpty() {
        return this.items.length === 0;
    }

    toJSON() {
        return {
            items: this.items,
            total: this.getTotal(),
            itemCount: this.getItemCount(),
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }
}

export default Cart;