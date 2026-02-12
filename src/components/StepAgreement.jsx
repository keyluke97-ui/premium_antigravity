import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

const AgreementItem = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-700 last:border-0">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center py-4 text-left group"
            >
                <span className="font-semibold text-gray-200 group-hover:text-primary transition-colors text-sm sm:text-base">
                    {title}
                </span>
                <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-4 text-sm text-gray-400 whitespace-pre-line leading-relaxed bg-gray-800/50 p-4 rounded-xl mb-4">
                            {content}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};



const TERMS = [
    {
        title: "제1조 ~ 제4조 (매칭 및 금액 기준)",
        content: `제1조 (매칭 시점)
크리에이터가 공고 확인 후 신청한 시점에 ‘매칭 완료’로 간주됩니다.

제2조 (변경 불가)
매칭 완료 이후에는 크리에이터 변경, 인원 축소, 금액 조정 등 협찬 조건 변경이 불가합니다.

제3조 (기준)
협찬 금액은 크리에이터 협찬 1건(1객실) 기준이며, 제안 인원수에 따라 총액이 산정됩니다.

제4조 (부가세)
협찬 금액은 부가세 별도이며, 입금 시 공급가와 부가세를 포함한 총액을 납부해야 합니다.`
    },
    {
        title: "제5조 ~ 제7조 (수납 및 환불)",
        content: `제5조 (선수납)
본 서비스의 유료협찬 비용은 선수납 방식이며, 해당 금액은 협찬 집행을 위한 중개 집행 요청금입니다.

제6조 (변동성)
협찬은 지원 상황에 따라 모집 미달 혹은 취소 등이 발생 할 수 있습니다.

제7조 (환불)
부분 집행 시, 집행 완료 건을 제외한 미집행 금액에 한해서만 환불이 가능합니다.`
    },
    {
        title: "제8조 ~ 제10조 (성과 및 퀄리티 면책)",
        content: `제8조 (성과 면책)
콘텐츠의 조회수·반응 등 성과는 보장되지 않습니다. (크리에이터 등급은 평균 지표임)

제9조 (퀄리티 면책)
표현 방식, 연출 등 주관적 요소를 이유로 환불·재제작 요구는 불가합니다.

제10조 (수정)
사실 정보 오류에 한해 1회 수정 가능하며, 연출·구성에 대한 수정 요청은 불가합니다.`
    },
    {
        title: "제11조 ~ 제13조 (기타 및 페널티)",
        content: `제11조 (미제출 시)
콘텐츠 미제출 시, 동일 등급 대체 매칭을 진행하며 숙박권 금전 보상은 불가합니다.

제12조 (분쟁)
캠핏은 소통을 지원하나, 최종 분쟁 해결은 당사자 간 합의를 원칙으로 합니다.

제13조 (노쇼 및 페널티)
인플루언서의 노쇼(No-show) 또는 개인 사정으로 인한 예약 취소 시 발생하는 수수료 및 숙박비는 보상되지 않습니다.

[예외 사항]
가족/본인의 질병/사망/사고, 천재지변, 기타 불가피한 사유는 입증 시 페널티 미부여.`
    }
];

const StepAgreement = ({ onNext, onBack, isSubmitting }) => {
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar">
                <div className="bg-red-900/20 border border-red-900/50 rounded-xl p-4 mb-6">
                    <h3 className="text-secondary-red font-bold mb-2 text-sm flex items-center gap-2">
                        <span className="text-lg">⚠️</span> 중요 유의사항
                    </h3>
                    <ul className="list-disc list-inside text-xs text-red-400 space-y-1">
                        <li>매칭 완료 후에는 <strong>취소가 절대 불가</strong>합니다.</li>
                        <li>성과(조회수)는 보장되지 않으며, 단순 불만족으로 인한 환불은 어렵습니다.</li>
                        <li>모든 금액은 <strong>선수납/VAT 별도</strong>입니다.</li>
                    </ul>
                </div>

                {TERMS.map((term, index) => (
                    <AgreementItem key={index} title={term.title} content={term.content} />
                ))}

                <div
                    onClick={() => setAgreed(!agreed)}
                    className="mt-6 flex items-center gap-3 p-4 bg-gray-800 rounded-xl cursor-pointer border border-gray-700 transition-all hover:bg-gray-700 hover:border-primary group"
                >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${agreed ? 'bg-primary border-primary' : 'bg-transparent border-gray-500 group-hover:border-primary'}`}>
                        {agreed && <Check className="w-4 h-4 text-black" />}
                    </div>
                    <span className="font-bold text-gray-200 text-sm sm:text-base group-hover:text-white">위 약관에 모두 동의합니다</span>
                </div>
            </div>

            <div className="mt-4 space-y-3">
                <button
                    onClick={onNext}
                    disabled={!agreed || isSubmitting}
                    className={`w-full py-4 rounded-xl font-bold text-black transition-all shadow-lg flex justify-center items-center ${agreed && !isSubmitting
                        ? 'bg-primary hover:bg-[#00c975] shadow-[0_4px_14px_0_rgba(1,223,130,0.39)]'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                        }`}
                >
                    {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-gray-500 border-t-black rounded-full animate-spin"></div>
                    ) : (
                        '신청 완료하기'
                    )}
                </button>
                <button
                    onClick={onBack}
                    disabled={isSubmitting}
                    className="w-full text-center text-gray-500 text-sm underline hover:text-gray-300 transition-colors"
                >
                    이전 단계로
                </button>
            </div>
        </div>
    );
};

export default StepAgreement;
