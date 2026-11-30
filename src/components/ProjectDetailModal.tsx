import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Home, PencilLine, X } from 'lucide-react';
import { ProjectAttachment, ProjectItem, ProjectSpecialModule } from '../types/portfolio';
import { isPlaceholderText } from '../utils/portfolioStorage';
import { ProjectEvidenceZone } from './ProjectEvidenceZone';
import { ProjectSpecialArtifact } from './ProjectSpecialArtifact';

interface ProjectDetailModalProps {
  project: ProjectItem;
  totalProjects: number;
  globalEditMode: boolean;
  onCloseToHome: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
  onUpdateProject: (projectId: string, patch: Partial<ProjectItem>) => void;
  onAddAttachment: (projectId: string, attachment: ProjectAttachment) => void;
  onRemoveAttachment: (projectId: string, attachmentId: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  totalProjects,
  globalEditMode,
  onCloseToHome,
  onPrevProject,
  onNextProject,
  onUpdateProject,
  onAddAttachment,
  onRemoveAttachment,
}) => {
  const [localEditing, setLocalEditing] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isEditing = globalEditMode || localEditing;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseToHome();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onCloseToHome]);

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.id]);

  const handleSpecialModuleUpdate = (updated: ProjectSpecialModule) => {
    onUpdateProject(project.id, { specialModule: updated });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết Dự án ${project.numberLabel}: ${project.shortTitle}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14261C]/65 p-0 sm:p-4 lg:p-6"
    >
      <div className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-[#F8F7F2] sm:max-h-[92vh] sm:rounded-2xl sm:border sm:border-[#185C3A]/20 sm:shadow-2xl">
        {/* Sticky modal header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#185C3A]/15 bg-[#F8F7F2] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onCloseToHome}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#185C3A]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50 transition-colors cursor-pointer"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Quay lại trang chủ</span>
            </button>
            <span className="text-xs font-semibold text-[#4A5D52] tabular-nums">
              Dự án {project.numberLabel} / 0{totalProjects}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocalEditing((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isEditing
                  ? 'bg-[#14261C] text-[#F8F7F2]'
                  : 'border border-[#185C3A]/25 bg-white text-[#185C3A] hover:bg-[#DCE9DF]/50'
              }`}
            >
              {isEditing ? <Check className="h-3.5 w-3.5" /> : <PencilLine className="h-3.5 w-3.5" />}
              <span>{isEditing ? 'Xong chỉnh sửa' : 'Chỉnh sửa bài'}</span>
            </button>

            <button
              type="button"
              onClick={onPrevProject}
              aria-label="Chuyển tới dự án trước"
              className="inline-flex items-center gap-1 rounded-lg border border-[#185C3A]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#14261C] hover:bg-[#DCE9DF]/50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Trước</span>
            </button>

            <button
              type="button"
              onClick={onNextProject}
              aria-label="Chuyển tới dự án tiếp theo"
              className="inline-flex items-center gap-1 rounded-lg border border-[#185C3A]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#14261C] hover:bg-[#DCE9DF]/50 cursor-pointer"
            >
              <span className="hidden sm:inline">Tiếp</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onCloseToHome}
              aria-label="Đóng cửa sổ chi tiết dự án"
              className="rounded-lg p-1.5 text-[#4A5D52] hover:bg-[#E8E3D8] hover:text-[#14261C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-4xl space-y-8">
            {/* Project Heading & Cover */}
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="text-xs font-semibold text-[#185C3A] tabular-nums">
                  Dự án {project.numberLabel} · Nhập môn Công nghệ số và Ứng dụng AI
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-3xl">
                  {project.shortTitle}
                </h2>
                <p className="mt-2 text-sm font-semibold text-[#185C3A]">
                  {project.assignmentTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5D52]">
                  {project.shortDescription}
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#185C3A]/15 bg-[#E8E3D8] aspect-[4/3] md:col-span-5">
                <img
                  src={project.coverImage}
                  alt={project.coverAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* 1. Mục tiêu & 2. Nội dung yêu cầu */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#185C3A]/12 pt-7 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-[#185C3A]">1. Mục tiêu bài tập</h3>
                {isEditing ? (
                  <textarea
                    rows={4}
                    value={project.objectives}
                    onChange={(e) => onUpdateProject(project.id, { objectives: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#14261C]">{project.objectives}</p>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#185C3A]">2. Nội dung và yêu cầu thực hiện</h3>
                {isEditing ? (
                  <textarea
                    rows={4}
                    value={project.requirements}
                    onChange={(e) => onUpdateProject(project.id, { requirements: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#14261C]">{project.requirements}</p>
                )}
              </div>
            </div>

            {/* 3. Quá trình thực hiện & 4. Công cụ nền tảng */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#185C3A]/12 pt-7 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="text-sm font-bold text-[#185C3A]">3. Quá trình thực hiện</h3>
                {isEditing ? (
                  <textarea
                    rows={5}
                    value={project.process.join('\n')}
                    onChange={(e) =>
                      onUpdateProject(project.id, {
                        process: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                      })
                    }
                    aria-label="Các bước thực hiện (mỗi bước một dòng)"
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <ol className="mt-3 space-y-2.5">
                    {project.process.map((step, idx) => (
                      <li key={`${project.id}-step-${idx}`} className="flex items-start gap-3 text-sm text-[#14261C]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#DCE9DF] text-xs font-bold text-[#185C3A] tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="md:col-span-5">
                <h3 className="text-sm font-bold text-[#185C3A]">4. Công cụ và nền tảng sử dụng</h3>
                {isEditing ? (
                  <input
                    type="text"
                    value={project.tools.join(', ')}
                    onChange={(e) =>
                      onUpdateProject(project.id, {
                        tools: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    aria-label="Danh sách công cụ (cách nhau bằng dấu phẩy)"
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-white p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <ul className="mt-3 space-y-2 border-t border-[#185C3A]/10 pt-2">
                    {project.tools.map((tool) => (
                      <li key={tool} className="text-sm font-medium text-[#14261C]">
                        · {tool}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* 5. Minh chứng đặc thù & Sản phẩm */}
            <div className="border-t border-[#185C3A]/12 pt-7">
              <h3 className="text-sm font-bold text-[#185C3A]">
                5. Sản phẩm mẫu &amp; Minh chứng thực hành
              </h3>
              <div className="mt-2 mb-4">
                {isEditing ? (
                  <textarea
                    rows={2}
                    value={project.evidenceSummary}
                    onChange={(e) =>
                      onUpdateProject(project.id, { evidenceSummary: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#185C3A]/25 bg-white p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <p
                    className={`text-sm leading-relaxed ${
                      isPlaceholderText(project.evidenceSummary)
                        ? 'italic text-[#4A5D52]'
                        : 'text-[#14261C]'
                    }`}
                  >
                    {project.evidenceSummary}
                  </p>
                )}
              </div>

              <ProjectSpecialArtifact
                specialModule={project.specialModule}
                isEditing={isEditing}
                onUpdateSpecialModule={handleSpecialModuleUpdate}
              />
            </div>

            {/* Dedicated Evidence Upload Zone */}
            <ProjectEvidenceZone
              projectId={project.id}
              attachments={project.attachments}
              onAddAttachment={(att) => onAddAttachment(project.id, att)}
              onRemoveAttachment={(attId) => onRemoveAttachment(project.id, attId)}
            />

            {/* 6. Kết quả & 7. Bài học rút ra */}
            <div className="grid grid-cols-1 gap-6 border-t border-[#185C3A]/12 pt-7 md:grid-cols-2">
              <div className="rounded-xl border border-[#185C3A]/12 bg-white p-5">
                <h3 className="text-sm font-bold text-[#185C3A]">6. Kết quả đạt được</h3>
                {isEditing ? (
                  <textarea
                    rows={4}
                    value={project.results}
                    onChange={(e) => onUpdateProject(project.id, { results: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-[#F8F7F2] p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isPlaceholderText(project.results) ? 'italic text-[#4A5D52]' : 'text-[#14261C]'
                    }`}
                  >
                    {project.results}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-[#185C3A]/12 bg-white p-5">
                <h3 className="text-sm font-bold text-[#185C3A]">7. Bài học và kỹ năng rút ra</h3>
                {isEditing ? (
                  <textarea
                    rows={4}
                    value={project.lessons}
                    onChange={(e) => onUpdateProject(project.id, { lessons: e.target.value })}
                    className="mt-2 w-full rounded-lg border border-[#185C3A]/25 bg-[#F8F7F2] p-3 text-sm text-[#14261C]"
                  />
                ) : (
                  <p className="mt-2 text-sm leading-relaxed text-[#14261C]">{project.lessons}</p>
                )}
              </div>
            </div>

            {/* Bottom Project Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#185C3A]/15 pt-6">
              <button
                type="button"
                onClick={onCloseToHome}
                className="inline-flex items-center gap-2 rounded-lg border border-[#185C3A]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50 cursor-pointer"
              >
                <Home className="h-4 w-4" />
                <span>Quay lại trang chủ</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onPrevProject}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#185C3A]/25 bg-white px-4 py-2.5 text-xs font-semibold text-[#14261C] hover:bg-[#DCE9DF]/50 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Dự án trước</span>
                </button>
                <button
                  type="button"
                  onClick={onNextProject}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#185C3A] px-4 py-2.5 text-xs font-semibold text-[#F8F7F2] hover:bg-[#11442B] cursor-pointer"
                >
                  <span>Dự án tiếp theo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
