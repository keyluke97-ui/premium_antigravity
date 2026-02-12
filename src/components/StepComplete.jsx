import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const StepComplete = () => {
    return (
        <div className="flex flex-col h-full justify-center items-center text-center">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.8 }}
                className="mb-6 p-5 bg-gray-800 rounded-full border border-gray-700 shadow-[0_0_20px_rgba(1,223,130,0.2)]"
            >
                <CheckCircle className="w-16 h-16 text-primary" />
            </motion.div>

            <h2 className="text-2xl font-bold text-white mb-2">
                신청이 완료되었습니다!
            </h2>

            <p className="text-gray-400 mb-8 whitespace-pre-line text-sm">
                담당자가 내용 확인 후 빠르게 연락드리겠습니다.<br />
                아래 계좌로 입금해 주시면 매칭이 시작됩니다.
            </p>

            <div className="w-full bg-gray-800 p-6 rounded-xl mb-8 text-left space-y-4 border border-gray-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                <div>
                    <h3 className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">입금 계좌 (하나은행)</h3>
                    <div className="text-xl font-bold text-white tracking-wide font-mono">225-910068-71204</div>
                    <div className="text-sm text-gray-400">(주) 넥스트에디션</div>
                </div>

                <div className="pt-4 border-t border-gray-700">
                    <h3 className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">예상 입금액 계산</h3>
                    <p className="text-sm text-gray-300">
                        (등급별 제안 금액 × 인원수) + 부가세 10%
                    </p>
                    <p className="text-xs text-secondary-red mt-1">
                        * 정확한 금액은 알림톡/메일로 다시 안내해 드립니다.
                    </p>
                </div>
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.reload()}
                className="w-full py-4 bg-gray-800 text-white rounded-xl font-bold shadow-lg border border-gray-700 hover:border-primary hover:text-primary transition-colors"
            >
                처음으로 돌아가기
            </motion.button>
        </div>
    );
};

export default StepComplete;
