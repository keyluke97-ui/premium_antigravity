import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';

const StepIntro = ({ onNext }) => {
    return (
        <div className="flex flex-col h-full justify-between">
            <div className="flex-1 flex flex-col justify-center items-center text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 p-4 bg-gray-800 rounded-full border border-gray-700 shadow-[0_0_15px_rgba(1,223,130,0.3)]"
                >
                    <Sparkles className="w-12 h-12 text-primary" />
                </motion.div>

                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6 leading-tight">
                    우리 숙소를 크리에이터에게<br />
                    알리고 싶으신가요?
                </h1>

                <div className="space-y-4 text-gray-400 leading-relaxed text-sm sm:text-base">
                    <p>
                        🤔 캠핑을 모르는 인플루언서가 와서<br />
                        당황하셨나요?
                    </p>
                    <p className="font-medium text-primary">
                        📢 캠핏이 직접 공고를 띄워 드리고,<br />
                        크리에이터는 신청 후 바로 협찬을 진행합니다.
                    </p>
                    <div className="bg-gray-800 p-4 rounded-xl text-xs sm:text-sm text-gray-500 mt-4 border border-gray-700">
                        "캠핏에 입점하셨다면, 이제는 직접 제안할 수 있습니다.<br />
                        이 폼은 숙소를 직접 소개하고 어필할 수 있는 공간입니다."
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onNext}
                className="w-full bg-primary hover:bg-[#00c975] text-black font-bold py-4 px-6 rounded-xl flex items-center justify-center space-x-2 shadow-[0_4px_14px_0_rgba(1,223,130,0.39)] transition-all"
            >
                <span>지금 시작하기</span>
                <ChevronRight className="w-5 h-5" />
            </motion.button>
        </div>
    );
};

export default StepIntro;
