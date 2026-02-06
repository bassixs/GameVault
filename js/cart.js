// Cart Module
class Cart {
    constructor() {
        this.items = this.loadFromStorage();
        this.listeners = [];
    }

    loadFromStorage() {
        const saved = localStorage.getItem('gameStoreCart');
        return saved ? JSON.parse(saved) : [];
    }

    saveToStorage() {
        localStorage.setItem('gameStoreCart', JSON.stringify(this.items));
    }

    addItem(game) {
        const existing = this.items.find(item => item.id === game.id);
        if (!existing) {
            this.items.push({ ...game, quantity: 1 });
            this.saveToStorage();
            this.notifyListeners();
            return true;
        }
        return false;
    }

    removeItem(gameId) {
        this.items = this.items.filter(item => item.id !== gameId);
        this.saveToStorage();
        this.notifyListeners();
    }

    clearCart() {
        this.items = [];
        this.saveToStorage();
        this.notifyListeners();
    }

    getItems() {
        return this.items;
    }

    getCount() {
        return this.items.length;
    }

    getTotal() {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    hasItem(gameId) {
        return this.items.some(item => item.id === gameId);
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener(this.items));
    }

    checkout() {
        // Заглушка оформления заказа
        const total = this.getTotal();
        const count = this.getCount();

        if (count === 0) {
            return { success: false, message: 'Корзина пуста' };
        }

        // Имитация успешного заказа
        const orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
        this.clearCart();

        return {
            success: true,
            orderId: orderId,
            message: `Заказ #${orderId} успешно оформлен!\nСумма: $${total.toFixed(2)}\nКоличество игр: ${count}\n\nКлючи будут отправлены в течение 15 минут.`
        };
    }
}

// Singleton instance
const cart = new Cart();

export { cart };
