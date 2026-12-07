import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Menu,
  MessageCircle,
  PhoneCall,
  Search,
  Shirt,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { createPortal } from 'react-dom';
import { supabase } from '@/lib/supabase';

type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  badge: string | null;
  image_url: string | null;
  image_urls?: string[];
  sort_order: number;
};

// Respaldo: se muestra si Supabase no está configurado o falla.
const fallbackProducts: Product[] = [
  {
    id: 'fallback-1',
    name: 'Remeras clásicas',
    category: 'Remeras',
    description: 'Remeras lisas para uso diario y equipos de trabajo.',
    details: ['Tela cómoda', 'Corte clásico', 'Ideales para uniformar'],
    sizes: ['S a XXL'],
    colors: ['Blanco', 'Negro', 'Azul', 'Gris', 'Gris melange', 'Gris topo', 'Verdes', 'Bordo'],
    badge: 'Más elegidas',
    image_url: null,
    image_urls: ['/images/remera.jpg', '/images/remeras.jpg'],
    sort_order: 1,
  },
  {
    id: 'fallback-2',
    name: 'Buzo cuello redondo',
    category: 'Buzos',
    description: 'Buzo de cuello redondo para trabajar cómodo todo el año.',
    details: ['Algodón y acetato', 'Cuello redondo', 'Abrigo liviano'],
    sizes: ['S a XXL'],
    colors: ['Blanco', 'Negro', 'Azul', 'Rojo', 'Verde'],
    badge: null,
    image_url: null,
    image_urls: ['/images/image.png', '/images/buzo.png'],
    sort_order: 2,
  },
  {
    id: 'fallback-3',
    name: 'Camperas',
    category: 'Camperas',
    description: 'Camperas prácticas para completar el uniforme de tu equipo.',
    details: ['Cierre frontal', 'Uso diario', 'Corte cómodo'],
    sizes: ['S a XXL'],
    colors: ['Blanco', 'Negro', 'Azul', 'Rojo', 'Verde'],
    badge: null,
    image_url: null,
    image_urls: ['/images/foto_1_pro_(1).png', '/images/foto_3_pro.png'],
    sort_order: 3,
  },
  {
    id: 'fallback-4',
    name: 'Delantales',
    category: 'Delantales',
    description: 'Delantales para carnicerías, panaderías y gastronomía.',
    details: ['Modelos de trabajo', 'Bolsillos prácticos', 'Colores a consultar'],
    sizes: ['Consultar'],
    colors: ['Múltiples colores a consultar'],
    badge: null,
    image_url: null,
    image_urls: ['/images/delantal_rojo.jpg', '/images/segunda_delantal_rojo.jpg'],
    sort_order: 4,
  },
  {
    id: 'fallback-5',
    name: 'Pantalones náuticos',
    category: 'Pantalones',
    description: 'Pantalones resistentes y cómodos para acompañar la jornada.',
    details: ['Tela Arsiel en blanco', 'Calce cómodo', 'Uso profesional'],
    sizes: ['Consultar'],
    colors: ['Blanco', 'Negro', 'Azul'],
    badge: null,
    image_url: null,
    image_urls: ['/images/pantalon_2.jpg', '/images/pantalon_1.jpg'],
    sort_order: 5,
  },
  {
    id: 'fallback-6',
    name: 'Delantal de mujer',
    category: 'Delantales',
    description: 'Ponchito cómodo para trabajar con una presentación prolija.',
    details: ['Modelo ponchito', 'Calce cómodo', 'Varios colores'],
    sizes: ['Consultar'],
    colors: ['Consultar'],
    badge: null,
    image_url: null,
    image_urls: ['/images/ponchito_1.jpg', '/images/ponchito_2.jpg'],
    sort_order: 6,
  },
  {
    id: 'fallback-7',
    name: 'Cofias',
    category: 'Accesorios',
    description: 'Cofias para completar la indumentaria profesional.',
    details: ['Ajuste cómodo', 'Tela liviana', 'Uso gastronómico'],
    sizes: ['Talle único'],
    colors: ['Consultar'],
    badge: null,
    image_url: null,
    image_urls: ['/images/cofia_2.jpg', '/images/cofia_1.jpg'],
    sort_order: 7,
  },
  {
    id: 'fallback-8',
    name: 'Camperas de abrigo',
    category: 'Abrigo',
    description: 'Abrigo para trabajar cómodo durante los días de frío.',
    details: ['Abrigo para exterior', 'Calce cómodo', 'Ideal para equipos'],
    sizes: ['Consultar'],
    colors: ['Consultar'],
    badge: null,
    image_url: '/images/campera_de_abrigo.jpg',
    sort_order: 8,
  },
];

