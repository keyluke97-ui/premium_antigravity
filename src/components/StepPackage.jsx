import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { PACKAGES } from '../services/data';

const StepPackage = ({ budget, onNext, onBack }) => {
    const packages = PACKAGES[budget] || [];

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 space-y-4 overflow-y-auto pb-4">
                {packages.map((pkg, index) => (
                    <motion.div
                        key={pkg.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border border-gray-700 rounded-2xl p-5 shadow-lg relative bg-surface hover:border-primary transition-colors group"
                    >
                        {pkg.tags && (
                            <div className="flex gap-2 mb-3">
                                {pkg.tags.map(tag => (
                                    <span key={tag} className="bg-gray-800 text-primary text-xs px-2 py-1 rounded-md font-medium border border-gray-700">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>

                        <div className="space-y-2 mb-4">
                            <div className="flex items-start gap-2">
                                <div className="mt-1 bg-gray-800 p-1 rounded-full">
                                    <Star className="w-3 h-3 text-secondary-purple" />
                                </div>
                                <p className="text-sm text-gray-400 flex-1">
                                    <span className="font-semibold text-gray-200">구성:</span> {pkg.composition}
                                </p>
                            </div>
                            <div className="flex items-start gap-2">
                                <div className="mt-1 bg-gray-800 p-1 rounded-full">
                                    <Check className="w-3 h-3 text-primary" />
                                </div>
                                <p className="text-sm text-gray-400 flex-1">
                                    <span className="font-semibold text-gray-200">효과:</span> {pkg.effect}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => onNext(pkg)}
                            className="w-full bg-gray-800 text-white py-3 rounded-xl font-bold hover:bg-primary hover:text-black transition-all border border-gray-600 hover:border-primary"
                        >
                            선택하기
                        </button>
                    </motion.div>
                ))}
            </div>

            <button
                onClick={onBack}
                className="mt-4 text-gray-500 text-sm underline hover:text-gray-300 transition-colors"
            >
                이전 단계로
            </button>
        </div>
    );
};

export default StepPackage;
