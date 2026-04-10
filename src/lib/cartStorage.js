const CART_KEY = 'cartItems';

export const normalizeGuestCart = (items = []) => {
  return items
    .map((item) => ({
      id: Number(item.id || item.product_id),
      product_id: Number(item.product_id || item.id),
      name: item.name || 'Item',
      selected_size: String(item.selected_size || item.size || 'ONE_SIZE').trim().toUpperCase(),
      price: Number(item.price) || 0,
      quantity: Math.max(1, Number(item.quantity) || 1)
    }))
    .filter((item) => Number.isInteger(item.product_id) && item.product_id > 0);
};

export const getGuestCart = () => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    return normalizeGuestCart(JSON.parse(raw));
  } catch {
    return [];
  }
};

export const setGuestCart = (items) => {
  const normalized = normalizeGuestCart(items);
  localStorage.setItem(CART_KEY, JSON.stringify(normalized));
  return normalized;
};

export const clearGuestCart = () => {
  localStorage.removeItem(CART_KEY);
};