const phoneNumber = '2262 492570';
const phoneHref = 'tel:+542262492570';
const whatsappHref = 'https://wa.me/542262492570';

function getWhatsappHref(product: Product | null = null): string {
  if (!product) return whatsappHref;

  const message = `Hola! Quería consultar sobre ${product.name}.`;
  return `${whatsappHref}?text=${encodeURIComponent(message)}`;
}

function getProductImages(product: Product): string[] {
  if (product.image_urls && product.image_urls.length > 0) {
    return product.image_urls;
  }

  return product.image_url ? [product.image_url] : [];
}

function ProductArtwork({ product }: { product: Product }) {
  const image = getProductImages(product)[0];

  if (image) {
    return <img src={image} alt={product.name} className="product-image" />;
  }

  return (
    <div className="product-placeholder">
      <Shirt size={28} strokeWidth={1.3} />
      <span>Foto pendiente</span>
    </div>
  );
}

function ProductCarousel({ product }: { product: Product }) {
  const images = getProductImages(product);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  if (images.length === 0) {
    return <div className="modal-visual"><ProductArtwork product={product} /></div>;
  }

  const go = (step: number) => setIndex((current) => (current + step + images.length) % images.length);

  const handleTouchEnd = (clientX: number) => {
    if (touchStart === null) return;
    const delta = clientX - touchStart;
    if (Math.abs(delta) > 40) go(delta < 0 ? 1 : -1);
    setTouchStart(null);
  };

  return (
    <div
      className="modal-visual carousel"
      onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
      onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {images.map((image, i) => (
          <div className="carousel-slide" key={image}>
            <img src={image} alt={`${product.name} ${i + 1}`} draggable={false} onClick={() => setZoomed(true)} />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button className="carousel-arrow prev" onClick={() => go(-1)} aria-label="Foto anterior"><ChevronLeft size={26} /></button>
          <button className="carousel-arrow next" onClick={() => go(1)} aria-label="Foto siguiente"><ChevronRight size={26} /></button>
          <div className="carousel-dots">
            {images.map((image, i) => (
              <button key={image} className={i === index ? 'carousel-dot active' : 'carousel-dot'} onClick={() => setIndex(i)} aria-label={`Ver foto ${i + 1}`} />
            ))}
          </div>
        </>
      )}
      {zoomed && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setZoomed(false)}>
          <button className="modal-close" onClick={() => setZoomed(false)} aria-label="Cerrar foto"><X size={32} strokeWidth={1.5} /></button>
          <img
            src={images[index]}
            alt={`${product.name} ${index + 1}`}
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => handleTouchEnd(event.changedTouches[0].clientX)}
          />
          {images.length > 1 && (
            <>
              <button className="carousel-arrow prev" onClick={(event) => { event.stopPropagation(); go(-1); }} aria-label="Foto anterior"><ChevronLeft size={26} /></button>
              <button className="carousel-arrow next" onClick={(event) => { event.stopPropagation(); go(1); }} aria-label="Foto siguiente"><ChevronRight size={26} /></button>
            </>
          )}
        </div>,
        document.body,
      )}
    </div>
  );
}

