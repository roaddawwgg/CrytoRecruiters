import '../../styles/globals.css';

export const metadata = {
    title: 'AI Crypto Jobs Ticker',
    description: 'Real-time cryptocurrency job listings with AI-powered insights'
};

export default function CryptoTickerLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-white bg-blue-900 overflow-hidden">
                {children}
            </body>
        </html>
    );
}
