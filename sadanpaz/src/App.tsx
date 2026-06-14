import { useState, useEffect, useCallback } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import {
  Menu, X, Star, ChevronRight, Scissors, Ruler, Package,
  ShoppingBag, Plus, Minus, Trash2, ChevronDown, Info,
} from "lucide-react";
import NotFound from "@/pages/not-found";

import logoPath from "@assets/image_1777992154699.png";
import model1 from "@assets/image_1777992186370.png";
import model2 from "@assets/image_1777992191349.png";
import model3 from "@assets/image_1777992195576.png";
import model4 from "@assets/image_1777992203141.png";
import product1 from "@assets/image_1777992207003.png";
import camisa1 from "@assets/image_1777993091107.png";
import camisa2 from "@assets/image_1777993419904.png";
import conjunto2 from "@assets/image_1777993475462.png";
import blusa1 from "@assets/image_1777993580448.png";

const queryClient = new QueryClient();
const WA_NUMBER = "573145037502";
const IG_URL = "https://www.instagram.com/sadanpaz_moda";

type Prenda = {
  src: string;
  title: string;
  desc: string;
  categoria: string;
  tallas?: string[];
};

type CartItem = {
  prenda: Prenda;
  talla: string;
  color: string;
  cantidad: number;
};

const CATALOG: Prenda[] = [
  { src: model1, title: "Crop Top Blanco", desc: "Estilo limpio y elegante", categoria: "Crop Tops", tallas: ["XS","S","M","L","XL"] },
  { src: model2, title: "Crop Top Turquesa", desc: "Color vibrante, corte perfecto", categoria: "Crop Tops", tallas: ["XS","S","M","L","XL"] },
  { src: model4, title: "Top Halter Blanco", desc: "Minimalismo con actitud", categoria: "Tops", tallas: ["XS","S","M","L","XL"] },
  { src: model3, title: "Crop Top Negro", desc: "Clásico y versátil", categoria: "Crop Tops", tallas: ["XS","S","M","L","XL"] },
  { src: product1, title: "Set Rosa Tejido", desc: "Crop top + falda a juego", categoria: "Conjuntos", tallas: ["S","M","L","XL"] },
  { src: camisa1, title: "Camiseta Exclusive SDP", desc: "Diseño exclusivo con logo Sadanpaz", categoria: "Camisetas", tallas: ["S","M","L","XL","XXL"] },
  { src: camisa2, title: "Camiseta SDP Bordada", desc: "Logo SDP bordado en rojo, algodón premium", categoria: "Camisetas", tallas: ["S","M","L","XL","XXL"] },
  { src: conjunto2, title: "Conjunto Blanco Elegante", desc: "Top tirantes + minifalda fruncida a juego", categoria: "Conjuntos", tallas: ["XS","S","M","L"] },
  { src: blusa1, title: "Blusa Negra Escote V", desc: "Manga corta con detalle fruncido, corte moderno", categoria: "Tops", tallas: ["XS","S","M","L","XL"] },
];

const CATEGORIAS = ["Todos", "Crop Tops", "Tops", "Conjuntos", "Camisetas"];

/* ─── SIZE GUIDE MODAL ─── */
const SIZE_GUIDE = [
  { talla: "XS", busto: "80–84", cintura: "60–64", cadera: "86–90", largo: "55–57" },
  { talla: "S",  busto: "84–88", cintura: "64–68", cadera: "90–94", largo: "57–59" },
  { talla: "M",  busto: "88–92", cintura: "68–72", cadera: "94–98", largo: "59–61" },
  { talla: "L",  busto: "92–96", cintura: "72–76", cadera: "98–102", largo: "61–63" },
  { talla: "XL", busto: "96–100", cintura: "76–80", cadera: "102–106", largo: "63–65" },
  { talla: "XXL",busto: "100–106", cintura: "80–86", cadera: "106–112", largo: "65–67" },
];

function SizeGuideModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative z-10 w-full sm:max-w-lg bg-zinc-950 border border-white/10 rounded-t-2xl sm:rounded-none overflow-hidden"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Ruler size={18} className="text-primary" />
            <h3 className="font-display text-xl font-black text-white tracking-wider">GUÍA DE TALLAS</h3>
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-5">
          <p className="text-white/40 text-xs mb-4 font-sans">Todas las medidas están en centímetros (cm). Mídete sin ropa para mayor precisión.</p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  {["Talla", "Busto", "Cintura", "Cadera", "Largo"].map((h) => (
                    <th key={h} className="text-left py-2 pr-4 font-display text-xs tracking-widest text-primary uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((row, i) => (
                  <tr key={i} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/3" : ""}`}>
                    <td className="py-3 pr-4 font-display font-black text-white">{row.talla}</td>
                    <td className="py-3 pr-4 text-white/70">{row.busto}</td>
                    <td className="py-3 pr-4 text-white/70">{row.cintura}</td>
                    <td className="py-3 pr-4 text-white/70">{row.cadera}</td>
                    <td className="py-3 pr-4 text-white/70">{row.largo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 bg-primary/10 border border-primary/20 p-4">
            <p className="text-primary font-display text-xs tracking-widest uppercase mb-1">Cómo medirte</p>
            <ul className="text-white/50 text-xs space-y-1 font-sans">
              <li><span className="text-white/70 font-semibold">Busto:</span> Mide la parte más ancha del pecho.</li>
              <li><span className="text-white/70 font-semibold">Cintura:</span> Mide la parte más estrecha del torso.</li>
              <li><span className="text-white/70 font-semibold">Cadera:</span> Mide la parte más ancha de las caderas.</li>
              <li><span className="text-white/70 font-semibold">Largo:</span> Desde el hombro hasta el dobladillo.</li>
            </ul>
          </div>

          <p className="text-white/30 text-xs mt-4 text-center font-sans">
            ¿Dudas con tu talla? <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-primary underline">Pregúntanos por WhatsApp</a>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── PRODUCT MODAL ─── */
function ProductModal({
  prenda,
  onClose,
  onAddToCart,
  onSelectRelated,
}: {
  prenda: Prenda;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
  onSelectRelated: (p: Prenda) => void;
}) {
  const [talla, setTalla] = useState("");
  const [color, setColor] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const handleAdd = () => {
    if (!talla || !color) return;
    onAddToCart({ prenda, talla, color, cantidad });
    setAdded(true);
    setTimeout(() => { setAdded(false); onClose(); }, 900);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

        <motion.div
          className="relative z-10 w-full sm:max-w-lg bg-zinc-950 border border-white/10 rounded-t-2xl sm:rounded-none overflow-hidden max-h-[92vh] overflow-y-auto"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
        >
          <div className="relative bg-zinc-900 flex items-center justify-center" style={{ minHeight: "320px", maxHeight: "55vh" }}>
            <img
              src={prenda.src}
              alt={prenda.title}
              className="w-full object-contain"
              style={{ maxHeight: "55vh" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 pointer-events-none" />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full"
              data-testid="button-modal-close"
            >
              <X size={18} />
            </button>
            <span className="absolute top-3 left-3 bg-primary text-white font-display text-xs tracking-widest uppercase px-3 py-1">
              {prenda.categoria}
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <h2 className="font-display text-2xl font-black text-white mb-1">{prenda.title}</h2>
            <p className="text-white/50 text-sm mb-5">{prenda.desc}</p>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-white/50 font-display text-xs tracking-widest uppercase">
                  Talla *
                </label>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(true)}
                  data-testid="button-guia-tallas"
                  className="flex items-center gap-1 text-primary text-xs font-sans hover:underline"
                >
                  <Info size={12} /> Guía de tallas
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(prenda.tallas ?? ["S","M","L","XL"]).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTalla(t)}
                    data-testid={`button-talla-${t}`}
                    className={`w-12 h-12 font-display text-sm font-bold border transition-all ${
                      talla === t
                        ? "bg-primary border-primary text-white"
                        : "bg-transparent border-white/20 text-white/60 hover:border-primary/60"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">
                Color preferido *
              </label>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="Ej: Rojo, Negro, Blanco..."
                data-testid="input-modal-color"
                className="w-full bg-black border border-white/15 text-white px-4 py-3 text-sm placeholder-white/30 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex items-center gap-4 mb-5">
              <label className="text-white/50 font-display text-xs tracking-widest uppercase">Cantidad</label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  className="w-8 h-8 border border-white/20 text-white flex items-center justify-center hover:border-primary transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="text-white font-display font-bold w-6 text-center">{cantidad}</span>
                <button
                  onClick={() => setCantidad(cantidad + 1)}
                  className="w-8 h-8 border border-white/20 text-white flex items-center justify-center hover:border-primary transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {(!talla || !color) && (
              <p className="text-white/30 text-xs mb-3">Selecciona talla y color para continuar</p>
            )}

            <button
              onClick={handleAdd}
              disabled={!talla || !color}
              data-testid="button-agregar-carrito"
              className={`w-full flex items-center justify-center gap-3 font-display tracking-widest text-base uppercase py-4 transition-all ${
                added
                  ? "bg-green-600 text-white"
                  : talla && color
                  ? "bg-primary text-white hover:bg-red-700"
                  : "bg-zinc-800 text-white/30 cursor-not-allowed"
              }`}
            >
              <ShoppingBag size={18} />
              {added ? "Agregado al Carrito" : "Añadir al Carrito"}
            </button>

            <a
              href={
                talla && color
                  ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                      [
                        `Hola Sadanpaz! Quiero pedir esta prenda:`,
                        ``,
                        `*Prenda:* ${prenda.title}`,
                        `*Categoría:* ${prenda.categoria}`,
                        `*Talla:* ${talla}`,
                        `*Color:* ${color}`,
                        `*Cantidad:* ${cantidad}`,
                        ``,
                        `Por favor confirmarme disponibilidad y precio. ¡Gracias!`,
                      ].join("\n")
                    )}`
                  : "#"
              }
              onClick={(e) => { if (!talla || !color) e.preventDefault(); }}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-pedir-whatsapp"
              className={`w-full flex items-center justify-center gap-2 font-display tracking-widest text-sm uppercase py-3 transition-colors mt-2 ${
                talla && color
                  ? "bg-[#25D366] text-white hover:bg-[#1ebd5a]"
                  : "bg-zinc-800 text-white/30 cursor-not-allowed"
              }`}
            >
              <SiWhatsapp size={16} />
              Pedir por WhatsApp
            </a>
          </div>

          {(() => {
            const related = CATALOG.filter(
              (p) => p.categoria === prenda.categoria && p.title !== prenda.title
            ).slice(0, 3);
            if (related.length === 0) return null;
            return (
              <div className="border-t border-white/10 px-5 sm:px-6 py-5">
                <p className="font-display text-xs tracking-widest text-white/40 uppercase mb-3">
                  También te puede gustar
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {related.map((rel, i) => (
                    <button
                      key={i}
                      data-testid={`button-related-${i}`}
                      onClick={() => {
                        setTalla("");
                        setColor("");
                        setCantidad(1);
                        setAdded(false);
                        onClose();
                        setTimeout(() => onSelectRelated(rel), 50);
                      }}
                      className="relative group overflow-hidden bg-zinc-900 aspect-square focus:outline-none"
                    >
                      <img
                        src={rel.src}
                        alt={rel.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                      <p className="absolute bottom-0 left-0 right-0 bg-black/70 text-white font-display text-[10px] tracking-wide px-1.5 py-1 leading-tight">
                        {rel.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {showSizeGuide && <SizeGuideModal onClose={() => setShowSizeGuide(false)} />}
      </AnimatePresence>
    </AnimatePresence>
  );
}

/* ─── CART DRAWER ─── */
function CartDrawer({
  cart,
  onClose,
  onRemove,
  onUpdateCantidad,
}: {
  cart: CartItem[];
  onClose: () => void;
  onRemove: (i: number) => void;
  onUpdateCantidad: (i: number, c: number) => void;
}) {
  const handleWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map((item, i) =>
      `${i + 1}. *${item.prenda.title}* — Talla: ${item.talla}, Color: ${item.color}, Cantidad: ${item.cantidad}`
    );
    const msg = [
      "Hola Sadanpaz! Quiero hacer el siguiente pedido:",
      "",
      ...lines,
      "",
      "Por favor, ¿me pueden dar más información sobre disponibilidad y precio?",
    ].join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[60] flex justify-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

        <motion.div
          className="relative z-10 w-full sm:w-96 bg-zinc-950 border-l border-white/10 h-full flex flex-col"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
        >
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <ShoppingBag size={18} className="text-primary" />
              <h3 className="font-display text-xl font-black text-white tracking-wider">MI CARRITO</h3>
            </div>
            <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <ShoppingBag size={40} className="text-white/20 mx-auto mb-4" />
                <p className="text-white/30 font-display tracking-widest text-sm uppercase">Carrito vacío</p>
                <p className="text-white/20 text-xs mt-2">Agrega prendas desde el catálogo</p>
              </div>
            ) : (
              cart.map((item, i) => (
                <motion.div
                  key={i}
                  data-testid={`cart-item-${i}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex gap-3 bg-black border border-white/8 p-3"
                >
                  <img
                    src={item.prenda.src}
                    alt={item.prenda.title}
                    className="w-16 h-20 object-cover object-top flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-display font-bold text-sm leading-tight mb-1">{item.prenda.title}</p>
                    <p className="text-white/40 text-xs">Talla: {item.talla} · Color: {item.color}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateCantidad(i, Math.max(1, item.cantidad - 1))}
                        className="w-6 h-6 border border-white/20 text-white flex items-center justify-center text-xs hover:border-primary transition-colors"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="text-white text-xs font-bold w-4 text-center">{item.cantidad}</span>
                      <button
                        onClick={() => onUpdateCantidad(i, item.cantidad + 1)}
                        className="w-6 h-6 border border-white/20 text-white flex items-center justify-center text-xs hover:border-primary transition-colors"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemove(i)}
                    className="text-white/30 hover:text-primary transition-colors flex-shrink-0 self-start mt-1"
                    data-testid={`button-remove-${i}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </motion.div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 space-y-3">
              <div className="flex justify-between text-white/50 text-sm font-sans">
                <span>Total de prendas</span>
                <span className="text-white font-bold">{cart.reduce((s, i) => s + i.cantidad, 0)}</span>
              </div>
              <button
                onClick={handleWhatsApp}
                data-testid="button-checkout-whatsapp"
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-display tracking-widest text-sm uppercase py-4 transition-colors"
              >
                <SiWhatsapp className="text-lg" />
                Hacer Pedido por WhatsApp
              </button>
              <p className="text-white/25 text-xs text-center font-sans">
                Se abrirá WhatsApp con los detalles de tu pedido
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── NAVBAR ─── */
function Navbar({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#disenos", label: "Diseños" },
    { href: "#personaliza", label: "Personaliza" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#look", label: "Tu Look" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <>
      <nav
        data-testid="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/95 backdrop-blur-md border-b border-white/10" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
          <a href="#inicio" className="flex items-center" data-testid="link-logo">
            <img src={logoPath} alt="Sadanpaz" className="h-10 md:h-12 w-auto" />
          </a>

          <div className="hidden lg:flex items-center gap-5 font-display tracking-widest text-sm uppercase text-white/80">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-primary transition-colors duration-200">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onCartOpen}
              data-testid="button-carrito-nav"
              className="relative text-white p-2 hover:text-primary transition-colors"
              aria-label="Carrito"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-xs w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold leading-none min-w-[18px] min-h-[18px] px-1">
                  {cartCount}
                </span>
              )}
            </button>

            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-nav"
              className="hidden sm:flex items-center gap-2 bg-primary text-white font-display tracking-widest text-xs uppercase px-4 py-2.5 hover:bg-red-700 transition-colors"
            >
              <SiWhatsapp className="text-base" />
              Pedir
            </a>

            <button
              data-testid="button-menu-toggle"
              className="lg:hidden text-white p-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menú"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-black/98 flex flex-col items-center justify-center gap-6 lg:hidden"
          >
            <button onClick={() => setMenuOpen(false)} className="absolute top-4 right-4 text-white p-2">
              <X size={26} />
            </button>
            <img src={logoPath} alt="Sadanpaz" className="h-14 mb-2" />
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white font-display text-3xl tracking-widest uppercase hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => { onCartOpen(); setMenuOpen(false); }}
              className="flex items-center gap-2 border border-white/30 text-white font-display tracking-widest text-base uppercase px-7 py-3 hover:border-primary transition-colors mt-2"
            >
              <ShoppingBag size={16} />
              Mi Carrito {cartCount > 0 && <span className="bg-primary text-white text-xs px-1.5 py-0.5 rounded-full">{cartCount}</span>}
            </button>
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-primary text-white font-display tracking-widest text-base uppercase px-7 py-3"
              onClick={() => setMenuOpen(false)}
            >
              <SiWhatsapp /> Pedir Ahora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── HERO ─── */
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 160]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="inicio" className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img src={model3} alt="Sadanpaz moda" className="w-full h-full object-cover object-center" style={{ filter: "brightness(0.32)" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.9 }} className="mb-5">
          <img src={logoPath} alt="SDP Sadanpaz" className="h-24 sm:h-32 md:h-40 mx-auto drop-shadow-2xl" />
        </motion.div>
        <motion.h1 className="text-5xl sm:text-7xl md:text-[8rem] font-black text-white leading-none mb-2" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}>
          HECHO PARA
        </motion.h1>
        <motion.h1 className="text-5xl sm:text-7xl md:text-[8rem] font-black text-primary leading-none mb-5" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
          DESTACAR
        </motion.h1>
        <motion.p className="text-sm sm:text-lg text-white/70 font-light max-w-lg mx-auto mb-8" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }}>
          En Sadanpaz creamos más que ropa, creamos identidad.
        </motion.p>
        <motion.div className="flex flex-col sm:flex-row gap-3 items-center" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }}>
          <a href="#disenos" className="flex items-center gap-2 bg-primary text-white font-display text-base tracking-widest uppercase px-8 py-4 hover:bg-red-700 transition-colors">
            Ver Colección <ChevronRight size={18} />
          </a>
          <a href="#pedido" className="flex items-center gap-2 border border-white/40 text-white font-display text-base tracking-widest uppercase px-8 py-4 hover:border-primary hover:text-primary transition-colors">
            Hacer Pedido
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── GALLERY ─── */
function GallerySection({ onSelectPrenda }: { onSelectPrenda: (p: Prenda) => void }) {
  const [activeFilter, setActiveFilter] = useState("Todos");

  const filtered = activeFilter === "Todos" ? CATALOG : CATALOG.filter((item) => item.categoria === activeFilter);

  return (
    <section id="disenos" className="py-16 md:py-28 bg-black border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12">
          <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— COLECCIÓN</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
            NUESTROS <span className="text-primary">DISEÑOS</span>
          </h2>
          <div className="h-1 w-14 bg-primary" />
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-7">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-${cat.toLowerCase()}`}
              onClick={() => setActiveFilter(cat)}
              className={`font-display tracking-widest text-xs uppercase px-4 py-2 border transition-all duration-200 ${
                activeFilter === cat
                  ? "bg-primary border-primary text-white"
                  : "bg-transparent border-white/20 text-white/60 hover:border-primary/60 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3"
          >
            {filtered.length > 0 ? (
              filtered.map((item, i) => (
                <motion.button
                  key={`${activeFilter}-${i}`}
                  data-testid={`card-diseno-${i}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.35 }}
                  onClick={() => onSelectPrenda(item)}
                  className="relative group overflow-hidden bg-zinc-900 h-[220px] sm:h-[300px] lg:h-[340px] text-left w-full focus:outline-none"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 group-active:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-70" />
                  <div className="absolute top-2 left-2">
                    <span className="bg-primary text-white font-display text-[10px] tracking-widest uppercase px-2 py-0.5">{item.categoria}</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-400 mb-2" />
                    <h3 className="font-display text-sm sm:text-base font-bold text-white leading-tight">{item.title}</h3>
                    <p className="text-white/50 text-xs mt-0.5 hidden sm:block">{item.desc}</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300">
                    <div className="bg-primary text-white font-display text-xs tracking-widest uppercase px-4 py-2.5 flex items-center gap-2 shadow-lg">
                      <ShoppingBag size={14} /> Ver Prenda
                    </div>
                  </div>
                </motion.button>
              ))
            ) : (
              <div className="col-span-full py-16 text-center">
                <p className="text-white/30 font-display text-lg tracking-widest uppercase">Próximamente</p>
                <p className="text-white/20 text-sm mt-2">Contáctanos para un diseño personalizado</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 text-center">
          <a href="#pedido" className="inline-flex items-center gap-2 border border-primary text-primary font-display tracking-widest text-xs uppercase px-7 py-3 hover:bg-primary hover:text-white transition-colors">
            Hacer Pedido Personalizado <ChevronRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── CUSTOMIZE ─── */
function CustomizeSection() {
  const steps = [
    { icon: <Scissors size={24} />, num: "01", title: "Cuéntanos tu visión", desc: "Comparte tus ideas y el estilo que buscas a través de WhatsApp." },
    { icon: <Ruler size={24} />, num: "02", title: "Diseño y Confección", desc: "Nuestro equipo da vida a tu diseño exclusivo con dedicación." },
    { icon: <Package size={24} />, num: "03", title: "Tu Prenda, Tu Identidad", desc: "Recibe una pieza única, hecha a tu medida y lista para destacar." },
  ];

  return (
    <section id="personaliza" className="py-16 md:py-28 bg-zinc-950 border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
          <motion.div className="w-full lg:w-1/2" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <div className="relative max-w-xs sm:max-w-sm mx-auto lg:mx-0">
              <div className="absolute -top-3 -left-3 w-full h-full border-2 border-primary" />
              <img src={model2} alt="Personaliza" className="relative z-10 w-full object-cover h-[360px] sm:h-[460px]" style={{ objectPosition: "top" }} />
              <div className="absolute -bottom-3 -right-3 bg-primary text-white font-display text-xs tracking-widest uppercase px-3 py-1.5 z-20">
                Diseño Exclusivo
              </div>
            </div>
          </motion.div>

          <motion.div className="w-full lg:w-1/2" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— PERSONALIZACIÓN</p>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
              PERSONALIZA TU <span className="text-primary">PRENDA</span>
            </h2>
            <p className="text-white/50 font-light mb-8 text-sm sm:text-base">Tienes una idea? Nosotros la hacemos realidad.</p>
            <div className="space-y-6 mb-8">
              {steps.map((step, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                    {step.icon}
                  </div>
                  <div>
                    <span className="text-primary font-display text-xs tracking-widest">{step.num}</span>
                    <h4 className="font-display text-base text-white font-bold mt-0.5 mb-1">{step.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <a href="#pedido" className="inline-flex items-center gap-2 bg-primary text-white font-display tracking-widest text-sm uppercase px-7 py-4 hover:bg-red-700 transition-colors">
              Hacer Mi Pedido <ChevronRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function TestimonialsSection() {
  const reviews = [
    { name: "Valentina R.", rating: 5, text: "Me hicieron un conjunto personalizado increíble. La calidad es excelente y el diseño superó todas mis expectativas.", prenda: "Conjunto personalizado" },
    { name: "Carlos M.", rating: 5, text: "Pedí unas camisetas para mi grupo y quedaron perfectas. El servicio fue rápido y la atención muy personalizada.", prenda: "Camisetas en grupo" },
    { name: "Daniela T.", rating: 5, text: "El crop top que me diseñaron es exactamente lo que quería. Me comunicaron todo el proceso por WhatsApp.", prenda: "Crop top a medida" },
    { name: "Sebastián P.", rating: 5, text: "Excelente microempresa, muy comprometidos con la calidad. Mis prendas se ven únicas y auténticas.", prenda: "Colección completa" },
    { name: "Laura G.", rating: 5, text: "Sadanpaz tiene un estilo que no encuentras en ningún otro lado. Me encanta que cada prenda es exclusiva.", prenda: "Set tejido" },
    { name: "Andrés F.", rating: 5, text: "Llevaba tiempo buscando una marca que hiciera diseños únicos. Los encontré y no me decepcionaron.", prenda: "Camiseta streetwear" },
  ];

  return (
    <section id="testimonios" className="py-16 md:py-28 bg-black border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12 text-center">
          <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— CLIENTES</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
            LO QUE DICEN <span className="text-primary">DE NOSOTROS</span>
          </h2>
          <div className="h-1 w-14 bg-primary mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {reviews.map((r, i) => (
            <motion.div key={i} data-testid={`card-testimonio-${i}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="bg-zinc-900 border border-white/8 p-5 flex flex-col">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => <Star key={j} size={12} className="text-primary fill-primary" />)}
              </div>
              <p className="text-white/70 text-sm leading-relaxed flex-1 mb-4 italic">"{r.text}"</p>
              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <p className="text-white font-display font-bold text-sm">{r.name}</p>
                  <p className="text-primary/70 text-xs mt-0.5">{r.prenda}</p>
                </div>
                <span className="text-primary font-display font-black text-xs border border-primary/30 px-2 py-1">SDP</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMPARTE TU LOOK ─── */
function ComparteLookSection() {
  const [igUser, setIgUser] = useState("");
  const [prenda, setPrenda] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [`Hola Sadanpaz! Quiero compartir mi look:`, ``, `*Mi Instagram:* @${igUser.replace("@", "")}`, `*Prenda que tengo:* ${prenda}`, `Quiero aparecer en la web de Sadanpaz!`].join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const looks = [
    { img: camisa1, ig: "@cliente_sdp", prenda: "Camiseta Exclusive SDP" },
    { img: model3, ig: "@look_sadanpaz", prenda: "Crop Top Negro" },
    { img: camisa2, ig: "@estilo_sdp", prenda: "Camiseta SDP Bordada" },
    { img: model1, ig: "@moda_col", prenda: "Crop Top Blanco" },
  ];

  return (
    <section id="look" className="py-16 md:py-28 bg-zinc-950 border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12 text-center">
          <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— COMUNIDAD</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
            COMPARTE TU <span className="text-primary">LOOK</span>
          </h2>
          <p className="text-white/50 text-sm max-w-md mx-auto">Ya tienes tu prenda? Comparte tu usuario de Instagram y aparece en nuestra galería.</p>
          <div className="h-1 w-14 bg-primary mx-auto mt-5" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-10">
          {looks.map((look, i) => (
            <motion.div key={i} data-testid={`card-look-${i}`} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="relative group overflow-hidden bg-zinc-900 aspect-square">
              <img src={look.img} alt={look.prenda} className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-primary font-display text-xs font-bold">{look.ig}</p>
                <p className="text-white/70 text-xs mt-0.5 hidden sm:block">{look.prenda}</p>
              </div>
              <div className="absolute top-2 right-2">
                <SiInstagram className="text-white/60 group-hover:text-primary transition-colors text-sm" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-md mx-auto bg-black border border-white/10 p-5 sm:p-7">
          <h3 className="font-display text-xl font-black text-white mb-1">QUIERO APARECER</h3>
          <p className="text-white/40 text-xs mb-5">Envíanos tu usuario y cuéntanos qué prenda tienes.</p>
          <form onSubmit={handleSubmit} data-testid="form-look" className="space-y-3">
            <div className="flex">
              <span className="bg-zinc-800 border border-white/15 border-r-0 px-3 flex items-center text-white/40 text-sm">@</span>
              <input type="text" value={igUser} onChange={(e) => setIgUser(e.target.value)} placeholder="tu_usuario" required data-testid="input-ig-usuario" className="flex-1 bg-black border border-white/15 text-white px-4 py-3 text-sm placeholder-white/30 focus:outline-none focus:border-primary transition-colors" />
            </div>
            <input type="text" value={prenda} onChange={(e) => setPrenda(e.target.value)} placeholder="Ej: Camiseta Exclusive SDP" required data-testid="input-look-prenda" className="w-full bg-black border border-white/15 text-white px-4 py-3 text-sm placeholder-white/30 focus:outline-none focus:border-primary transition-colors" />
            <button type="submit" data-testid="button-enviar-look" className="w-full flex items-center justify-center gap-2 bg-primary text-white font-display tracking-widest text-sm uppercase py-3.5 hover:bg-red-700 transition-colors">
              <SiInstagram /> Compartir mi Look
            </button>
            {sent && <p className="text-green-400 text-xs text-center">Abriendo WhatsApp...</p>}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ABOUT ─── */
function AboutSection() {
  const values = [
    { label: "Diseños Únicos", desc: "Cada prenda es irrepetible" },
    { label: "Hecho a Mano", desc: "Con dedicación y detalle" },
    { label: "Tu Identidad", desc: "Expresión auténtica" },
    { label: "Calidad Real", desc: "Sin compromisos" },
  ];

  return (
    <section id="nosotros" className="py-16 md:py-28 bg-black border-t border-white/8 relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="text-[22vw] font-black text-white/3 font-display leading-none">SDP</span>
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center">
          <motion.div className="w-full lg:w-1/2" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— NUESTRA HISTORIA</p>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-4">
              SOBRE <span className="text-primary">SADANPAZ</span>
            </h2>
            <p className="text-white/60 leading-relaxed mb-4 text-sm sm:text-base font-light">
              Sadanpaz nace como una microempresa enfocada en el diseño independiente y la confección de prendas únicas. Nuestro objetivo es ofrecer ropa con identidad, hecha con dedicación y pensada para cada cliente.
            </p>
            <p className="text-white/60 leading-relaxed text-sm sm:text-base font-light">
              Creemos que la moda es una forma de comunicación. Cada prenda lleva el sello de lo auténtico, lo exclusivo y lo hecho con pasión.
            </p>
          </motion.div>
          <motion.div className="w-full lg:w-1/2 grid grid-cols-2 gap-3" initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            {values.map((v, i) => (
              <div key={i} className="bg-zinc-950 border border-white/8 p-5 hover:border-primary/50 transition-colors group">
                <div className="w-6 h-0.5 bg-primary mb-3 group-hover:w-10 transition-all duration-300" />
                <h4 className="font-display font-bold text-white text-base mb-1">{v.label}</h4>
                <p className="text-white/40 text-xs">{v.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: "¿Cómo hago un pedido personalizado?", a: "Selecciona tu prenda en el catálogo o contáctanos por WhatsApp. Cuéntanos tu idea, talla y color preferido. Confirmamos disponibilidad y comenzamos el diseño." },
    { q: "¿Cuánto tiempo tarda mi pedido?", a: "Los pedidos personalizados toman entre 5 y 10 días hábiles según la complejidad del diseño. Prendas de catálogo disponibles tienen entrega en 3-5 días hábiles." },
    { q: "¿Cómo puedo pagar?", a: "Aceptamos pagos por transferencia bancaria, Nequi, Daviplata y efectivo. Te informamos los detalles al confirmar tu pedido por WhatsApp." },
    { q: "¿Hacen envíos a todo Colombia?", a: "Sí, hacemos envíos a todo el territorio colombiano. El costo y tiempo de envío varía según la ciudad. Contáctanos para más información." },
    { q: "¿Puedo hacer cambios a mi pedido?", a: "Los cambios son posibles hasta 24 horas después de confirmar el pedido. Después de ese tiempo, si ya se inició la confección, no es posible realizar cambios." },
    { q: "¿Tienen prendas para hombre y mujer?", a: "Sí, trabajamos prendas para hombre y mujer. Puedes ver algunos diseños en nuestro catálogo y también hacemos piezas completamente personalizadas para cualquier estilo." },
  ];

  return (
    <section id="faq" className="py-16 md:py-28 bg-zinc-950 border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12">
          <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— PREGUNTAS FRECUENTES</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
            TIENES <span className="text-primary">DUDAS?</span>
          </h2>
          <div className="h-1 w-14 bg-primary" />
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="border border-white/10 bg-black overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                data-testid={`faq-btn-${i}`}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-white/3 transition-colors"
              >
                <span className="font-display text-sm sm:text-base text-white font-bold pr-4">{faq.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 text-primary">
                  <ChevronDown size={18} />
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-white/60 text-sm leading-relaxed border-t border-white/8 pt-3">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-8 text-center">
          <p className="text-white/40 text-sm mb-3">¿No encontraste lo que buscabas?</p>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white font-display tracking-widest text-xs uppercase px-6 py-3 hover:bg-[#1ebd5a] transition-colors">
            <SiWhatsapp /> Escríbenos al WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ORDER FORM ─── */
function OrderSection() {
  const [form, setForm] = useState({ nombre: "", prenda: "", descripcion: "", talla: "", color: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [`Hola Sadanpaz! Quiero hacer un pedido:`, ``, `*Nombre:* ${form.nombre}`, `*Tipo de prenda:* ${form.prenda}`, `*Descripción:* ${form.descripcion}`, `*Talla:* ${form.talla}`, `*Color preferido:* ${form.color}`].join("\n");
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass = "w-full bg-black border border-white/15 text-white px-4 py-3 text-sm placeholder-white/30 focus:outline-none focus:border-primary transition-colors";

  return (
    <section id="pedido" className="py-16 md:py-28 bg-black border-t border-white/8">
      <div className="container mx-auto px-4 md:px-8 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 md:mb-12">
          <p className="text-primary font-display tracking-[0.3em] text-xs mb-2">— CONTÁCTANOS</p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-3">
            HAZ TU <span className="text-primary">PEDIDO</span>
          </h2>
          <p className="text-white/50 text-sm">Completa el formulario y te contactaremos por WhatsApp.</p>
          <div className="h-1 w-14 bg-primary mt-5" />
        </motion.div>

        <motion.form onSubmit={handleSubmit} data-testid="form-pedido" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">Tu Nombre *</label>
              <input type="text" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Ej: María García" required data-testid="input-nombre" className={inputClass} />
            </div>
            <div>
              <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">Tipo de Prenda *</label>
              <select name="prenda" value={form.prenda} onChange={handleChange} required data-testid="input-prenda" className={inputClass}>
                <option value="" disabled>Selecciona una opción</option>
                <option>Camiseta</option><option>Crop Top</option><option>Conjunto</option><option>Top</option><option>Otro</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">Descripción *</label>
            <textarea name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Describe el diseño, estilo, detalles especiales..." required rows={3} data-testid="input-descripcion" className={`${inputClass} resize-none`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">Talla *</label>
              <select name="talla" value={form.talla} onChange={handleChange} required data-testid="input-talla" className={inputClass}>
                <option value="" disabled>Talla</option>
                <option>XS</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option><option>Personalizada</option>
              </select>
            </div>
            <div>
              <label className="block text-white/50 font-display text-xs tracking-widest uppercase mb-2">Color *</label>
              <input type="text" name="color" value={form.color} onChange={handleChange} placeholder="Negro, Rojo..." required data-testid="input-color" className={inputClass} />
            </div>
          </div>
          <div className="pt-2">
            <button type="submit" data-testid="button-enviar-pedido" className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-display tracking-widest text-sm uppercase px-8 py-4 transition-colors">
              <SiWhatsapp className="text-lg" /> Enviar Pedido por WhatsApp
            </button>
            {submitted && <p className="text-green-400 text-xs mt-2">Redirigiendo a WhatsApp...</p>}
          </div>
        </motion.form>
      </div>
    </section>
  );
}

/* ─── CONTACT BANNER ─── */
function ContactSection() {
  return (
    <section id="contacto" className="py-16 md:py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-end opacity-10">
        <span className="text-[18vw] font-black text-black font-display leading-none pr-6">SDP</span>
      </div>
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black text-white leading-none mb-1">SÍGUENOS Y CONTÁCTANOS</h2>
            <p className="text-white/70 text-sm">Estamos en Instagram y WhatsApp para atenderte.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" data-testid="button-whatsapp" className="flex items-center justify-center gap-2 bg-black text-white font-display tracking-widest text-sm uppercase px-6 py-3.5 hover:bg-zinc-900 transition-colors">
              <SiWhatsapp className="text-lg" /> WhatsApp
            </a>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer" data-testid="button-instagram" className="flex items-center justify-center gap-2 bg-white text-black font-display tracking-widest text-sm uppercase px-6 py-3.5 hover:bg-zinc-100 transition-colors">
              <SiInstagram className="text-lg" /> @sadanpaz_moda
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/8 py-8 text-center">
      <div className="container mx-auto px-4">
        <img src={logoPath} alt="Sadanpaz" className="h-9 mx-auto mb-4 opacity-50" />
        <p className="text-white/25 font-display tracking-widest text-xs uppercase">Diseño · Confección · Estilo</p>
        <p className="text-white/15 text-xs mt-1.5 font-sans">© {new Date().getFullYear()} Sadanpaz. Hecho para destacar.</p>
      </div>
    </footer>
  );
}

/* ─── APP ROOT ─── */
function AppContent() {
  const [selectedPrenda, setSelectedPrenda] = useState<Prenda | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => { document.documentElement.classList.add("dark"); }, []);

  const handleAddToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) => c.prenda.title === item.prenda.title && c.talla === item.talla && c.color === item.color
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], cantidad: updated[idx].cantidad + item.cantidad };
        return updated;
      }
      return [...prev, item];
    });
    setSelectedPrenda(null);
    setCartOpen(true);
  }, []);

  const handleRemove = useCallback((i: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== i));
  }, []);

  const handleUpdateCantidad = useCallback((i: number, c: number) => {
    setCart((prev) => prev.map((item, idx) => idx === i ? { ...item, cantidad: c } : item));
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.cantidad, 0);

  return (
    <div className="min-h-screen w-full bg-background text-foreground selection:bg-primary selection:text-white">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <HeroSection />
      <GallerySection onSelectPrenda={setSelectedPrenda} />
      <CustomizeSection />
      <TestimonialsSection />
      <ComparteLookSection />
      <AboutSection />
      <FAQSection />
      <OrderSection />
      <ContactSection />
      <Footer />

      <a
        href={`https://wa.me/${WA_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="button-whatsapp-flotante"
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-[#25D366] hover:bg-[#1ebd5a] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95"
      >
        <SiWhatsapp size={26} />
      </a>

      <AnimatePresence>
        {selectedPrenda && (
          <ProductModal
            prenda={selectedPrenda}
            onClose={() => setSelectedPrenda(null)}
            onAddToCart={handleAddToCart}
            onSelectRelated={(p) => setSelectedPrenda(p)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            cart={cart}
            onClose={() => setCartOpen(false)}
            onRemove={handleRemove}
            onUpdateCantidad={handleUpdateCantidad}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={AppContent} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