function App() {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactProduct, setContactProduct] = useState<Product | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = selectedProduct || contactOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct, contactOpen]);

  // El botón "atrás" del navegador cierra el modal en vez de salir de la página.
  const modalOpen = Boolean(selectedProduct) || contactOpen;
  useEffect(() => {
    if (!modalOpen) return;
    window.history.pushState({ modal: true }, '');
    const onPop = () => {
      setSelectedProduct(null);
      setContactOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      if (window.history.state?.modal) window.history.back();
    };
  }, [modalOpen]);

  useEffect(() => {
    async function loadProducts() {
      if (!supabase) return;

      try {
        const { data, error } = await supabase
          .from('catalog_products')
          .select('id, name, category, description, details, sizes, colors, badge, image_url, image_urls, sort_order')
          .order('sort_order', { ascending: true });

        if (!error && data && data.length > 0) {
          // Si falta algún dato en Supabase se completa con valores vacíos para no romper la página.
          setProducts(
            (data as Partial<Product>[]).map((row) => ({
              id: String(row.id),
              name: row.name ?? '',
              category: row.category ?? 'Otros',
              description: row.description ?? '',
              details: row.details ?? [],
              sizes: row.sizes ?? [],
              colors: row.colors ?? [],
              badge: row.badge ?? null,
              image_url: row.image_url ?? null,
              image_urls: row.image_urls ?? [],
              sort_order: row.sort_order ?? 0,
            })),
          );
        }
      } catch (error) {
        console.error('No se pudo cargar el catálogo, se usa el local.', error);
      } finally {
        setIsLoading(false);
      }
    }

    void loadProducts();
  }, []);

  const categories = ['Todos', ...Array.from(new Set(products.map((product) => product.category)))];
  const visibleProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesSearch = !normalizedSearch || `${product.name} ${product.category} ${product.description} ${product.colors.join(' ')}`.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, products, search]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const openContact = (product?: Product) => {
    setSelectedProduct(null);
    setContactProduct(product ?? null);
    setContactOpen(true);
  };

  return (
    <div className="site-shell">
      <div className="topline"><span>Necochea · Tandil</span><span>Consultas: {phoneNumber}</span></div>

      <header className="site-header">
        <button className="brand" onClick={() => scrollTo('inicio')} aria-label="Volver al inicio">
          <img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="OFICIA Indumentaria Profesional" />
          <span>OFICIA</span>
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <button onClick={() => scrollTo('coleccion')}>Productos</button>
          <button onClick={() => scrollTo('contacto')}>Contacto</button>
        </nav>
        <button className="header-cta" onClick={() => openContact()}>Consultar <PhoneCall size={16} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((current) => !current)} aria-label="Abrir menú">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main>
        <section className="intro section-pad" id="inicio">
          <div className="intro-copy">
            <span className="section-label">OFICIA · Ropa de trabajo</span>
            <h1>Indumentaria para tu <em>equipo.</em></h1>
            <p>Remeras, buzos, camperas, delantales, pantalones y accesorios para carnicerías, panaderías y comercios.</p>
            <div className="intro-actions"><button className="button button-dark" onClick={() => scrollTo('coleccion')}>Ver productos <ArrowUpRight size={16} /></button></div>
          </div>
          <aside className="intro-info"><div className="intro-info-logo"><img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="OFICIA" /></div><div><strong>Atención directa</strong><p>Consultá talles, colores, precios y disponibilidad.</p></div><button className="button button-green" onClick={() => openContact()}><PhoneCall size={16} /> Consultar</button></aside>
        </section>

        <section className="catalog section-pad" id="coleccion">
          <div className="section-heading"><div><span className="section-label">Catálogo</span><h2>Productos</h2></div><p>Elegí un producto para ver sus colores y detalles.</p></div>
          <div className="catalog-toolbar"><div className="category-tabs">{categories.map((category) => <button key={category} className={activeCategory === category ? 'category-tab active' : 'category-tab'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar producto o color" aria-label="Buscar producto o color" /></label></div>

          {isLoading ? <div className="catalog-empty"><SlidersHorizontal size={22} /><p>Preparando los productos...</p></div> : visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id} onClick={() => setSelectedProduct(product)}><button className="product-image-wrap" aria-label={`Ver ${product.name}`}>{product.badge && <span className="product-badge">{product.badge}</span>}<ProductArtwork product={product} /></button><div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p><span className="product-colors">{product.colors.join(' · ')}</span><div className="product-actions"><button className="product-link">Más información <ChevronRight size={14} /></button><button className="product-consult" onClick={(event) => { event.stopPropagation(); openContact(product); }}>Consultar</button></div></div></article>)}</div> : <div className="catalog-empty"><Search size={22} /><p>No encontramos productos con esa búsqueda.</p><button onClick={() => { setSearch(''); setActiveCategory('Todos'); }}>Ver todos</button></div>}
          <div className="catalog-footer"><span><Sparkles size={14} /> Colección disponible</span><span>{visibleProducts.length} productos</span></div>
        </section>

        <section className="about-strip section-pad"><div><span className="section-label">Sobre OFICIA</span><h2>Ropa simple para trabajar cómodo.</h2></div><p>Somos un emprendimiento familiar de indumentaria profesional. Consultanos y te ayudamos a elegir lo que necesitás para tu equipo.</p></section>

        <section className="contact-section section-pad" id="contacto"><div className="contact-card"><div><span className="section-label">Contacto</span><h2>¿Querés hacer una consulta?</h2></div><div className="contact-action"><p>Consultá por talles, colores, precios y disponibilidad.</p><a className="contact-phone" href={phoneHref}><PhoneCall size={19} /><strong>{phoneNumber}</strong></a><a className="button button-dark" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Escribir por WhatsApp</a></div></div></section>
      </main>

      <footer className="site-footer section-pad"><div className="footer-brand"><img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="OFICIA" /><div><strong>OFICIA</strong><span>Indumentaria profesional</span><span>Necochea · Tandil</span></div></div></footer>

      {selectedProduct && <div className="modal-backdrop" role="presentation" onClick={() => setSelectedProduct(null)}><div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Cerrar"><X size={32} strokeWidth={1.5} /></button><ProductCarousel key={selectedProduct.id} product={selectedProduct} /><div className="modal-content"><span className="product-category">{selectedProduct.category}</span><h2 id="product-title">{selectedProduct.name}</h2><p>{selectedProduct.description}</p><div className="modal-rule" /><div className="detail-list">{selectedProduct.details.map((detail) => <span key={detail}><Check size={14} /> {detail}</span>)}</div><div className="modal-meta"><div><small>Talles</small><strong>{selectedProduct.sizes.join(' · ')}</strong></div><div><small>Colores</small><strong>{selectedProduct.colors.join(' · ')}</strong></div></div><button className="button button-dark modal-button" onClick={() => openContact(selectedProduct)}>Consultar este producto <PhoneCall size={16} /></button></div></div></div>}

      {contactOpen && <div className="modal-backdrop" role="presentation" onClick={() => setContactOpen(false)}><div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setContactOpen(false)} aria-label="Cerrar"><X size={32} strokeWidth={1.5} /></button><PhoneCall className="contact-modal-icon" size={27} /><span className="section-label">Contacto directo</span><h2 id="contact-title">Hablemos de tu pedido.</h2>{contactProduct && <p className="contact-selected">Producto: <strong>{contactProduct.name}</strong></p>}<p className="contact-modal-text">Llamanos o escribinos para consultar talles, colores, precios y disponibilidad.</p><a className="contact-option" href={phoneHref}><PhoneCall size={19} /><span><small>Teléfono</small><strong>{phoneNumber}</strong></span><ArrowUpRight size={16} /></a><a className="contact-option whatsapp" href={getWhatsappHref(contactProduct)} target="_blank" rel="noreferrer"><MessageCircle size={19} /><span><small>WhatsApp</small><strong>Escribir ahora</strong></span><ArrowUpRight size={16} /></a></div></div>}
    </div>
  );
}

export default App;
