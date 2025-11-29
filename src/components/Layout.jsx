import React from 'react';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-background text-white selection:bg-primary/30">
            <Header />
            <main className="flex-grow pt-24 pb-12 px-6 container mx-auto">
                {children}
            </main>
            <Footer />

            {/* Background Gradients */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse-fast" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-fast" style={{ animationDelay: '1s' }} />
            </div>
        </div>
    );
};

export default Layout;
