
import React, { useEffect, useState, createContext, useContext, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import JoinUs from './components/JoinUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Service, CartItem, ServicePackage, DeliveryOption } from './types';
import { ArrowLeftIcon, CheckBadgeIcon, CreditCardIcon, MinusIcon, PlusIcon, TrashIcon, TruckIcon, PayPalIcon, GooglePayIcon } from './components/icons';


// =================================================================
// 1. THEME CONTEXT
// =================================================================
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        return savedTheme;
      }
      return 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

// =================================================================
// 2. CART CONTEXT
// =================================================================
interface CartContextType {
    cartItems: CartItem[];
    addToCart: (service: Service, pack: ServicePackage) => void;
    removeFromCart: (cartId: string) => void;
    updateQuantity: (cartId: string, quantity: number) => void;
    clearCart: () => void;
    cartTotal: number;
}

const CartContext = createContext<CartContextType>({
    cartItems: [],
    addToCart: () => {},
    removeFromCart: () => {},
    updateQuantity: () => {},
    clearCart: () => {},
    cartTotal: 0,
});

export const useCart = () => useContext(CartContext);

const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const addToCart = (service: Service, pack: ServicePackage) => {
        setCartItems(prevItems => {
            const cartId = `${service.id}-${pack.name}`;
            const existingItem = prevItems.find(item => item.cartId === cartId);
            if (existingItem) {
                return prevItems.map(item =>
                    item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevItems, { ...service, selectedPackage: pack, quantity: 1, cartId }];
        });
    };

    const removeFromCart = (cartId: string) => {
        setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
    };
    
    const updateQuantity = (cartId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(cartId);
            return;
        }
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.cartId === cartId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartTotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.selectedPackage.price * item.quantity, 0);
    }, [cartItems]);

    const value = { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};


// =================================================================
// 3. PAGE COMPONENTS
// =================================================================
type SetView = (view: 'main' | 'checkout' | 'confirmation') => void;

