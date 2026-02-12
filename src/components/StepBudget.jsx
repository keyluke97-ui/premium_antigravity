import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';

const BUDGET_OPTIONS = [
    { value: 50, label: '50만원', desc: '압도적인 효과를 원해요' },
    { value: 30, label: '30만원', desc: '가장 인기 있는 가격대예요' },
    { value: 15, label: '15만원', desc: '가성비 있게 시작하고 싶어요' },
    { value: 'custom', label: '직접 결정할게요', desc: '원하는 구성으로 맞춤 상담' },
];

const PriceInfoModal = ({ onClose }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
        onClick={onClose}
    >
        <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="bg-gray-900 border border-gray-700 rounded-3xl w-full max-w-sm p-6 relative overflow-hidden"
            onClick={e => e.stopPropagation()}
        >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold mb-6 text-white">단가 및 정책 안내</h3>

            <div className="space-y-6">
                <div>
                    <h4 className="font-semibold text-primary mb-3 text-sm tracking-wide">등급별 단가 (1객실 기준)</h4>
                    <ul className="space-y-3 text-sm text-gray-300">
                        <li className="flex justify-between items-center p-3 bg-gray-800 rounded-xl">
                            <span>💎 아이콘(Icon)</span>
                            <span className="font-bold text-white">300,000원</span>
                        </li>
                        <li className="flex justify-between items-center p-3 bg-gray-800 rounded-xl">
                            <span>🤝 파트너(Partner)</span>
                            <span className="font-bold text-white">100,000원</span>
                        </li>
                        <li className="flex justify-between items-center p-3 bg-gray-800 rounded-xl">
                            <span>🔥 라이징(Rising)</span>
                            <span className="font-bold text-white">50,000원</span>
                        </li>
                    </ul>
                    <p className="text-xs text-gray-500 mt-2">* VAT 별도 금액입니다.</p>
                </div>

                <div>
                    <h4 className="font-semibold text-primary mb-2 text-sm tracking-wide">정책 안내</h4>
                    <ul className="list-disc list-inside text-xs text-gray-400 space-y-1">
                        <li>최소 50,000원 이상부터 신청 가능합니다.</li>
                        <li>매칭 완료 후에는 취소가 어렵습니다.</li>
                        <li>인플루언서 등급은 평균 역량 기준입니다.</li>
                    </ul>
                </div>
            </div>

            <button
                onClick={onClose}
                className="w-full mt-6 bg-primary text-black py-3 rounded-xl font-bold hover:bg-[#00c975] transition-colors"
            >
                확인했습니다
            </button>
        </motion.div>
    </motion.div>
);

const StepBudget = ({ onNext }) => {
    const [showInfo, setShowInfo] = useState(false);

    return (
        <>
            <div className="flex flex-col h-full">
                <div className="flex justify-end mb-4">
                    <button
                        onClick={() => setShowInfo(true)}
                        className="flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-primary transition-colors bg-gray-800 px-3 py-1.5 rounded-full border border-gray-700"
                    >
                        <Info className="w-3.5 h-3.5" />
                        <span>단가표 및 정책</span>
                    </button>
                </div>

                <div className="flex-1 space-y-4">
                    {BUDGET_OPTIONS.map((option, index) => (
                        <motion.button
                            key={option.value}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.02, borderColor: '#01DF82', borderWidth: '1px' }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onNext(option.value)}
                            className="w-full bg-surface border border-gray-700 p-5 rounded-2xl text-left shadow-lg hover:shadow-xl transition-all group relative overflow-hidden"
                        >
                            <div className={`font-bold text-lg mb-1 ${option.value === 50 ? 'text-primary' : 'text-white'}`}>
                                {option.label}
                            </div>
                            <div className="text-sm text-gray-400">
                                {option.desc}
                            </div>
                            {option.value === 30 && (
                                <div className="absolute top-0 right-0 bg-secondary-red text-white text-[10px] px-2 py-1 rounded-bl-lg font-bold">
                                    BEST
                                </div>
                            )}
                        </motion.button>
                    ))}
                </div>

                <p className="text-center text-xs text-gray-500 mt-4">
                    * 모든 금액은 VAT 별도입니다.
                </p>
            </div>

            <AnimatePresence>
                {showInfo && <PriceInfoModal onClose={() => setShowInfo(false)} />}
            </AnimatePresence>
        </>
    );
};

export default StepBudget;
