import { useEffect, useRef } from 'react';

// Entrada de historial pendiente de retroceder. Si otra capa se abre en el mismo momento
// (por ejemplo del detalle del producto al contacto) reutiliza la entrada en vez de apilar otra.
let pendingBack: number | undefined;

/**
 * Hace que el botón "atrás" del navegador cierre la capa (modal, lightbox) en vez de salir de la página.
 * Cada capa abierta suma un nivel al historial; "atrás" cierra solo la de más arriba.
 */
export function useHistoryLayer(onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; });

  useEffect(() => {
    let depth: number;
    if (pendingBack !== undefined) {
      window.clearTimeout(pendingBack);
      pendingBack = undefined;
      depth = window.history.state?.layer ?? 1;
    } else {
      depth = (window.history.state?.layer ?? 0) + 1;
      window.history.pushState({ layer: depth }, '');
    }

    const onPop = () => {
      if ((window.history.state?.layer ?? 0) < depth) onCloseRef.current();
    };
    window.addEventListener('popstate', onPop);

    return () => {
      window.removeEventListener('popstate', onPop);
      if ((window.history.state?.layer ?? 0) >= depth) {
        pendingBack = window.setTimeout(() => {
          pendingBack = undefined;
          window.history.back();
        }, 0);
      }
    };
  }, []);
}
