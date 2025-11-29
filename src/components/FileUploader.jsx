import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, File, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

const FileUploader = ({ onFileSelect, acceptedFileTypes, label, file, onClear }) => {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            onFileSelect(acceptedFiles[0]);
        }
    }, [onFileSelect]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: acceptedFileTypes,
        maxFiles: 1,
        multiple: false
    });

    return (
        <div className="w-full max-w-2xl mx-auto">
            <AnimatePresence mode="wait">
                {!file ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        {...getRootProps()}
                        className={clsx(
                            "relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300 group overflow-hidden",
                            isDragActive
                                ? "border-primary bg-primary/10 scale-[1.02]"
                                : "border-white/20 hover:border-primary/50 hover:bg-white/5"
                        )}
                    >
                        <input {...getInputProps()} />

                        <div className="relative z-10 flex flex-col items-center gap-4">
                            <div className={clsx(
                                "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300",
                                isDragActive ? "bg-primary text-white" : "bg-surface text-primary group-hover:scale-110"
                            )}>
                                <Upload size={32} />
                            </div>

                            <div>
                                <h3 className="text-xl font-bold mb-2">
                                    {isDragActive ? "Drop it here!" : label}
                                </h3>
                                <p className="text-gray-400">
                                    Drag & drop or <span className="text-primary">browse</span>
                                </p>
                            </div>
                        </div>

                        {/* Animated Background Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="relative bg-surface/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 flex items-center gap-6"
                    >
                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg">
                            <File className="text-white" size={32} />
                        </div>

                        <div className="flex-grow overflow-hidden">
                            <h3 className="text-lg font-bold truncate">{file.name}</h3>
                            <p className="text-sm text-gray-400">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                        </div>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onClear();
                            }}
                            className="p-3 rounded-full hover:bg-white/10 text-gray-400 hover:text-red-400 transition-colors"
                        >
                            <X size={24} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FileUploader;
