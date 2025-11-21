export const APP_CONFIG = {
  name: 'Nashtto',
  tagline: 'Pure vegetarian food delivered fresh to your doorstep',
  currency: 'INR',
  currencySymbol: '₹',
  taxRate: 0.05,
  defaultImageUrl: 'https://images.unsplash.com/photo-1648192312898-838f9b322f47?w=100',
};

export const MOCK_OTP = '123456';

export const VALIDATION_RULES = {
  phoneMinLength: 10,
  phoneMaxLength: 10,
  nameMinLength: 2,
  otpLength: 6,
  passwordMinLength: 6,
};

export const API_CONFIG = {
  baseDelay: 1000,
  shortDelay: 300,
  mediumDelay: 600,
  longDelay: 1500,
};

export const COUPON_CODES = {
  GLOBAL10: { type: 'global', discount: 10, minOrder: 100, description: '10% off on orders above ₹100' },
  REST20: { type: 'restaurant', discount: 20, minOrder: 200, description: '20% off on orders above ₹200' },
  NASHTO40: { type: 'global', discount: 40, minOrder: 500, description: '40% off on orders above ₹500' },
  WELCOME: { type: 'global', discount: 100, minOrder: 500, description: '₹100 off on orders above ₹500' },
};

export const ORDER_STATUS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export const PAYMENT_METHODS = {
  UPI: 'UPI',
  WALLET: 'Wallet',
  COD: 'Cash on Delivery',
  CARD: 'Card',
};

export const SORT_OPTIONS = [
  { label: 'Price: Low to High', key: 'price_low' },
  { label: 'Price: High to Low', key: 'price_high' },
  { label: 'Rating', key: 'rating' },
  { label: 'Distance', key: 'distance' },
];

export const CATEGORIES = [
  { id: 'all', name: 'All', icon: 'grid-outline', iconType: 'ionicons' },
  { id: 'tea', name: 'Tea', icon: 'tea', iconType: 'material' },
  { id: 'coffee', name: 'Coffee', icon: 'coffee', iconType: 'material' },
  { id: 'snacks', name: 'Snacks', icon: 'cookie', iconType: 'material' },
  { id: 'combos', name: 'Combos', icon: 'silverware-fork-knife', iconType: 'material' },
  { id: 'desserts', name: 'Desserts', icon: 'cupcake', iconType: 'material' },
];

export const POPULAR_SEARCHES = [
  'Masala Chai',
  'Filter Coffee',
  'Samosa',
  'Dhokla',
  'Vada',
  'Pakora',
];

export const SPECIAL_OFFERS = [
  { title: 'Free Delivery', subtitle: 'On orders above ₹500' },
  { title: '₹100 Off', subtitle: 'Use code WELCOME' },
  { title: 'Buy 1 Get 1', subtitle: 'On selected items' },
];

export const INFO_FEATURES = [
  { icon: '✓', text: '100% Vegetarian' },
  { icon: '✓', text: 'Fresh & Healthy' },
  { icon: '✓', text: 'Fast Delivery' },
];

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  AUTH_FAILED: 'Authentication failed. Please try again.',
  INVALID_INPUT: 'Please check your input and try again.',
  CART_EMPTY: 'Your cart is empty',
  NO_ADDRESS: 'Please add a delivery address',
};

export const SUCCESS_MESSAGES = {
  ITEM_ADDED: 'Item added to cart',
  ITEM_REMOVED: 'Item removed from cart',
  ORDER_PLACED: 'Order placed successfully',
  PAYMENT_SUCCESS: 'Payment successful',
  ADDRESS_ADDED: 'Address added successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
};
