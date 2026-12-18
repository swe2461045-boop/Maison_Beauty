import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('Maison Beauty React render error:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{ maxWidth: 760, margin: '70px auto', padding: 24, fontFamily: 'Arial, sans-serif', color: '#332b29' }}>
          <h1 style={{ fontSize: 28 }}>Сайт ачаалахад алдаа гарлаа</h1>
          <p>Доорх алдааны мэдээллийг хуулж хөгжүүлэгчид илгээнэ үү.</p>
          <pre style={{ whiteSpace: 'pre-wrap', background: '#f4e9e4', padding: 16, borderRadius: 8 }}>{String(this.state.error?.stack || this.state.error)}</pre>
          <button onClick={() => window.location.reload()} style={{ padding: '12px 18px', cursor: 'pointer' }}>Дахин ачаалах</button>
        </main>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    </AppErrorBoundary>
  </React.StrictMode>
);
