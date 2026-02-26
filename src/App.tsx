import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Instagram, Facebook, Phone, MapPin, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, Category } from './types';
import { cn, formatPrice } from './utils';

// --- Components ---

const Navbar = ({ cartCount }: { cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 px-6 py-4"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif font-bold tracking-tighter text-bakery-brown">
          OLD N’ NEW <span className="text-bakery-accent">BAKERY</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium uppercase tracking-widest transition-colors hover:text-bakery-accent",
                location.pathname === link.path ? "text-bakery-accent" : "text-bakery-dark"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/cart" className="relative p-2 hover:text-bakery-accent transition-colors">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-bakery-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-bakery-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bakery-cream border-b border-bakery-brown/10 p-6 md:hidden flex flex-col space-y-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/cart" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-2 text-lg font-serif"
            >
              <ShoppingCart size={20} />
              <span>Cart ({cartCount})</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-bakery-brown text-bakery-cream pt-16 pb-8 px-6">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <h2 className="text-3xl font-serif mb-6">OLD N’ NEW BAKERY</h2>
        <p className="text-bakery-cream/70 max-w-md mb-8">
          Blending traditional recipes passed down through generations with modern baking techniques to bring you the finest breads and pastries.
        </p>
        <div className="flex space-x-4">
          <a href="#" className="p-2 border border-bakery-cream/20 rounded-full hover:bg-bakery-accent transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-2 border border-bakery-cream/20 rounded-full hover:bg-bakery-accent transition-colors">
            <Facebook size={20} />
          </a>
        </div>
      </div>
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Quick Links</h3>
        <ul className="space-y-4 text-bakery-cream/70">
          <li><Link to="/" className="hover:text-bakery-accent">Home</Link></li>
          <li><Link to="/products" className="hover:text-bakery-accent">Products</Link></li>
          <li><Link to="/about" className="hover:text-bakery-accent">About Us</Link></li>
          <li><Link to="/contact" className="hover:text-bakery-accent">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest mb-6">Contact Us</h3>
        <ul className="space-y-4 text-bakery-cream/70">
          <li className="flex items-start space-x-3">
            <MapPin size={18} className="mt-1 shrink-0" />
            <span>Jl. Roti Manis No. 123, Jakarta Selatan</span>
          </li>
          <li className="flex items-center space-x-3">
            <Phone size={18} className="shrink-0" />
            <span>+62 21 1234 5678</span>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-bakery-cream/10 text-center text-sm text-bakery-cream/40">
      &copy; {new Date().getFullYear()} OLD N’ NEW BAKERY. All rights reserved.
    </div>
  </footer>
);

// --- Pages ---

const Home = () => (
  <div className="overflow-hidden">
    {/* Hero Section */}
    <section className="relative h-screen flex items-center px-6">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=2000" 
          alt="Bakery background" 
          className="w-full h-full object-cover brightness-[0.7]"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <span className="text-bakery-accent uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Est. 1985</span>
          <h1 className="text-6xl md:text-8xl font-serif leading-tight mb-8">
            Tradition Meets <br />
            <span className="italic">Modern Taste</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 font-light leading-relaxed">
            Experience the warmth of artisanal baking. Every loaf tells a story of heritage and innovation.
          </p>
          <Link 
            to="/products" 
            className="inline-flex items-center space-x-3 bg-bakery-accent text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-brown transition-all group"
          >
            <span>Explore Our Bakery</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Featured Categories */}
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Specialties</h2>
          <div className="w-24 h-1 bg-bakery-accent mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.filter(c => c !== 'All').map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer"
            >
              <img 
                src={`https://picsum.photos/seed/${cat}/600/800`} 
                alt={cat} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-dark/80 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-serif text-white mb-2">{cat}</h3>
                <Link to={`/products?category=${cat}`} className="text-bakery-accent text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  View Collection
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Philosophy Preview */}
    <section className="py-24 px-6 bg-bakery-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000" 
              alt="Baking process" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 border-8 border-white rounded-2xl overflow-hidden hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=500" 
              alt="Fresh bread" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div>
          <span className="text-bakery-accent uppercase tracking-widest font-bold text-sm mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">The Art of Balancing Old & New</h2>
          <p className="text-lg text-bakery-dark/70 mb-8 leading-relaxed">
            At OLD N’ NEW BAKERY, we believe that the best flavors come from respecting the past while embracing the future. Our sourdough starter has been alive for over 30 years, yet we use state-of-the-art ovens to ensure perfect consistency in every bake.
          </p>
          <Link to="/about" className="text-bakery-brown font-bold border-b-2 border-bakery-accent pb-1 hover:text-bakery-accent transition-colors">
            Read Our Full Story
          </Link>
        </div>
      </div>
    </section>
  </div>
);

