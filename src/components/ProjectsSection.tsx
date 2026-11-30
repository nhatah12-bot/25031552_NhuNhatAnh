import React, { useState } from 'react';
import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { countProjectsWithEvidence } from '../utils/portfolioStorage';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (projectId: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const projectsWithEvidence = countProjectsWithEvidence(projects);

  return (
    <section id="projects" className="scroll-mt-20 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-[#185C3A]/12 pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#185C3A]">My Projects</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-3xl">
              6 Sản phẩm học tập trọng tâm
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5D52] sm:text-base">
              Mỗi dự án tương ứng với một bài tập thực hành độc lập trong học phần Nhập môn Công
              nghệ số và Ứng dụng Trí tuệ nhân tạo, kèm quy trình thực hiện và khu vực tải lên
              minh chứng riêng biệt.
            </p>
          </div>

          <div className="text-xs font-medium text-[#4A5D52] tabular-nums shrink-0">
            <span>Tổng số dự án: {projects.length}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Đã đính kèm tệp/link: {projectsWithEvidence}/{projects.length}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const hasBrokenImg = brokenImages[project.id];
            const attachmentCount = project.attachments.length;

            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#185C3A]/15 bg-white transition-colors hover:border-[#185C3A]/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8E3D8]">
                  {!hasBrokenImg && project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={project.coverAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#DCE9DF] to-[#E8E3D8] p-6 text-center">
                      <FolderOpen className="h-8 w-8 text-[#185C3A]" />
                      <p className="mt-2 text-xs font-semibold text-[#14261C]">
                        Dự án {project.numberLabel}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#185C3A] tabular-nums">
                    <span>Dự án {project.numberLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4A5D52]">
                      {attachmentCount > 0
                        ? `${attachmentCount} minh chứng đính kèm`
                        : 'Sẵn sàng bổ sung minh chứng'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-[#14261C]">
                    {project.shortTitle}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#185C3A]">
                    {project.assignmentTitle}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5D52]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-6 border-t border-[#185C3A]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      aria-label={`Xem chi tiết Dự án ${project.numberLabel}: ${project.shortTitle}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#DCE9DF]/65 px-4 py-2.5 text-sm font-semibold text-[#185C3A] hover:bg-[#185C3A] hover:text-[#F8F7F2] transition-colors cursor-pointer"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
