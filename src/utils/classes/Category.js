export class Category {
    constructor(id, name, description = '', slug = '') {
        this.id = id;
        this.name = name;
        this.description = description;
        this.slug = slug || name.toLowerCase().replace(/\s+/g, '-');
        this.products = [];
        this.createdAt = new Date();
    }

    addProduct(product) {
        if (!this.products.find(p => p.id === product.id)) {
            this.products.push(product);
        }
    }

    removeProduct(productId) {
        this.products = this.products.filter(p => p.id !== productId);
    }

    getProductCount() {
        return this.products.length;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            slug: this.slug,
            productCount: this.getProductCount(),
            createdAt: this.createdAt
        };
    }
}

// Predefined categories for City Morgue merch
export const CATEGORIES = {
    CLOTHING: new Category('clothing', 'Одежда', 'Футболки, худи, кепки'),
    MUSIC: new Category('music', 'Музыка', 'Винил, CD, кассеты'),
    ACCESSORIES: new Category('accessories', 'Аксессуары', 'Постеры, стикеры, значки'),
    LIMITED: new Category('limited', 'Limited Edition', 'Ограниченные издания')
};

export default Category;