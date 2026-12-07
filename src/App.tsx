import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Menu,
  MessageCircle,
  PhoneCall,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { fallbackProducts } from '@/data/fallbackProducts';
import { getWhatsappHref, type ContactTopic, instagramHandle, instagramHref, phoneHref, phoneNumber } from '@/lib/contact';
import { normalizeText } from '@/lib/products';
import type { Product } from '@/types';
import { ProductCard, ProductSkeleton } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { ContactModal } from '@/components/ContactModal';

const LOAD_TIMEOUT_MS = 8000;

function readFiltersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return { category: params.get('categoria') ?? 'Todos', search: params.get('buscar') ?? '' };
}

function App() {
  // Con Supabase configurado se espera a los datos reales (se ven tarjetas de carga); si no, va el respaldo local.
  const [products, setProducts] = useState<Product[]>(supabase ? [] : fallbackProducts);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [activeCategory, setActiveCategory] = useState(() => readFiltersFromUrl().category);
  const [search, setSearch] = useState(() => readFiltersFromUrl().search);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [contactProduct, setContactProduct] = useState<Product | null>(null);
  const [contactTopic, setContactTopic] = useState<ContactTopic>('general');
  const [contactOpen, setContactOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = selectedProduct || contactOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct, contactOpen]);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);

    async function loadProducts() {
      if (!supabase) return;

      try {
        const { data, error } = await supabase
          .from('catalog_products')
          .select('id, name, category, description, details, sizes, colors, badge, image_url, image_urls, sort_order')
          .order('sort_order', { ascending: true })
          .abortSignal(controller.signal);

        if (error) {
          console.warn('Supabase devolvió un error, se usa el catálogo local.', error.message);
        } else if (data && data.length > 0) {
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
          return;
        }
        setProducts(fallbackProducts);
      } catch (error) {
        console.error('No se pudo cargar el catálogo, se usa el local.', error);
        setProducts(fallbackProducts);
      } finally {
        window.clearTimeout(timeout);
        setIsLoading(false);
      }
    }

    void loadProducts();
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const categories = ['Todos', ...Array.from(new Set(products.map((product) => product.category)))];
  // Si la categoría de la URL no existe (o ya no existe), se muestra todo.
  const currentCategory = categories.includes(activeCategory) ? activeCategory : 'Todos';

  // El filtro y la búsqueda quedan en la URL para poder compartir el link (no suma entradas al historial).
  useEffect(() => {
    if (isLoading) return;
    const params = new URLSearchParams();
    if (currentCategory !== 'Todos') params.set('categoria', currentCategory);
    if (search.trim()) params.set('buscar', search.trim());
    const query = params.toString();
    const url = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', url);
  }, [currentCategory, search, isLoading]);

  const visibleProducts = useMemo(() => {
    const normalizedSearch = normalizeText(search);

    return products.filter((product) => {
      const matchesCategory = currentCategory === 'Todos' || product.category === currentCategory;
      const matchesSearch = !normalizedSearch || normalizeText(`${product.name} ${product.category} ${product.description} ${product.colors.join(' ')}`).includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [currentCategory, products, search]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const openContact = (product?: Product, topic: ContactTopic = 'general') => {
    setSelectedProduct(null);
    setContactProduct(product ?? null);
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <div className="site-shell">
      <div className="topline"><span>Necochea · Tandil</span><span>Consultas: {phoneNumber}</span></div>

      <header className="site-header">
        <button className="brand" onClick={() => scrollTo('inicio')} aria-label="Volver al inicio">
          <img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="" width={40} height={40} />
          <span>OFICIA</span>
        </button>
        <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Principal">
          <button onClick={() => scrollTo('coleccion')}>Productos</button>
          <button onClick={() => scrollTo('contacto')}>Contacto</button>
        </nav>
        <button className="header-cta" onClick={() => openContact()}>Consultar <PhoneCall size={16} /></button>
        <button className="menu-toggle" onClick={() => setMenuOpen((current) => !current)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-nav">{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </header>

      <main>
        <section className="intro section-pad" id="inicio">
          <div className="intro-copy">
            <span className="section-label">OFICIA · Ropa de trabajo</span>
            <h1>Indumentaria para tu <em>equipo.</em></h1>
            <p>Remeras, buzos, camperas, delantales, pantalones y accesorios para carnicerías, panaderías y comercios.</p>
            <div className="intro-actions"><button className="button button-dark" onClick={() => scrollTo('coleccion')}>Ver productos <ArrowUpRight size={16} /></button><button className="link-button" onClick={() => scrollTo('nosotros')}>Nosotros y personalización</button></div>
          </div>
          <aside className="intro-info">
            <div className="intro-info-logo"><img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="OFICIA" width={46} height={46} /></div>
            <div><strong>Atención directa</strong><p>Consultá talles, colores, precios y disponibilidad.</p></div>
            <button className="button button-green" onClick={() => openContact()}><PhoneCall size={16} /> Consultar</button>
          </aside>
        </section>

        <section className="catalog section-pad" id="coleccion">
          <div className="section-heading"><div><span className="section-label">Catálogo</span><h2>Productos</h2></div><p>Elegí un producto para ver sus colores y detalles.</p></div>
          <div className="catalog-toolbar">
            <div className="category-tabs">
              {categories.map((category) => (
                <button key={category} className={currentCategory === category ? 'category-tab active' : 'category-tab'} aria-pressed={currentCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>
              ))}
            </div>
            <label className="search-box"><Search size={16} /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar producto o color" aria-label="Buscar producto o color" /></label>
          </div>

          {isLoading ? (
            <div className="product-grid" role="status" aria-label="Preparando los productos">
              {Array.from({ length: 4 }, (_, i) => <ProductSkeleton key={i} />)}
            </div>
          ) : visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} onConsult={openContact} />)}
            </div>
          ) : (
            <div className="catalog-empty"><SlidersHorizontal size={22} /><p>No encontramos productos con esa búsqueda.</p><button onClick={() => { setSearch(''); setActiveCategory('Todos'); }}>Ver todos</button></div>
          )}
          {!isLoading && <div className="catalog-footer"><span aria-live="polite">{visibleProducts.length} {visibleProducts.length === 1 ? 'producto' : 'productos'}</span></div>}
        </section>

        <section className="about-strip section-pad" id="nosotros"><div><span className="section-label">Sobre OFICIA</span><h2>Ropa simple para trabajar cómodo.</h2></div><p>Somos un emprendimiento familiar de indumentaria profesional. Consultanos y te ayudamos a elegir lo que necesitás para tu equipo.</p></section>

        <section className="logo-strip section-pad">
          <div><span className="section-label">Personalización</span><h2>Tu logo en cada prenda.</h2></div>
          <div className="logo-strip-copy">
            <p>Podemos colocar el logotipo de tu empresa en remeras, buzos, camperas, delantales y más, para que tu equipo se vea unificado y profesional.</p>
            <button className="button button-dark" onClick={() => openContact(undefined, 'logo')}>Consultar por mi logo <ArrowUpRight size={16} /></button>
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto">
          <div className="contact-card">
            <div><span className="section-label">Contacto</span><h2>¿Querés hacer una consulta?</h2></div>
            <div className="contact-action">
              <p>Consultá por talles, colores, precios y disponibilidad.</p>
              <a className="contact-phone" href={phoneHref}><PhoneCall size={19} /><strong>{phoneNumber}</strong></a>
              <a className="button button-dark" href={getWhatsappHref()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Escribir por WhatsApp</a>
              <a className="contact-instagram" href={instagramHref} target="_blank" rel="noreferrer"><Instagram size={17} /> Seguinos en Instagram <span>{instagramHandle}</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad">
        <div className="footer-brand"><img src="/images/Emblema_vintage_OFICIA_en_verde_oliva.png" alt="" width={38} height={38} /><div><strong>OFICIA</strong><span>Indumentaria profesional</span><span>Necochea · Tandil</span><a className="footer-instagram" href={instagramHref} target="_blank" rel="noreferrer" aria-label="Instagram de OFICIA"><Instagram size={14} /> {instagramHandle}</a></div></div>
      </footer>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onConsult={openContact} />}
      {contactOpen && <ContactModal product={contactProduct} topic={contactTopic} onClose={() => setContactOpen(false)} />}
    </div>
  );
}

export default App;
