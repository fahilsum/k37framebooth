import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: ''
  };

  public static getDerivedStateFromError(error: Error): State {
    return { 
      hasError: true, 
      errorMessage: error?.message || 'Terjadi kesalahan sistem.' 
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-800 text-white flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/20 text-center shadow-2xl">
            <span className="text-4xl md:text-5xl mb-3 block">⚠️</span>
            <h2 className="text-xl md:text-2xl font-bold mb-2">Terjadi Kendala Sistem</h2>
            <p className="text-sm text-pink-100/80 mb-6 leading-relaxed">
              Aplikasi mengalami kendala tak terduga saat memproses tampilan atau kanvas. Tenang, perangkat Anda tetap aman.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto bg-white/20 hover:bg-white/30 text-white font-medium px-5 py-2.5 rounded-xl border border-white/25 transition cursor-pointer text-sm"
              >
                Coba Lagi
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg transition cursor-pointer text-sm"
              >
                Muat Ulang Halaman
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
