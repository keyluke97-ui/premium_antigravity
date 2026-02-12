import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FunnelLayout = ({ children, step, totalSteps, title, showProgressBar = true }) => {
    const progress = ((step) / (totalSteps)) * 100;

    return (
        <div className="min-h-screen bg-[#0f1523] flex justify-center items-start sm:items-center p-0 sm:p-4 font-sans">
            <div className="w-full max-w-md bg-[#111827] sm:rounded-3xl sm:shadow-2xl sm:shadow-primary/10 min-h-screen sm:min-h-[800px] overflow-hidden flex flex-col relative border border-gray-800">
                {/* Progress Bar */}
                {showProgressBar && (
                    <div className="w-full bg-gray-800 h-1 absolute top-0 left-0 z-10">
                        <motion.div
                            className="h-full bg-primary shadow-[0_0_10px_#01DF82]"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                        />
                    </div>
                )}

                {/* Content Area */}
                <div className="flex-1 flex flex-col p-6 pt-10">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="flex-1 flex flex-col"
                        >
                            {title && (
                                <h2 className="text-2xl font-bold text-white mb-6 whitespace-pre-line leading-snug">
                                    {title}
                                </h2>
                            )}
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default FunnelLayout;
