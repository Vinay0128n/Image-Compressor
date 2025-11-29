import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import imageCompression from 'browser-image-compression';
import FileUploader from '../components/FileUploader';
import CompressionOptions from '../components/CompressionOptions';

const ImageCompressor = () => {
    const [file, setFile] = useState(null);
    const [compressedFile, setCompressedFile] = useState(null);
    const [isCompressing, setIsCompressing] = useState(false);
    const [compressionLevel, setCompressionLevel] = useState(0.6);
    const [error, setError] = useState(null);

    const handleFileSelect = (selectedFile) => {
        setFile(selectedFile);
        setCompressedFile(null);
        setError(null);
    };

    const handleCompress = async () => {
        if (!file) return;

        setIsCompressing(true);
        setError(null);

        try {
            // Determine settings based on compression level
            let maxDimension;
            let targetSizeMB = file.size / 1024 / 1024; // Start with original size in MB

            if (compressionLevel >= 0.8) {
                // Light Compression (0.8):
                // - Keep original resolution (no resizing)
                // - Use high quality
                // - Don't aggressively target a small file size
                maxDimension = undefined;
                targetSizeMB = targetSizeMB * 0.9; // Slight reduction target
            } else if (compressionLevel >= 0.6) {
                // Balanced (0.6):
                // - Keep original resolution (no resizing)
                // - Moderate size reduction via quality
                maxDimension = undefined;
                targetSizeMB = targetSizeMB * 0.6;
            } else if (compressionLevel >= 0.4) {
                // High (0.4):
                // - Cap at 2K resolution (2560px)
                // - Significant size reduction
                maxDimension = 2560;
                targetSizeMB = targetSizeMB * 0.4;
            } else {
                // Extreme (0.2):
                // - Cap at 720p
                // - Maximum size reduction
                maxDimension = 1024;
                targetSizeMB = targetSizeMB * 0.2;
            }

            const options = {
                maxSizeMB: targetSizeMB,
                maxWidthOrHeight: maxDimension,
                useWebWorker: true,
                initialQuality: compressionLevel,
            };

            // Add artificial delay for better UX (so animation shows)
            await new Promise(resolve => setTimeout(resolve, 1500));

            const compressedBlob = await imageCompression(file, options);
            setCompressedFile(compressedBlob);
        } catch (err) {
            console.error(err);
            setError('Failed to compress image. Please try again.');
        } finally {
            setIsCompressing(false);
        }
    };

    const downloadFile = () => {
        if (!compressedFile) return;

        const fileName = `compressed_${file.name}`;
        // Ensure we have a proper File object with name and type
        const fileToDownload = new File([compressedFile], fileName, {
            type: compressedFile.type || file.type
        });

        const url = URL.createObjectURL(fileToDownload);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={20} /> Back to Home
                </Link>
                <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                    Image Compressor
                </h1>
                <div className="w-24" /> {/* Spacer for centering */}
            </div>

            <FileUploader
                file={file}
                onFileSelect={handleFileSelect}
                onClear={() => {
                    setFile(null);
                    setCompressedFile(null);
                }}
                acceptedFileTypes={{
                    'image/*': ['.png', '.jpg', '.jpeg', '.webp']
                }}
                label="Upload Image"
            />

            <AnimatePresence>
                {file && !compressedFile && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                    >
                        <CompressionOptions
                            value={compressionLevel}
                            onChange={setCompressionLevel}
                        />

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleCompress}
                            disabled={isCompressing}
                            className="mt-8 px-12 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
                        >
                            {isCompressing ? (
                                <>
                                    <Loader2 className="animate-spin" /> Compressing...
                                </>
                            ) : (
                                <>
                                    Compress Image
                                </>
                            )}
                        </motion.button>
                    </motion.div>
                )}

                {compressedFile && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-8 p-8 rounded-3xl bg-surface/50 border border-white/10 max-w-md mx-auto"
                    >
                        <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 size={32} />
                        </div>

                        <h3 className="text-2xl font-bold mb-2">Compression Complete!</h3>
                        <div className="flex justify-center gap-8 text-sm text-gray-400 mb-6">
                            <div>
                                <p className="mb-1">Original</p>
                                <p className="text-white font-mono">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <div>
                                <p className="mb-1">Compressed</p>
                                <p className="text-green-400 font-mono">{(compressedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <div>
                                <p className="mb-1">Saved</p>
                                <p className="text-primary font-mono">
                                    {Math.round((1 - compressedFile.size / file.size) * 100)}%
                                </p>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={downloadFile}
                            className="w-full py-3 rounded-xl bg-white text-background font-bold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
                        >
                            <Download size={20} /> Download Image
                        </motion.button>

                        <button
                            onClick={() => {
                                setFile(null);
                                setCompressedFile(null);
                            }}
                            className="mt-4 text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            Compress Another
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ImageCompressor;
