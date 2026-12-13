import React, { useState, createContext, useEffect, lazy, Suspense } from 'react';
import { Product, CartItem, UserContextType, RequestReport, Activity } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import CursorFollower from './components/CursorFollower';
import AIChat from './components/AIChat';
import { ShoppingBag, X } from './components/Icons';

const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const Services = lazy(() => import('./pages/Services'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Dashboard = lazy(() => import('./pages/Dashboard'));

export const UserContext = createContext<UserContextType | undefined>(undefined);

type TabType = 'home' | 'shop' | 'services' | 'checkout' | 'dashboard';

const storageKeyRequests = 'gel_requests';
const storageKeyTheme = 'gel_theme';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [history, setHistory] = useState<TabType[]>(['home']);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(storageKeyTheme);
      if (stored === 'dark') return true;
      if (stored === 'light') return false;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) return true;
    } catch {
      // ignore
    }
    return false;
  });

  // Admin State
  const [requests, setRequests] = useState<RequestReport[]>(() => {
    const saved = localStorage.getItem(storageKeyRequests);
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return parsed.map((r: any) => ({ ...r, timestamp: new Date(r.timestamp) }));
    } catch {
      return [];
    }
  });
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    try {
      localStorage.setItem(storageKeyTheme, isDarkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDarkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKeyRequests, JSON.stringify(requests));
    } catch {
      // ignore
    }
  }, [requests]);

  const addActivity = (type: string, description: string) => {
    const newActivity: Activity = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      description,
      timestamp: new Date()
    };
    setActivities(prev => [newActivity, ...prev].slice(0, 50));
  };

  const addRequest = (req: Omit<RequestReport, 'id' | 'timestamp'>) => {
    const newRequest: RequestReport = {
      ...req,
      id: Date.now(),
      timestamp: new Date()
    };
    setRequests(prev => [newRequest, ...prev]);
    const activityDesc = req.category === 'Showroom Visit' 
      ? `New Showroom Visit Booking from ${req.customerName}`
      : `New ${req.isEmergency ? 'EMERGENCY ' : ''}${req.category || req.type} from ${req.customerName}`;
    
    addActivity('REQUEST', activityDesc);
  };

  const navigate = (tab: TabType, pushToHistory = true) => {
    if (tab === activeTab) return;
    if (pushToHistory) {
      setHistory(prev => [...prev, tab]);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    addActivity('NAVIGATION', `Viewed ${tab} page`);
  };

  const goBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop(); 
      const previousTab = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setActiveTab(previousTab);
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      navigate('home');
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setShowCartDrawer(true);
    addActivity('CART', `Added ${product.name} to cart`);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  const renderContent = () => {
    const commonProps = { onBack: goBack, canBack: history.length > 1 };
    switch (activeTab) {
      case 'home':
        return <Home onNavigate={navigate} onAddRequest={addRequest} />;
      case 'shop':
        return (
          <Shop
            onAddToCart={addToCart}
            onAddRequest={addRequest}
            onNavigate={navigate}
            {...commonProps}
          />
        );
      case 'services':
        return (
          <Services
            onNavigate={navigate}
            onAddRequest={addRequest}
            onBack={goBack}
            canBack={history.length > 1}
          />
        );
      case 'checkout':
        return (
          <Checkout
            cart={cart}
            onClearCart={clearCart}
            onNavigate={navigate}
            onAddRequest={addRequest}
            {...commonProps}
          />
        );
      case 'dashboard':
        return <Dashboard requests={requests} activities={activities} {...commonProps} />;
      default:
        return <Home onNavigate={navigate} onAddRequest={addRequest} />;
    }
  };

  const mainCurrency = cart.length > 0 ? cart[0].currency : 'MWK';

  return (
    <UserContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      <div className="min-h-screen bg-[var(--page)] text-[var(--text)] transition-colors duration-300">
        <CursorFollower />
        <Header
          activeTab={activeTab}
          onNavigate={navigate}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          onShowCart={() => setShowCartDrawer(true)}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <main id="main" className="pt-[72px] sm:pt-[76px]">
          <div key={activeTab} className="page-enter relative">
            <Suspense fallback={<div className="min-h-[40vh]" role="status" aria-label="Loading page" />}>
              {renderContent()}
            </Suspense>
          </div>
        </main>

        <Footer onNavigate={navigate} />

        {activeTab !== 'dashboard' ? <WhatsAppButton /> : null}
        {activeTab !== 'dashboard' ? <AIChat /> : null}

        {showCartDrawer ? (
          <div className="fixed inset-0 z-[90] overflow-hidden">
            <button
              type="button"
              className="absolute inset-0 bg-[rgba(6,6,8,0.68)]"
              aria-label="Close cart"
              onClick={() => setShowCartDrawer(false)}
            />
            <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-hairline bg-[var(--surface)] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">Quote list</p>
                  <h2 className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-body">
                    Selected systems
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCartDrawer(false)}
                  className="btn btn-ghost btn-icon btn-sm"
                  aria-label="Close cart"
                >
                  <X />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto px-5 py-4">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag className="h-6 w-6 muted-2" />
                    <p className="mt-3 text-sm font-semibold text-body">Your quote list is empty.</p>
                    <p className="mt-1 text-[12px] muted">
                      Add products from the catalogue to build a quote.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-3 rounded-xl border border-hairline bg-[var(--surface-2)] p-3"
                      >
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="max-h-12 max-w-12 object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-body">{item.name}</p>
                          <p className="text-[11px] muted-2">
                            {item.btu.toLocaleString('en-US')} BTU · {item.currency}{' '}
                            {item.price.toLocaleString('en-US')}
                          </p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="btn btn-ghost btn-icon btn-sm h-7 w-7"
                              >
                                -
                              </button>
                              <span className="w-6 text-center text-[12px] font-semibold text-body">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="btn btn-ghost btn-icon btn-sm h-7 w-7"
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="text-[10px] font-bold uppercase tracking-[0.12em] text-brand"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-hairline px-5 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] muted-2">
                    Items
                  </span>
                  <span className="text-sm font-semibold text-body">{cart.length}</span>
                </div>
                <button
                  disabled={cart.length === 0}
                  onClick={() => {
                    navigate('checkout');
                    setShowCartDrawer(false);
                  }}
                  className="btn btn-primary mt-3 w-full"
                >
                  Continue to request
                </button>
              </div>
            </aside>
          </div>
        ) : null}
      </div>
    </UserContext.Provider>
  );
};

export default App;
