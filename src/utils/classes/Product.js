// Base Product class
export class Product {
    constructor(id, name, description, price, category, image, stock = 0) {
        if (new.target === Product) {
            throw new TypeError('Cannot instantiate abstract class Product');
        }
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.image = image;
        this.stock = stock;
        this.createdAt = new Date();
    }

    isInStock() {
        return this.stock > 0;
    }

    getFormattedPrice() {
        return `$${this.price.toFixed(2)}`;
    }

    toJSON() {
        return { ...this };
    }
}

// Clothing subclass
export class Clothing extends Product {
    constructor(id, name, description, price, category, image, stock, sizes, colors, material) {
        super(id, name, description, price, category, image, stock);
        this.sizes = sizes;
        this.colors = colors;
        this.material = material;
        this.type = 'clothing';
    }

    isSizeAvailable(size) {
        return this.sizes.includes(size) && this.isInStock();
    }

    getFormattedDetails() {
        return `${this.name} - ${this.material} - Sizes: ${this.sizes.join(', ')}`;
    }
}

// Accessory subclass
export class Accessory extends Product {
    constructor(id, name, description, price, category, image, stock, type, limited = false) {
        super(id, name, description, price, category, image, stock);
        this.accessoryType = type;
        this.limited = limited;
        this.type = 'accessory';
    }

    isLimitedEdition() {
        return this.limited;
    }

    getFormattedDetails() {
        return `${this.name} (${this.accessoryType})${this.limited ? ' - LIMITED' : ''}`;
    }
}

// Digital product for tracks
export class DigitalTrack extends Product {
    constructor(id, name, description, price, category, image, audioUrl, duration, album, lyrics) {
        super(id, name, description, price, category, image, Infinity);
        this.audioUrl = audioUrl;
        this.duration = duration;
        this.album = album;
        this.lyrics = lyrics;
        this.type = 'digital';
    }

    isPlayable() {
        return !!this.audioUrl;
    }

    getFormattedDuration() {
        const mins = Math.floor(this.duration / 60);
        const secs = this.duration % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}

export default Product;