import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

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
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan sistem.',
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
        <div className="min-h-screen bg-studio-canvas text-studio-ink flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-studio-surface rounded-3xl p-8 border border-studio-border text-center shadow-studio-lg">
            <div className="w-12 h-12 rounded-2xl bg-shutter-soft border border-shutter-border text-shutter mx-auto mb-5 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-studio-ink mb-2">
              Terjadi Kendala Sistem
            </h2>
            <p className="text-sm text-studio-subtle mb-6 leading-relaxed">
              Aplikasi mengalami kendala tak terduga saat memproses tampilan atau kanvas. Tenang, perangkat dan foto lokal Anda tetap aman.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border border-studio-border bg-studio-surface hover:bg-studio-muted text-studio-ink font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                Coba Lagi
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl bg-shutter hover:bg-shutter-hover text-white font-semibold text-sm shadow-shutter transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Muat Ulang Halaman</span>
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
