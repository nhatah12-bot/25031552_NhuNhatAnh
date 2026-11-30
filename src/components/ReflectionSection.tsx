import React from 'react';
import { ReflectionData } from '../types/portfolio';

interface ReflectionSectionProps {
  reflection: ReflectionData;
  isEditMode: boolean;
  onUpdateReflection: (patch: Partial<ReflectionData>) => void;
}

export const ReflectionSection: React.FC<ReflectionSectionProps> = ({
  reflection,
  isEditMode,
  onUpdateReflection,
}) => {
  return (
    <section id="reflection" className="scroll-mt-20 border-t border-[#185C3A]/12 bg-[#E8E3D8]/40 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#185C3A]">My Reflection</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-3xl">
            Tổng kết hành trình học tập &amp; phát triển năng lực số
          </h2>
        </div>

        {/* 1. My Learning Journey */}
        <div className="mt-10 rounded-2xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#185C3A]">01. My Learning Journey</p>
          <h3 className="mt-1 text-xl font-bold text-[#14261C]">
            Trải nghiệm qua 6 bài tập thực hành
          </h3>
          {isEditMode ? (
            <textarea
              rows={4}
              value={reflection.learningJourney}
              onChange={(e) => onUpdateReflection({ learningJourney: e.target.value })}
              aria-label="My Learning Journey"
              className="mt-4 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3.5 text-sm leading-relaxed text-[#14261C]"
            />
          ) : (
            <p className="mt-4 text-base leading-relaxed text-[#4A5D52]">
              {reflection.learningJourney}
            </p>
          )}
        </div>

        {/* 2. Skills Developed */}
        <div className="mt-10">
          <p className="text-xs font-semibold text-[#185C3A]">02. Skills Developed</p>
          <h3 className="mt-1 text-xl font-bold text-[#14261C]">
            6 Nhóm năng lực cốt lõi đã tích lũy
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reflection.skillsDeveloped.map((skill, index) => (
              <div
                key={skill.id}
                className="flex flex-col rounded-xl border border-[#185C3A]/12 bg-[#F8F7F2] p-5"
              >
                <span className="text-xs font-semibold text-[#185C3A] tabular-nums">
                  0{index + 1} · Năng lực
                </span>
                <h4 className="mt-2 text-base font-bold text-[#14261C]">{skill.englishName}</h4>
                <p className="text-xs font-semibold text-[#185C3A]">{skill.vietnameseName}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5D52]">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Challenges & Improvements + 4. Future Goals */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#185C3A]">03. Challenges &amp; Improvements</p>
            <h3 className="mt-1 text-xl font-bold text-[#14261C]">
              Khó khăn, cách khắc phục &amp; điểm cần hoàn thiện
            </h3>
            {isEditMode ? (
              <textarea
                rows={5}
                value={reflection.challengesAndImprovements}
                onChange={(e) =>
                  onUpdateReflection({ challengesAndImprovements: e.target.value })
                }
                aria-label="Challenges and Improvements"
                className="mt-4 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3.5 text-sm leading-relaxed text-[#14261C]"
              />
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#4A5D52] sm:text-base">
                {reflection.challengesAndImprovements}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#185C3A]">04. Future Goals</p>
            <h3 className="mt-1 text-xl font-bold text-[#14261C]">
              Định hướng ứng dụng vào Du lịch và Lữ hành
            </h3>
            {isEditMode ? (
              <textarea
                rows={5}
                value={reflection.futureGoals}
                onChange={(e) => onUpdateReflection({ futureGoals: e.target.value })}
                aria-label="Future Goals"
                className="mt-4 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3.5 text-sm leading-relaxed text-[#14261C]"
              />
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#4A5D52] sm:text-base">
                {reflection.futureGoals}
              </p>
            )}
          </div>
        </div>

        {/* Closing Quote */}
        <div className="mt-14 border-y border-[#185C3A]/15 py-10 text-center">
          <blockquote className="font-editorial mx-auto max-w-3xl text-2xl italic font-medium leading-snug text-[#185C3A] sm:text-3xl">
            “{reflection.closingQuote}”
          </blockquote>
          <p className="mt-3 text-xs font-medium text-[#4A5D52]">
            Thông điệp cá nhân · Nhữ Nhật Anh
          </p>
        </div>
      </div>
    </section>
  );
};
