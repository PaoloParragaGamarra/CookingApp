/**
 * ErrorBoundary Component
 * Catches JavaScript errors and displays fallback UI
 */

import { Component, type ReactNode, type ErrorInfo } from 'react';
import { Button } from '../../ui/Button';
import styles from './ErrorBoundary.module.css';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null,
        };
    }

    static getDerivedStateFromError(error: Error): Partial<State> {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        this.setState({ errorInfo });
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
    };

    handleReload = () => {
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className={styles.container}>
                    <div className={styles.content}>
                        <span className={styles.icon}>😵</span>
                        <h1 className={styles.title}>Oops! Something went wrong</h1>
                        <p className={styles.description}>
                            We're sorry, but something unexpected happened. Please try again.
                        </p>
                        {import.meta.env.DEV && this.state.error && (
                            <details className={styles.details}>
                                <summary>Error Details</summary>
                                <pre className={styles.errorText}>
                                    {this.state.error.toString()}
                                    {this.state.errorInfo?.componentStack}
                                </pre>
                            </details>
                        )}
                        <div className={styles.actions}>
                            <Button variant="outline" onClick={this.handleReset}>
                                Try Again
                            </Button>
                            <Button variant="primary" onClick={this.handleReload}>
                                Reload Page
                            </Button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
