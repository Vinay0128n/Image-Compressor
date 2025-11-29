import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const CompressionOptions = ({ value, onChange }) => {
    const options = [
        { value: 0.8, label: 'Light', desc: 'Best Quality' },
        { value: 0.6, label: 'Balanced', desc: 'Good Quality' },
        { value: 0.4, label: 'High', desc: 'Small Size' },
        { value: 0.2, label: 'Extreme', desc: 'Tiny Size' },
    ];

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mx-auto mt-8">
            {options.map((option) => (
                <motion.button
                    key={option.value}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onChange(option.value)}
                    className={clsx(
                        "relative p-4 rounded-2xl border transition-all duration-300 text-left overflow-hidden group",
                        value === option.value
                            ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                            : "border-white/10 bg-surface/30 hover:border-primary/30 hover:bg-surface/50"
                    )}
                >
                    <div className="relative z-10">
                        <div className={clsx(
                            "text-lg font-bold mb-1 transition-colors",
                            value === option.value ? "text-primary" : "text-white"
                        )}>
                            {option.label}
                        </div>
                        <div className="text-sm text-gray-400">
                            {option.desc}
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                            ~{Math.round((1 - option.value) * 100)}% reduction
                        </div>
                    </div>

                    {/* Selection Indicator */}
                    {value === option.value && (
                        <motion.div
                            layoutId="activeOption"
                            className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"
                            initial={false}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                    )}
                </motion.button>
            ))}
        </div>
    );
};

export default CompressionOptions;
