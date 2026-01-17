import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  X, 
  MessageCircle, 
  Info, 
  UtensilsCrossed,
  MapPin
} from 'lucide-react';

// --- Configuration ---
const WHATSAPP_NUMBER = "+5491150648232";
const STORE_NAME = "Rotisería Rodri";

const MENU_DATA = [
  {
    id: 1,
    name: "Milanesa Completa",
    price: 8500,
    category: "Minutas",
    description: "Milanesa de ternera con dos huevos fritos y papas fritas.",
    options: ["Sin sal", "Huevo bien cocido", "Papas rústicas"]
  },
  {
    id: 2,
    name: "Pizza Muzarella",
    price: 12000,
    category: "Pizzas",
    description: "Salsa de tomate, muzzarella de primera, aceitunas y orégano.",
    options: ["Extra Queso", "Con Cebolla", "Borde relleno"]
  },
  {
    id: 3,
    name: "Empanada de Carne",
    price: 1200,
    category: "Empanadas",
    description: "Carne cortada a cuchillo, salteña tradicional.",
    options: ["Picante", "Dulce"]
  },
  {
    id: 4,
    name: "Pollo al Horno con Papas",
    price: 15000,
    category: "Pollos",
    description: "1/2 Pollo al horno con papas doradas y limón.",
    options: ["Pata muslo", "Pechuga"]
  },
  {
    id: 5,
    name: "Ensalada Mixta",
    price: 4500,
    category: "Ensaladas",
    description: "Lechuga, tomate y cebolla fresca.",
    options: ["Sin cebolla", "Vinagre de manzana"]
  }
];

const CATEGORIES = ["Todos", "Minutas", "Pizzas", "Empanadas", "Pollos", "Ensaladas"];

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [deliveryAddress, setDeliveryAddress] = useState("");

  // Filter logic
  const filteredMenu = useMemo(() => {
    return selectedCategory === "Todos" 
      ? MENU_DATA 
      : MENU_DATA.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  // Cart logic
  const addToCart = (product, customizations = { notes: "", extras: [] }) => {
    const cartItem = {
      ...product,
      cartId: Date.now(),
      customNotes: customizations.notes,
      selectedExtras: customizations.extras
    };
    setCart([...cart, cartItem]);
    setCustomizingItem(null);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  // WhatsApp logic
  const sendOrderToWhatsApp = () => {
    if (cart.length === 0 || !deliveryAddress.trim()) return;

    let message = `*NUEVO PEDIDO - ${STORE_NAME}*\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* - $${item.price.toLocaleString()}\n`;
      if (item.selectedExtras.length > 0) {
        message += `   - Agregados: ${item.selectedExtras.join(", ")}\n`;
      }
      if (item.customNotes) {
        message += `   - Nota: ${item.customNotes}\n`;
      }
      message += `\n`;
    });

    message += `━━━━━━━━━━━━━━━━━━━━━━\n`;
    message += `*TOTAL: $${totalPrice.toLocaleString()}*\n\n`;
    message += `📍 *Dirección de entrega:* ${deliveryAddress}\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-lg">
            <UtensilsCrossed className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">{STORE_NAME}</h1>
        </div>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ShoppingBag className="w-6 h-6" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cart.length}
            </span>
          )}
        </button>
      </header>

      <main className="max-w-4xl mx-auto pb-24">
        {/* Categories Bar */}
        <div className="flex overflow-x-auto gap-2 px-4 py-6 no-scrollbar">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat 
                ? "bg-gray-900 text-white" 
                : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="px-4 grid gap-4">
          {filteredMenu.map(item => (
            <div 
              key={item.id}
              className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <span className="font-bold text-orange-600">${item.price.toLocaleString()}</span>
                </div>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">{item.description}</p>
                <button 
                  onClick={() => setCustomizingItem(item)}
                  className="mt-4 flex items-center gap-2 bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-orange-100 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Floating Cart Button (Mobile) */}
      {cart.length > 0 && !isCartOpen && (
        <div className="fixed bottom-6 left-0 right-0 px-4 z-40">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl flex items-center justify-between px-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5" />
              <span className="font-bold text-lg">Ver Pedido ({cart.length})</span>
            </div>
            <span className="font-bold text-lg">${totalPrice.toLocaleString()}</span>
          </button>
        </div>
      )}

      {/* Customization Modal */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{customizingItem.name}</h2>
                <button onClick={() => setCustomizingItem(null)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-gray-500 mb-6 text-sm">{customizingItem.description}</p>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold mb-3 flex items-center gap-2 text-sm">
                    <Info className="w-4 h-4 text-orange-500" />
                    Opciones
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {customizingItem.options.map(opt => (
                      <button 
                        key={opt}
                        id={`opt-${opt}`}
                        onClick={(e) => {
                          e.currentTarget.classList.toggle('bg-orange-600');
                          e.currentTarget.classList.toggle('text-white');
                        }}
                        className="px-4 py-2 border border-gray-200 rounded-full text-xs font-medium transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold mb-3 text-sm">Notas para este plato</h4>
                  <textarea 
                    id="custom-notes"
                    placeholder="Ej: Sin cebolla, etc."
                    className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-orange-500 outline-none h-20 resize-none"
                  ></textarea>
                </div>
              </div>
              <button 
                onClick={() => {
                  const notes = document.getElementById('custom-notes').value;
                  const selectedExtras = Array.from(document.querySelectorAll('[id^="opt-"].bg-orange-600'))
                    .map(el => el.textContent);
                  addToCart(customizingItem, { notes, extras: selectedExtras });
                }}
                className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg mt-8 hover:bg-orange-700 transition-all"
              >
                Confirmar • ${customizingItem.price.toLocaleString()}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Tu Pedido</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag className="w-12 h-12 mb-2" />
                  <p>Tu carrito está vacío</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.cartId} className="flex gap-4 border-b border-gray-50 pb-4">
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-sm">{item.name}</h4>
                        <span className="font-bold text-orange-600 text-sm">${item.price.toLocaleString()}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.selectedExtras.map(ex => (
                          <span key={ex} className="text-[10px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full">
                            {ex}
                          </span>
                        ))}
                      </div>
                      {item.customNotes && <p className="text-[11px] text-gray-500 mt-1 italic">"{item.customNotes}"</p>}
                    </div>
                    <button onClick={() => removeFromCart(item.cartId)} className="text-gray-300 hover:text-red-500 h-fit">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-gray-50/80">
                {/* Delivery Address Section */}
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-600" />
                    Dirección de Entrega
                  </label>
                  <input 
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Calle 123, Departamento, Barrio..."
                    className="w-full p-4 bg-white border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-orange-500 outline-none shadow-sm transition-all"
                  />
                  {!deliveryAddress.trim() && (
                    <p className="text-[10px] text-orange-600 mt-2 font-medium">
                      * Por favor ingresa una dirección para continuar
                    </p>
                  )}
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span className="text-gray-500 font-medium">Total</span>
                  <span className="text-3xl font-black">${totalPrice.toLocaleString()}</span>
                </div>
                
                <button 
                  onClick={sendOrderToWhatsApp}
                  disabled={!deliveryAddress.trim()}
                  className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
                    deliveryAddress.trim() 
                    ? "bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-100" 
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <MessageCircle className="w-6 h-6" />
                  Pedir por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}