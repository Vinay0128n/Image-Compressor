import React from 'react';

const Footer = () => {
    return (
        <footer className="border-t border-white/10 bg-background py-8 mt-auto">
            <div className="container mx-auto px-6 text-center text-gray-400">
                <p>&copy; {new Date().getFullYear()} CompressX. All rights reserved.</p>
                <p className="text-sm mt-2">Premium Image & PDF Compression Tool</p>
            </div>
        </footer>
    );
};

export default Footer;