const AppContent: React.FC<{ setView: SetView }> = ({ setView }) => {
  useEffect(() => {
    const handleSmoothScroll = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!anchor) return;
      
      const href = anchor.getAttribute('href');
      if (href === '#') {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      
      const targetElement = document.querySelector(href as string);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => {
      document.removeEventListener('click', handleSmoothScroll);
    };
  }, []);

  return (
    <div className="bg-background dark:bg-dark-background font-sans text-text-primary dark:text-dark-text-primary antialiased transition-colors duration-300">
      <Header setView={setView} />
      <main>
        <Hero />
        <Services />
        <Projects />
        <JoinUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

const deliveryOptions: DeliveryOption[] = [
    { id: 'standard', name: 'Standard', duration: '5-7 business days', price: 0 },
    { id: 'express', name: 'Express', duration: '2-3 business days', price: 150 },
    { id: 'priority', name: 'Priority', duration: 'Next business day', price: 350 },
];

const TAX_RATE = 0.08; // 8%

const Checkout: React.FC<{ setView: SetView }> = ({ setView }) => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [selectedDeliveryOption, setSelectedDeliveryOption] = useState<DeliveryOption>(deliveryOptions[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically process payment
        clearCart();
        setView('confirmation');
    };

    const subtotal = cartTotal;
    const deliveryFee = selectedDeliveryOption.price;
    const taxAmount = subtotal * TAX_RATE;
    const finalTotal = subtotal + deliveryFee + taxAmount;

    return (
        <div className="bg-background dark:bg-dark-background min-h-screen font-sans text-text-primary dark:text-dark-text-primary antialiased">
            <Header setView={setView} />
            <main className="container mx-auto px-6 py-12">
                <button onClick={() => setView('main')} className="flex items-center gap-2 text-text-secondary dark:text-dark-text-secondary hover:text-primary dark:hover:text-primary transition-colors duration-300 mb-8">
                    <ArrowLeftIcon className="w-5 h-5" />
                    Back to Services
                </button>

                <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary mb-8">Checkout</h1>
                
                {cartItems.length === 0 ? (
                    <div className="text-center py-20 bg-surface dark:bg-dark-surface rounded-lg">
                        <h2 className="text-2xl font-bold">Your cart is empty</h2>
                        <p className="text-text-secondary dark:text-dark-text-secondary mt-2">Add some services to get started.</p>
                        <button onClick={() => setView('main')} className="mt-6 bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105">
                            Browse Services
                        </button>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                            {/* Order Summary */}
                            <div>
                                <h2 className="text-xl font-bold border-b border-border dark:border-dark-border pb-4 mb-4">Order Summary</h2>
                                <div className="space-y-4">
                                    {cartItems.map(item => (
                                        <div key={item.cartId} className="flex items-center justify-between p-4 bg-surface dark:bg-dark-surface rounded-lg">
                                            <div>
                                                <h3 className="font-bold">{item.title}</h3>
                                                <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                                    <span className="font-semibold text-primary">{item.selectedPackage.name}</span> Package - ${item.selectedPackage.price.toLocaleString()}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center border border-border dark:border-dark-border rounded-md">
                                                    <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)} className="p-2 hover:bg-background dark:hover:bg-dark-background"><MinusIcon className="w-4 h-4" /></button>
                                                    <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)} className="p-2 hover:bg-background dark:hover:bg-dark-background"><PlusIcon className="w-4 h-4" /></button>
                                                </div>
                                                <p className="font-bold w-24 text-right">${(item.selectedPackage.price * item.quantity).toLocaleString()}</p>
                                                <button onClick={() => removeFromCart(item.cartId)} className="text-text-secondary hover:text-red-500"><TrashIcon className="w-5 h-5" /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                             {/* Delivery Method */}
                            <div>
                                <h2 className="text-xl font-bold border-b border-border dark:border-dark-border pb-4 mb-4">Delivery Method</h2>
                                <div className="grid md:grid-cols-3 gap-4">
                                    {deliveryOptions.map(option => (
                                        <button 
                                            key={option.id}
                                            onClick={() => setSelectedDeliveryOption(option)}
                                            className={`p-4 border rounded-lg text-left transition-all duration-300 ${selectedDeliveryOption.id === option.id ? 'border-primary bg-primary/5 ring-2 ring-primary' : 'border-border dark:border-dark-border hover:border-primary/50'}`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <h3 className="font-bold">{option.name}</h3>
                                                <TruckIcon className="w-6 h-6 text-primary" />
                                            </div>
                                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary mt-1">{option.duration}</p>
                                            <p className="text-lg font-semibold mt-2">${option.price.toLocaleString()}</p>
                                        </button>
                                    ))}
                                </div>
                           </div>
                        </div>

                        {/* Checkout Form */}
                        <div className="lg:col-span-1">
                             <div className="bg-surface dark:bg-dark-surface rounded-lg p-6 sticky top-24">
                                <h2 className="text-xl font-bold border-b border-border dark:border-dark-border pb-4 mb-4">Complete Your Order</h2>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                                        <input type="text" id="name" required className="w-full mt-1 bg-background dark:bg-dark-background border border-border dark:border-dark-border rounded-md p-2 focus:ring-primary focus:border-primary transition" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                                        <input type="email" id="email" required className="w-full mt-1 bg-background dark:bg-dark-background border border-border dark:border-dark-border rounded-md p-2 focus:ring-primary focus:border-primary transition" />
                                    </div>
                                    <div className="pt-4 space-y-2 border-t border-border dark:border-dark-border">
                                        <div className="flex justify-between text-text-secondary dark:text-dark-text-secondary">
                                            <span>Subtotal</span>
                                            <span>${subtotal.toLocaleString()}</span>
                                        </div>
                                         <div className="flex justify-between text-text-secondary dark:text-dark-text-secondary">
                                            <span>Delivery</span>
                                            <span>${deliveryFee.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-text-secondary dark:text-dark-text-secondary">
                                            <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
                                            <span>${taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                        <div className="flex justify-between font-black text-xl text-primary pt-2 mt-2 border-t border-border dark:border-dark-border">
                                            <span>Total</span>
                                            <span>${finalTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>
                                    <div className="pt-4">
                                        <h3 className="text-sm font-medium mb-2 text-center">Payment Method</h3>
                                        <div className="grid grid-cols-3 gap-2">
                                            <button type="button" title="Pay with Card" onClick={() => setPaymentMethod('card')} className={`flex items-center justify-center p-3 border rounded-lg transition-all duration-300 ${paymentMethod === 'card' ? 'border-primary bg-primary/5 ring-2 ring-primary' : 'border-border dark:border-dark-border hover:border-primary/50'}`}>
                                                <CreditCardIcon className="w-8 h-8"/>
                                                <span className="sr-only">Card</span>
                                            </button>
                                            <button type="button" title="Pay with PayPal" onClick={() => setPaymentMethod('paypal')} className={`flex items-center justify-center p-3 border rounded-lg transition-all duration-300 ${paymentMethod === 'paypal' ? 'border-primary bg-primary/5 ring-2 ring-primary' : 'border-border dark:border-dark-border hover:border-primary/50'}`}>
                                                <PayPalIcon className="w-8 h-8" />
                                                <span className="sr-only">PayPal</span>
                                            </button>
                                            <button type="button" title="Pay with Google Pay" onClick={() => setPaymentMethod('googlepay')} className={`flex items-center justify-center p-3 border rounded-lg transition-all duration-300 ${paymentMethod === 'googlepay' ? 'border-primary bg-primary/5 ring-2 ring-primary' : 'border-border dark:border-dark-border hover:border-primary/50'}`}>
                                                <GooglePayIcon className="w-8 h-8" />
                                                <span className="sr-only">Google Pay</span>
                                            </button>
                                        </div>
                                    </div>
                                    <button type="submit" className="w-full mt-4 bg-primary text-white dark:text-dark-background font-semibold py-3 rounded-md hover:bg-primary-hover transition-colors duration-300">
                                        Place Order
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

const OrderConfirmation: React.FC<{ setView: SetView }> = ({ setView }) => {
    return (
         <div className="bg-background dark:bg-dark-background min-h-screen font-sans text-text-primary dark:text-dark-text-primary antialiased">
            <Header setView={setView} />
            <main className="container mx-auto px-6 py-20 flex items-center justify-center">
                <div className="text-center bg-surface dark:bg-dark-surface p-12 rounded-lg shadow-xl max-w-2xl">
                    <CheckBadgeIcon className="w-20 h-20 text-green-500 mx-auto mb-6"/>
                    <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-text-primary dark:text-dark-text-primary mb-4">Thank You!</h1>
                    <p className="text-lg text-text-secondary dark:text-dark-text-secondary mb-8">Your order has been placed successfully. We will be in touch shortly to discuss the next steps for your project.</p>
                    <button onClick={() => setView('main')} className="bg-primary text-white dark:text-dark-background font-semibold px-8 py-3 rounded-md hover:bg-primary-hover transition-all duration-300 transform hover:scale-105">
                        Continue Browsing
                    </button>
                </div>
            </main>
        </div>
    );
};


// =================================================================
// 4. MAIN APP
// =================================================================
const App: React.FC = () => {
  const [view, setView] = useState<'main' | 'checkout' | 'confirmation'>('main');

  const renderView = () => {
    switch(view) {
        case 'checkout':
            return <Checkout setView={setView} />;
        case 'confirmation':
            return <OrderConfirmation setView={setView} />;
        case 'main':
        default:
            return <AppContent setView={setView} />;
    }
  }

  return (
    <ThemeProvider>
        <CartProvider>
            {renderView()}
        </CartProvider>
    </ThemeProvider>
  );
}

export default App;
