import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileCode2, Image as ImageIcon, FileText } from 'lucide-react';
import { clsx } from 'clsx';

const Header = () => {
    const location = useLocation();

    const NavLink = ({ to, icon: Icon, children }) => {
        const isActive = location.pathname === to;
        return (
            <Link
                to={to}
                className={clsx(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300",
                    isActive
                        ? "bg-primary/20 text-primary shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                )}
            >
                <Icon size={18} />
                <span className="font-medium">{children}</span>
            </Link>
        );
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    <FileCode2 className="text-primary" />
                    <span>Compress<span className="text-white">X</span></span>
                </Link>

                <nav className="hidden md:flex items-center gap-2">
                    <NavLink to="/" icon={FileCode2}>Home</NavLink>
                    <NavLink to="/image-compressor" icon={ImageIcon}>Image</NavLink>
                    <NavLink to="/pdf-compressor" icon={FileText}>PDF</NavLink>
                </nav>
            </div>
        </header>
    );
};

export default Header;