const Products = ({ addToCart }: { addToCart: (p: Product) => void }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category') as Category;
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    }
  }, [location]);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-serif mb-6">Our Collection</h1>
        <p className="text-bakery-dark/60 max-w-xl mx-auto">
          From daily staples to celebration centerpieces, discover our range of handcrafted delights.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as Category)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                selectedCategory === cat 
                  ? "bg-bakery-brown text-white" 
                  : "bg-white text-bakery-dark hover:bg-bakery-cream border border-bakery-brown/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-bakery-dark/30" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20 transition-all"
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <motion.div
            layout
            key={product.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-bakery-brown">
                  {product.category}
                </span>
              </div>
            </Link>
            <div className="p-6">
              <Link to={`/product/${product.id}`}>
                <h3 className="text-xl font-serif mb-2 group-hover:text-bakery-accent transition-colors">{product.name}</h3>
              </Link>
              <p className="text-bakery-accent font-bold mb-4">{formatPrice(product.price)}</p>
              <button
                onClick={() => addToCart(product)}
                className="w-full py-3 bg-bakery-cream text-bakery-brown rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent hover:text-white transition-all"
              >
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-24">
          <p className="text-bakery-dark/40 text-lg">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

const ProductDetail = ({ addToCart }: { addToCart: (p: Product) => void }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return <div className="pt-32 text-center">Product not found.</div>;

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-square rounded-3xl overflow-hidden"
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <span className="text-bakery-accent uppercase tracking-widest font-bold text-sm mb-4 block">{product.category}</span>
          <h1 className="text-5xl font-serif mb-6">{product.name}</h1>
          <p className="text-3xl font-serif text-bakery-brown mb-8">{formatPrice(product.price)}</p>
          <div className="w-full h-px bg-bakery-brown/10 mb-8"></div>
          <p className="text-lg text-bakery-dark/70 leading-relaxed mb-10">
            {product.description}
          </p>
          <div className="flex space-x-4">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-bakery-brown text-white py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent transition-all"
            >
              Add to Cart
            </button>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="p-4 bg-white rounded-2xl border border-bakery-brown/5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-bakery-dark/40 mb-2">Shelf Life</h4>
              <p className="text-sm">2-3 Days (Room Temp)</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-bakery-brown/5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-bakery-dark/40 mb-2">Ingredients</h4>
              <p className="text-sm">Natural, No Preservatives</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Cart = ({ 
  cart, 
  updateQuantity, 
  removeItem 
}: { 
  cart: CartItem[], 
  updateQuantity: (id: string, q: number) => void,
  removeItem: (id: string) => void
}) => {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-serif mb-12">Your Cart</h1>
      
      {cart.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-bakery-brown/5">
          <ShoppingCart size={64} className="mx-auto text-bakery-dark/10 mb-6" />
          <p className="text-xl text-bakery-dark/40 mb-8">Your cart is empty.</p>
          <Link to="/products" className="bg-bakery-brown text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent transition-all">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-6 bg-white p-6 rounded-2xl border border-bakery-brown/5">
                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="text-xl font-serif">{item.name}</h3>
                  <p className="text-bakery-accent font-bold">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-bakery-brown/10 rounded-full">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 hover:text-bakery-accent"
                    >-</button>
                    <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 hover:text-bakery-accent"
                    >+</button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-400 hover:text-red-600"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white p-8 rounded-3xl border border-bakery-brown/5 h-fit">
            <h3 className="text-2xl font-serif mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-bakery-dark/60">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-bakery-dark/60">
                <span>Delivery</span>
                <span>Free</span>
              </div>
              <div className="w-full h-px bg-bakery-brown/10"></div>
              <div className="flex justify-between text-xl font-serif">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="block w-full text-center bg-bakery-brown text-white py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent transition-all">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

const Checkout = ({ cart, clearCart }: { cart: CartItem[], clearCart: () => void }) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    clearCart();
  };

  if (isOrdered) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-xl mx-auto">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
          <ArrowRight size={40} />
        </div>
        <h1 className="text-4xl font-serif mb-4">Order Confirmed!</h1>
        <p className="text-bakery-dark/60 mb-10">
          Thank you for your order. We're preparing your fresh treats and will notify you when they're on the way.
        </p>
        <Link to="/" className="inline-block bg-bakery-brown text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent transition-all">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-serif mb-12">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-serif">Shipping Information</h3>
            <input required type="text" placeholder="Full Name" className="w-full px-6 py-4 bg-white rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20" />
            <input required type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-white rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20" />
            <textarea required placeholder="Full Address" rows={4} className="w-full px-6 py-4 bg-white rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20"></textarea>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-serif">Payment Method</h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 p-4 bg-white rounded-2xl border border-bakery-brown/10 cursor-pointer">
                <input type="radio" name="payment" defaultChecked className="accent-bakery-accent" />
                <span className="text-sm font-medium">Bank Transfer</span>
              </label>
              <label className="flex items-center space-x-3 p-4 bg-white rounded-2xl border border-bakery-brown/10 cursor-pointer">
                <input type="radio" name="payment" className="accent-bakery-accent" />
                <span className="text-sm font-medium">E-Wallet</span>
              </label>
            </div>
          </div>
        </div>
        <div className="bg-bakery-brown text-white p-8 rounded-3xl h-fit">
          <h3 className="text-2xl font-serif mb-6">Your Order</h3>
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-white/60">{item.name} x {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
            <div className="w-full h-px bg-white/10"></div>
            <div className="flex justify-between text-xl font-serif">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <button type="submit" className="w-full bg-bakery-accent text-white py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-bakery-brown transition-all">
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
};

const About = () => (
  <div className="pt-32 pb-24">
    <section className="px-6 max-w-7xl mx-auto mb-24">
      <div className="text-center mb-16">
        <span className="text-bakery-accent uppercase tracking-widest font-bold text-sm mb-4 block">Our Heritage</span>
        <h1 className="text-6xl font-serif mb-8">The Story of OLD N’ NEW</h1>
        <div className="w-24 h-1 bg-bakery-accent mx-auto"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <p className="text-xl text-bakery-dark/70 leading-relaxed italic">
          "We don't just bake bread; we preserve memories and create new ones. Every grain of flour is a bridge between the wisdom of our ancestors and the curiosity of today."
        </p>
        <p className="text-lg text-bakery-dark/70 leading-relaxed">
          Founded in 1985 as a small family kitchen, OLD N’ NEW BAKERY has grown into a beloved local institution. Our name reflects our core philosophy: honoring time-tested traditional recipes (the 'OLD') while constantly innovating with modern flavors and techniques (the 'NEW').
        </p>
      </div>
    </section>

    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="text-center">
          <div className="w-16 h-16 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-serif">01</span>
          </div>
          <h3 className="text-2xl font-serif mb-4">Traditional Roots</h3>
          <p className="text-bakery-dark/60">We use heirloom starters and slow fermentation processes that haven't changed in decades.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-serif">02</span>
          </div>
          <h3 className="text-2xl font-serif mb-4">Modern Innovation</h3>
          <p className="text-bakery-dark/60">Our bakers experiment with global ingredients and contemporary pastry science to surprise your palate.</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-bakery-cream rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl font-serif">03</span>
          </div>
          <h3 className="text-2xl font-serif mb-4">Community Focused</h3>
          <p className="text-bakery-dark/60">We source our grains from local farmers and believe in giving back to the neighborhood that raised us.</p>
        </div>
      </div>
    </section>
  </div>
);

const Contact = () => (
  <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <h1 className="text-6xl font-serif mb-6">Get in Touch</h1>
      <p className="text-bakery-dark/60">We'd love to hear from you. Visit us or reach out through any of our channels.</p>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div className="flex items-start space-x-6">
          <div className="p-4 bg-white rounded-2xl shadow-sm">
            <MapPin size={24} className="text-bakery-accent" />
          </div>
          <div>
            <h3 className="text-xl font-serif mb-2">Our Bakery</h3>
            <p className="text-bakery-dark/60">Jl. Roti Manis No. 123, Jakarta Selatan, Indonesia 12345</p>
          </div>
        </div>
        <div className="flex items-start space-x-6">
          <div className="p-4 bg-white rounded-2xl shadow-sm">
            <Phone size={24} className="text-bakery-accent" />
          </div>
          <div>
            <h3 className="text-xl font-serif mb-2">Phone</h3>
            <p className="text-bakery-dark/60">+62 21 1234 5678</p>
            <p className="text-bakery-dark/60">+62 812 3456 7890 (WhatsApp)</p>
          </div>
        </div>
        <div className="flex items-start space-x-6">
          <div className="p-4 bg-white rounded-2xl shadow-sm">
            <Instagram size={24} className="text-bakery-accent" />
          </div>
          <div>
            <h3 className="text-xl font-serif mb-2">Social Media</h3>
            <p className="text-bakery-dark/60">@oldnewbakery (Instagram)</p>
            <p className="text-bakery-dark/60">OLD N’ NEW BAKERY (Facebook)</p>
          </div>
        </div>
      </div>
      <form className="bg-white p-10 rounded-3xl shadow-sm space-y-6">
        <h3 className="text-2xl font-serif mb-4">Send us a Message</h3>
        <div className="grid grid-cols-2 gap-6">
          <input type="text" placeholder="Name" className="w-full px-6 py-4 bg-bakery-cream/30 rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20" />
          <input type="email" placeholder="Email" className="w-full px-6 py-4 bg-bakery-cream/30 rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20" />
        </div>
        <input type="text" placeholder="Subject" className="w-full px-6 py-4 bg-bakery-cream/30 rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20" />
        <textarea placeholder="Message" rows={5} className="w-full px-6 py-4 bg-bakery-cream/30 rounded-2xl border border-bakery-brown/10 focus:outline-none focus:ring-2 focus:ring-bakery-accent/20"></textarea>
        <button className="w-full bg-bakery-brown text-white py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-bakery-accent transition-all">
          Send Message
        </button>
      </form>
    </div>
  </div>
);

// --- Main App ---

import { useParams } from 'react-router-dom';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cartCount} />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products addToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} updateQuantity={updateQuantity} removeItem={removeItem} />} />
            <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
