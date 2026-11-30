import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Sparkles, Upload } from 'lucide-react';
import { PersonalValue, ProfileInfo } from '../types/portfolio';
import { isPlaceholderText } from '../utils/portfolioStorage';

interface HeroAboutSectionProps {
  profile: ProfileInfo;
  personalValues: PersonalValue[];
  isEditMode: boolean;
  onUpdateProfile: (patch: Partial<ProfileInfo>) => void;
  onUpdateValue: (id: string, patch: Partial<PersonalValue>) => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroAboutSection: React.FC<HeroAboutSectionProps> = ({
  profile,
  personalValues,
  isEditMode,
  onUpdateProfile,
  onUpdateValue,
  onNavigate,
}) => {
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadNotice('Vui lòng chọn tệp hình ảnh (.jpg, .png, .webp).');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setUploadNotice('Ảnh vượt quá 3 MB. Vui lòng chọn ảnh nhẹ hơn để lưu ổn định.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageFailed(false);
        setUploadNotice('Đã cập nhật ảnh đại diện cá nhân.');
        onUpdateProfile({ avatarUrl: reader.result, isPlaceholderAvatar: false });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      {/* HOME / HERO */}
      <section id="home" className="scroll-mt-20 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column: Typographic hierarchy */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#185C3A]">
                {profile.subtitle}
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#14261C] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {profile.fullName}
              </h1>

              <p className="font-editorial mt-4 text-xl italic font-medium text-[#185C3A] sm:text-2xl">
                {profile.slogan}
              </p>

              <div className="mt-6 max-w-2xl">
                {isEditMode ? (
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-[#185C3A]">
                      Lời giới thiệu mở đầu (Chỉnh sửa trực tiếp)
                    </span>
                    <textarea
                      rows={4}
                      value={profile.bio}
                      onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                      className="w-full rounded-xl border border-[#185C3A]/30 bg-white px-4 py-3 text-base leading-relaxed text-[#14261C] focus:border-[#185C3A] focus:outline-none"
                    />
                  </label>
                ) : (
                  <p className="text-base leading-relaxed text-[#4A5D52] sm:text-[1.0625rem]">
                    {profile.bio}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-1 text-xs font-medium text-[#4A5D52]">
                <span>Ngành: {profile.major}</span>
                <span>Học phần: {profile.courseName}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#185C3A] px-6 py-3 text-sm font-semibold text-[#F8F7F2] hover:bg-[#11442B] transition-colors"
                >
                  <span>Khám phá Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('projects');
                  }}
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#185C3A]/30 bg-[#F8F7F2] px-6 py-3 text-sm font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50 transition-colors"
                >
                  <span>Xem các dự án</span>
                </a>
              </div>
            </div>

            {/* Right column: Prominent Portrait Container */}
            <div className="flex flex-col lg:col-span-5">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#185C3A]/15 bg-[#E8E3D8] min-h-[340px] lg:min-h-[440px]">
                {!imageFailed && profile.avatarUrl ? (
                  <img
                    src={profile.avatarUrl}
                    alt={`Ảnh đại diện cá nhân của ${profile.fullName}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#DCE9DF] to-[#E8E3D8] p-8 text-center">
                    <Compass className="h-10 w-10 text-[#185C3A]" />
                    <p className="mt-3 text-sm font-semibold text-[#14261C]">{profile.fullName}</p>
                    <p className="mt-1 text-xs text-[#4A5D52]">Vị trí chờ ảnh đại diện cá nhân</p>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5D52]">
                <span>
                  {profile.isPlaceholderAvatar
                    ? 'Ảnh minh họa mẫu · Có thể thay bằng ảnh thật'
                    : 'Ảnh đại diện cá nhân đã cập nhật'}
                </span>
                <div>
                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                    aria-label="Tải lên ảnh đại diện cá nhân"
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#185C3A] hover:underline cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Thay ảnh đại diện</span>
                  </button>
                </div>
              </div>
              {uploadNotice && (
                <p className="mt-1 text-xs font-medium text-[#185C3A]" role="status">
                  {uploadNotice}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT ME & 3 PERSONAL VALUES */}
      <section id="about" className="scroll-mt-20 border-t border-[#185C3A]/12 bg-[#E8E3D8]/35 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#185C3A]">About Me</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-3xl">
                Hành trình học tập và định hướng phát triển
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A5D52]">
                Hồ sơ tổng hợp quá trình rèn luyện năng lực số, tư duy thông tin và kỹ năng ứng dụng
                AI gắn với ngành Quản trị Dịch vụ Du lịch và Lữ hành.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
              {/* Study Focus */}
              <div className="rounded-xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#185C3A]">
                  <BookOpen className="h-4 w-4 shrink-0" />
                  <span>Quá trình học tập</span>
                </div>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={profile.studyFocus}
                    onChange={(e) => onUpdateProfile({ studyFocus: e.target.value })}
                    aria-label="Quá trình học tập"
                    className="mt-3 w-full rounded-lg border border-[#185C3A]/30 bg-white p-2.5 text-sm text-[#14261C] focus:border-[#185C3A] focus:outline-none"
                  />
                ) : (
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isPlaceholderText(profile.studyFocus) ? 'italic text-[#4A5D52]' : 'text-[#14261C]'
                    }`}
                  >
                    {profile.studyFocus}
                  </p>
                )}
              </div>

              {/* Interests */}
              <div className="rounded-xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#185C3A]">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Sở thích &amp; Mối quan tâm</span>
                </div>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={profile.interests}
                    onChange={(e) => onUpdateProfile({ interests: e.target.value })}
                    aria-label="Sở thích và mối quan tâm"
                    className="mt-3 w-full rounded-lg border border-[#185C3A]/30 bg-white p-2.5 text-sm text-[#14261C] focus:border-[#185C3A] focus:outline-none"
                  />
                ) : (
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isPlaceholderText(profile.interests) ? 'italic text-[#4A5D52]' : 'text-[#14261C]'
                    }`}
                  >
                    {profile.interests}
                  </p>
                )}
              </div>

              {/* Future Orientation */}
              <div className="sm:col-span-2 rounded-xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#185C3A]">
                  <Compass className="h-4 w-4 shrink-0" />
                  <span>Định hướng nghề nghiệp ngành Du lịch – Lữ hành</span>
                </div>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={profile.futureOrientation}
                    onChange={(e) => onUpdateProfile({ futureOrientation: e.target.value })}
                    aria-label="Định hướng nghề nghiệp"
                    className="mt-3 w-full rounded-lg border border-[#185C3A]/30 bg-white p-2.5 text-sm text-[#14261C] focus:border-[#185C3A] focus:outline-none"
                  />
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-[#14261C]">
                    {profile.futureOrientation}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* 3 Core Personal Values */}
          <div className="mt-14 border-t border-[#185C3A]/12 pt-12">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#185C3A]">Giá trị cốt lõi cá nhân</p>
                <h3 className="mt-1 text-xl font-bold text-[#14261C] sm:text-2xl">
                  Ba nguyên tắc định hình phong cách học tập
                </h3>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {personalValues.map((val, index) => (
                <div
                  key={val.id}
                  className="flex flex-col rounded-xl border border-[#185C3A]/12 bg-[#F8F7F2] p-6"
                >
                  <p className="text-xs font-semibold text-[#185C3A] tabular-nums">
                    0{index + 1}. Giá trị cá nhân
                  </p>
                  <h4 className="mt-2 text-lg font-bold text-[#14261C]">{val.englishTitle}</h4>
                  <p className="text-sm font-medium text-[#185C3A]">{val.vietnameseSubtitle}</p>
                  {isEditMode ? (
                    <textarea
                      rows={3}
                      value={val.description}
                      onChange={(e) => onUpdateValue(val.id, { description: e.target.value })}
                      aria-label={`Mô tả ${val.englishTitle}`}
                      className="mt-3 w-full rounded-lg border border-[#185C3A]/30 bg-white p-2.5 text-sm text-[#14261C] focus:border-[#185C3A] focus:outline-none"
                    />
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5D52]">
                      {val.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
