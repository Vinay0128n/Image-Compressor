import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image as ImageIcon, FileText, ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="text-center max-w-4xl mx-auto"
            >
                <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary">
                    <Sparkles size={16} />
                    <span>Premium File Compression</span>
                </motion.div>

                <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                    Compress Files <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
                        Without Losing Quality
                    </span>
                </motion.h1>

                <motion.p variants={itemVariants} className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                    The most advanced compression tool for your creative needs.
                    Reduce file size up to 80% while maintaining professional quality.
                </motion.p>

                <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    <Link to="/image-compressor" className="group relative p-8 rounded-3xl bg-surface/50 border border-white/10 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-primary/20 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <ImageIcon size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Compress Images</h3>
                            <p className="text-gray-400 mb-6">JPG, PNG, WebP</p>
                            <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all">
                                Start Compressing <ArrowRight size={18} />
                            </div>
                        </div>
                    </Link>

                    <Link to="/pdf-compressor" className="group relative p-8 rounded-3xl bg-surface/50 border border-white/10 hover:border-secondary/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10 flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-secondary/20 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <FileText size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-2">Compress PDF</h3>
                            <p className="text-gray-400 mb-6">Professional Documents</p>
                            <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-4 transition-all">
                                Start Compressing <ArrowRight size={18} />
                            </div>
                        </div>
                    </Link>
                </motion.div>

                <motion.div variants={itemVariants} className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                        <Zap className="text-yellow-400 mb-4" size={24} />
                        <h4 className="text-lg font-bold mb-2">Lightning Fast</h4>
                        <p className="text-gray-400 text-sm">Client-side processing means your files never leave your device.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                        <Shield className="text-green-400 mb-4" size={24} />
                        <h4 className="text-lg font-bold mb-2">Secure & Private</h4>
                        <p className="text-gray-400 text-sm">No server uploads. Your data stays completely private.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                        <Sparkles className="text-purple-400 mb-4" size={24} />
                        <h4 className="text-lg font-bold mb-2">High Quality</h4>
                        <p className="text-gray-400 text-sm">Smart algorithms maintain visual quality while reducing size.</p>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Home;
