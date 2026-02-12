import React, { useState } from 'react';
import { motion } from 'framer-motion';

const InputField = ({ label, name, type = "text", placeholder, value, onChange, required = true }) => (
    <div className="space-y-2">
        <label className="text-sm font-medium text-gray-300 block">
            {label} {required && <span className="text-secondary-red">*</span>}
        </label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            required={required}
        />
    </div>
);

const REGIONS = [
    '서울', '경기/인천', '강원도', '충청도', '경상도', '전라도', '제주도', '기타'
];

const StepInfo = ({ data, onNext, onBack }) => {
    const [formData, setFormData] = useState({
        campName: data.campName || '',
        contact: data.contact || '',
        email: data.email || '',
        region: data.region || '경기/인천', // Changed from address to region
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onNext(formData);
    };

    const isValid = formData.campName && formData.contact && formData.email;

    return (
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div className="flex-1 space-y-6">
                <InputField
                    label="캠핑장 (숙소) 이름"
                    name="campName"
                    value={formData.campName}
                    onChange={handleChange}
                    placeholder="예: 강원도 숲속 캠핑장"
                />
                <InputField
                    label="연락처"
                    name="contact"
                    type="tel"
                    value={formData.contact}
                    onChange={handleChange}
                    placeholder="010-0000-0000"
                />
                <InputField
                    label="캠지기 이메일"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="모집 일정 및 레포트 수신용"
                />

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 block">
                        숙소 위치 (권역) <span className="text-secondary-red">*</span>
                    </label>
                    <div className="relative">
                        <select
                            name="region"
                            value={formData.region}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none font-medium"
                        >
                            {REGIONS.map(r => (
                                <option key={r} value={r} className="bg-gray-800">{r}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-auto pt-6 space-y-3">
                <button
                    type="submit"
                    disabled={!isValid}
                    className={`w-full py-4 rounded-xl font-bold text-black transition-all shadow-lg ${isValid
                        ? 'bg-primary hover:bg-[#00c975] shadow-[0_4px_14px_0_rgba(1,223,130,0.39)]'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                        }`}
                >
                    다음 단계로
                </button>
                <button
                    type="button"
                    onClick={onBack}
                    className="w-full text-center text-gray-500 text-sm underline hover:text-gray-300 transition-colors"
                >
                    이전 단계로
                </button>
            </div>
        </form>
    );
};

export default StepInfo;
