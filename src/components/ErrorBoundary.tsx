import { Component, type ErrorInfo, type ReactNode } from 'react';
import { phoneHref, phoneNumber } from '@/lib/contact';

type State = { failed: boolean };

// Si algo falla al dibujar la página, se muestra un aviso con el teléfono en vez de una pantalla en blanco.
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error al mostrar la página.', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="error-screen">
        <h1>Algo salió mal.</h1>
        <p>Probá recargar la página o consultanos directamente por teléfono.</p>
        <div className="error-actions">
          <button className="button button-dark" onClick={() => window.location.reload()}>Recargar</button>
          <a className="button button-green" href={phoneHref}>Llamar al {phoneNumber}</a>
        </div>
      </div>
    );
  }
}
