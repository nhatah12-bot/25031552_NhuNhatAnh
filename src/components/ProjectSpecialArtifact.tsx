import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Folder, Plus, Trash2 } from 'lucide-react';
import {
  FolderNode,
  PromptComparison,
  PromptTaskItem,
  ProjectSpecialModule,
} from '../types/portfolio';
import { isPlaceholderText } from '../utils/portfolioStorage';

interface ProjectSpecialArtifactProps {
  specialModule: ProjectSpecialModule;
  isEditing: boolean;
  onUpdateSpecialModule: (updated: ProjectSpecialModule) => void;
}

const FolderTreeItem: React.FC<{ node: FolderNode; depth?: number }> = ({ node, depth = 0 }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  return (
    <div className={depth > 0 ? 'ml-5 border-l border-[#185C3A]/15 pl-4' : ''}>
      <div className="flex items-start gap-2 py-1.5">
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? `Thu gọn thư mục ${node.name}` : `Mở rộng thư mục ${node.name}`}
            className="mt-0.5 text-[#185C3A] hover:text-[#11442B] cursor-pointer"
          >
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        ) : (
          <span className="mt-0.5 w-4 shrink-0" />
        )}
        <Folder className="mt-0.5 h-4 w-4 shrink-0 text-[#185C3A]" />
        <div className="min-w-0">
          <p className="font-mono text-xs font-medium text-[#14261C] break-all">{node.name}</p>
          <p className="text-xs text-[#4A5D52]">{node.note}</p>
        </div>
      </div>
      {hasChildren && expanded && (
        <div className="mt-0.5">
          {node.children!.map((child) => (
            <FolderTreeItem key={child.name} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

interface PromptEngineeringArtifactProps {
  specialModule: Extract<ProjectSpecialModule, { type: 'prompt-engineering' }>;
  comparison: PromptComparison;
  tasks?: PromptTaskItem[];
  evaluationCriteria?: string[];
  isEditing: boolean;
  onUpdateSpecialModule: (updated: ProjectSpecialModule) => void;
}

const PromptEngineeringArtifact: React.FC<PromptEngineeringArtifactProps> = ({
  specialModule,
  comparison,
  tasks,
  evaluationCriteria,
  isEditing,
  onUpdateSpecialModule,
}) => {
  const [selectedTaskId, setSelectedTaskId] = useState<string>(tasks?.[0]?.id || 'task-1');
  const activeTask = tasks?.find((t) => t.id === selectedTaskId) || tasks?.[0];

  return (
    <div className="space-y-6 rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
      <div>
        <h4 className="text-base font-bold text-[#14261C]">Cấu trúc Prompt 5 thành tố</h4>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {specialModule.frameworkFormula.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-[#185C3A]/12 bg-white px-3.5 py-2.5 text-xs font-medium text-[#14261C]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Multi-task 3-level Prompt Explorer (from Báo cáo Bài tập tuần 3) */}
      {tasks && tasks.length > 0 && activeTask && (
        <div className="border-t border-[#185C3A]/12 pt-5">
          <h4 className="text-base font-bold text-[#14261C]">
            Thực nghiệm 3 cấp độ Prompt qua 3 tác vụ Du lịch học
          </h4>
          <p className="mt-1 text-xs text-[#4A5D52]">
            Chọn từng tác vụ để đối chiếu Prompt Cơ bản, Prompt Cải tiến và Prompt Nâng cao đã thử
            nghiệm trên ChatGPT:
          </p>

          <div
            role="tablist"
            aria-label="Chọn tác vụ thử nghiệm Prompt"
            className="mt-3 flex flex-wrap gap-1.5 rounded-lg bg-[#E8E3D8]/70 p-1"
          >
            {tasks.map((task) => {
              const isSelected = task.id === activeTask.id;
              return (
                <button
                  key={task.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#185C3A]'
                      : 'text-[#4A5D52] hover:text-[#14261C]'
                  }`}
                >
                  {task.taskLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-4 space-y-4 rounded-xl border border-[#185C3A]/15 bg-white p-4 sm:p-5">
            <div>
              <p className="text-xs font-bold text-[#185C3A]">Tình huống học tập</p>
              <p className="mt-1 text-sm text-[#14261C]">{activeTask.situation}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              <div className="rounded-lg border border-[#185C3A]/12 bg-[#F8F7F2] p-3.5">
                <p className="text-xs font-bold text-[#4A5D52]">Prompt 1 · Cơ bản</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                  {activeTask.basicPrompt}
                </p>
              </div>
              <div className="rounded-lg border border-[#185C3A]/20 bg-[#DCE9DF]/25 p-3.5">
                <p className="text-xs font-bold text-[#185C3A]">Prompt 2 · Cải tiến</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                  {activeTask.improvedPrompt}
                </p>
              </div>
              <div className="rounded-lg border border-[#185C3A]/35 bg-[#DCE9DF]/50 p-3.5">
                <p className="text-xs font-bold text-[#11442B]">Prompt 3 · Nâng cao</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                  {activeTask.advancedPrompt}
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#E8E3D8]/55 px-4 py-3">
              <p className="text-xs font-bold text-[#185C3A]">Kết quả đối chiếu nổi bật</p>
              <p className="mt-1 text-xs leading-relaxed text-[#14261C]">
                {activeTask.resultHighlight}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Editable summary comparison */}
      <div className="border-t border-[#185C3A]/12 pt-5">
        <h4 className="text-base font-bold text-[#14261C]">
          Tổng hợp đối chiếu hiệu quả các phiên bản Prompt
        </h4>
        {isEditing ? (
          <input
            type="text"
            value={comparison.contextTopic}
            onChange={(e) =>
              onUpdateSpecialModule({
                ...specialModule,
                comparison: { ...comparison, contextTopic: e.target.value },
              })
            }
            aria-label="Chủ đề thử nghiệm Prompt"
            className="mt-2 w-full rounded-lg border border-[#185C3A]/30 bg-white px-3 py-2 text-xs text-[#14261C]"
          />
        ) : (
          <p className="mt-1 text-xs font-medium text-[#4A5D52]">{comparison.contextTopic}</p>
        )}

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#185C3A]/15 bg-white p-4">
            <p className="text-xs font-bold text-[#4A5D52]">Prompt ban đầu (Cơ bản)</p>
            {isEditing ? (
              <textarea
                rows={4}
                value={comparison.initialPrompt}
                onChange={(e) =>
                  onUpdateSpecialModule({
                    ...specialModule,
                    comparison: { ...comparison, initialPrompt: e.target.value },
                  })
                }
                className="mt-2 w-full rounded border border-[#185C3A]/25 p-2 font-mono text-xs"
              />
            ) : (
              <p className="mt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                {comparison.initialPrompt}
              </p>
            )}
            <p className="mt-3 border-t border-[#185C3A]/10 pt-2.5 text-xs text-[#4A5D52]">
              <strong className="text-[#14261C]">Hạn chế: </strong>
              {comparison.initialLimitation}
            </p>
          </div>

          <div className="rounded-lg border border-[#185C3A]/30 bg-[#DCE9DF]/30 p-4">
            <p className="text-xs font-bold text-[#185C3A]">
              Prompt Cải tiến &amp; Nâng cao (Có cấu trúc)
            </p>
            {isEditing ? (
              <textarea
                rows={4}
                value={comparison.improvedPrompt}
                onChange={(e) =>
                  onUpdateSpecialModule({
                    ...specialModule,
                    comparison: { ...comparison, improvedPrompt: e.target.value },
                  })
                }
                className="mt-2 w-full rounded border border-[#185C3A]/25 bg-white p-2 font-mono text-xs"
              />
            ) : (
              <p className="mt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                {comparison.improvedPrompt}
              </p>
            )}
            {comparison.advancedPrompt && (
              <p className="mt-2 border-t border-[#185C3A]/15 pt-2 font-mono text-xs leading-relaxed text-[#14261C]">
                {comparison.advancedPrompt}
              </p>
            )}
            <div className="mt-3 border-t border-[#185C3A]/15 pt-2.5 text-xs text-[#14261C]">
              <strong>Kết quả &amp; Đánh giá: </strong>
              {isEditing ? (
                <textarea
                  rows={2}
                  value={comparison.aiOutputSummary}
                  onChange={(e) =>
                    onUpdateSpecialModule({
                      ...specialModule,
                      comparison: { ...comparison, aiOutputSummary: e.target.value },
                    })
                  }
                  className="mt-1 w-full rounded border border-[#185C3A]/25 bg-white p-2 text-xs"
                />
              ) : (
                <span
                  className={
                    isPlaceholderText(comparison.aiOutputSummary) ? 'italic text-[#4A5D52]' : ''
                  }
                >
                  {comparison.aiOutputSummary}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {evaluationCriteria && evaluationCriteria.length > 0 && (
        <div className="border-t border-[#185C3A]/12 pt-5">
          <h4 className="text-sm font-bold text-[#14261C]">
            5 Tiêu chí đánh giá kết quả đầu ra của AI
          </h4>
          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {evaluationCriteria.map((criterion) => (
              <li
                key={criterion}
                className="rounded-lg border border-[#185C3A]/12 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#4A5D52]"
              >
                {criterion}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const ProjectSpecialArtifact: React.FC<ProjectSpecialArtifactProps> = ({
  specialModule,
  isEditing,
  onUpdateSpecialModule,
}) => {
  if (specialModule.type === 'folder-structure') {
    return (
      <div className="rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
        <h4 className="text-base font-bold text-[#14261C]">
          Mô hình cấu trúc thư mục cá nhân &amp; Quy ước đặt tên
        </h4>
        <div className="mt-3 rounded-lg bg-[#E8E3D8]/60 px-4 py-3">
          <p className="text-xs font-semibold text-[#185C3A]">Quy chuẩn đặt tên tệp</p>
          {isEditing ? (
            <input
              type="text"
              value={specialModule.namingConvention}
              onChange={(e) =>
                onUpdateSpecialModule({ ...specialModule, namingConvention: e.target.value })
              }
              aria-label="Quy chuẩn đặt tên tệp"
              className="mt-1.5 w-full rounded-md border border-[#185C3A]/30 bg-white px-3 py-1.5 font-mono text-xs text-[#14261C]"
            />
          ) : (
            <p className="mt-1 font-mono text-xs text-[#14261C] break-all">
              {specialModule.namingConvention}
            </p>
          )}
        </div>
        <div className="mt-4 rounded-lg border border-[#185C3A]/12 bg-white p-4">
          <p className="font-mono text-xs font-semibold text-[#185C3A]">{specialModule.rootLabel}</p>
          <div className="mt-2">
            {specialModule.tree.map((node) => (
              <FolderTreeItem key={node.name} node={node} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (specialModule.type === 'academic-search') {
    const addSourceRow = () => {
      onUpdateSpecialModule({
        ...specialModule,
        sourcesTable: [
          ...specialModule.sourcesTable,
          {
            id: `src-${Date.now()}`,
            sourceTitle: '[Bổ sung Tên tài liệu mới]',
            sourceType: 'Tạp chí / Cơ sở dữ liệu',
            reliability: '[Đánh giá độ tin cậy]',
            accuracy: '[Đánh giá tính chính xác]',
            relevanceNote: '[Ghi chú giá trị sử dụng]',
          },
        ],
      });
    };

    const updateSourceRow = (id: string, field: string, value: string) => {
      onUpdateSpecialModule({
        ...specialModule,
        sourcesTable: specialModule.sourcesTable.map((row) =>
          row.id === id ? { ...row, [field]: value } : row
        ),
      });
    };

    const removeSourceRow = (id: string) => {
      onUpdateSpecialModule({
        ...specialModule,
        sourcesTable: specialModule.sourcesTable.filter((row) => row.id !== id),
      });
    };

    return (
      <div className="space-y-6 rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
        <div>
          <h4 className="text-base font-bold text-[#14261C]">
            Toán tử tìm kiếm học thuật nâng cao đã áp dụng
          </h4>
          <div className="mt-3 overflow-x-auto rounded-lg border border-[#185C3A]/12 bg-white">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="border-b border-[#185C3A]/12 bg-[#DCE9DF]/45 text-[#14261C]">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Toán tử</th>
                  <th className="px-4 py-2.5 font-semibold">Ví dụ truy vấn</th>
                  <th className="px-4 py-2.5 font-semibold">Tác dụng lọc thông tin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#185C3A]/10">
                {specialModule.operators.map((op) => (
                  <tr key={op.operator}>
                    <td className="px-4 py-2.5 font-semibold text-[#185C3A] whitespace-nowrap">
                      {op.operator}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-[#14261C]">{op.syntaxExample}</td>
                    <td className="px-4 py-2.5 text-[#4A5D52]">{op.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#14261C]">Khung tiêu chí đánh giá nguồn tin</h4>
          <ul className="mt-2 space-y-1.5 text-sm text-[#4A5D52]">
            {specialModule.evaluationCriteria.map((criterion) => (
              <li key={criterion} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#185C3A]" />
                <span>{criterion}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-bold text-[#14261C]">
              Bảng tổng hợp đánh giá nguồn tin học thuật
            </h4>
            {isEditing && (
              <button
                type="button"
                onClick={addSourceRow}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#185C3A]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm nguồn tài liệu</span>
              </button>
            )}
          </div>
          <div className="mt-3 overflow-x-auto rounded-lg border border-[#185C3A]/12 bg-white">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="border-b border-[#185C3A]/12 bg-[#DCE9DF]/45 text-[#14261C]">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Tên tài liệu / Nguồn</th>
                  <th className="px-3 py-2.5 font-semibold">Loại nguồn</th>
                  <th className="px-3 py-2.5 font-semibold">Độ tin cậy</th>
                  <th className="px-3 py-2.5 font-semibold">Tính chính xác</th>
                  <th className="px-3 py-2.5 font-semibold">Giá trị sử dụng</th>
                  {isEditing && <th className="px-3 py-2.5 font-semibold">Xóa</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#185C3A]/10">
                {specialModule.sourcesTable.map((row) => (
                  <tr key={row.id}>
                    <td className="px-3 py-2.5 align-top">
                      {isEditing ? (
                        <input
                          type="text"
                          value={row.sourceTitle}
                          onChange={(e) => updateSourceRow(row.id, 'sourceTitle', e.target.value)}
                          className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                        />
                      ) : (
                        <span className={isPlaceholderText(row.sourceTitle) ? 'italic text-[#4A5D52]' : 'font-medium text-[#14261C]'}>
                          {row.sourceTitle}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 align-top text-[#4A5D52]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={row.sourceType}
                          onChange={(e) => updateSourceRow(row.id, 'sourceType', e.target.value)}
                          className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                        />
                      ) : (
                        row.sourceType
                      )}
                    </td>
                    <td className="px-3 py-2.5 align-top text-[#4A5D52]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={row.reliability}
                          onChange={(e) => updateSourceRow(row.id, 'reliability', e.target.value)}
                          className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                        />
                      ) : (
                        row.reliability
                      )}
                    </td>
                    <td className="px-3 py-2.5 align-top text-[#4A5D52]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={row.accuracy}
                          onChange={(e) => updateSourceRow(row.id, 'accuracy', e.target.value)}
                          className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                        />
                      ) : (
                        row.accuracy
                      )}
                    </td>
                    <td className="px-3 py-2.5 align-top text-[#4A5D52]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={row.relevanceNote}
                          onChange={(e) => updateSourceRow(row.id, 'relevanceNote', e.target.value)}
                          className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                        />
                      ) : (
                        row.relevanceNote
                      )}
                    </td>
                    {isEditing && (
                      <td className="px-3 py-2.5 align-top">
                        <button
                          type="button"
                          onClick={() => removeSourceRow(row.id)}
                          aria-label={`Xóa nguồn ${row.sourceTitle}`}
                          className="rounded p-1 text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (specialModule.type === 'prompt-engineering') {
    const { comparison, tasks, evaluationCriteria } = specialModule;
    return (
      <PromptEngineeringArtifact
        specialModule={specialModule}
        comparison={comparison}
        tasks={tasks}
        evaluationCriteria={evaluationCriteria}
        isEditing={isEditing}
        onUpdateSpecialModule={onUpdateSpecialModule}
      />
    );
  }

  if (specialModule.type === 'team-collaboration') {
    const addTaskRow = () => {
      onUpdateSpecialModule({
        ...specialModule,
        tasks: [
          ...specialModule.tasks,
          {
            id: `task-${Date.now()}`,
            taskName: '[Tên công việc mới]',
            toolUsed: 'Google Workspace / Trello',
            rolePlaceholder: '[Người phụ trách]',
            progressStatus: 'Đang thực hiện',
          },
        ],
      });
    };

    const updateTask = (id: string, field: string, value: string) => {
      onUpdateSpecialModule({
        ...specialModule,
        tasks: specialModule.tasks.map((t) => (t.id === id ? { ...t, [field]: value } : t)),
      });
    };

    const removeTask = (id: string) => {
      onUpdateSpecialModule({
        ...specialModule,
        tasks: specialModule.tasks.filter((t) => t.id !== id),
      });
    };

    return (
      <div className="space-y-4 rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-base font-bold text-[#14261C]">
              Bảng phân công nhiệm vụ &amp; Theo dõi tiến độ nhóm
            </h4>
            <p className="mt-1 text-xs text-[#4A5D52]">{specialModule.platformSummary}</p>
          </div>
          {isEditing && (
            <button
              type="button"
              onClick={addTaskRow}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#185C3A]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Thêm đầu việc</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#185C3A]/12 bg-white">
          <table className="w-full min-w-[580px] text-left text-xs">
            <thead className="border-b border-[#185C3A]/12 bg-[#DCE9DF]/45 text-[#14261C]">
              <tr>
                <th className="px-3 py-2.5 font-semibold">Đầu việc / Giai đoạn</th>
                <th className="px-3 py-2.5 font-semibold">Công cụ sử dụng</th>
                <th className="px-3 py-2.5 font-semibold">Phân công vai trò</th>
                <th className="px-3 py-2.5 font-semibold">Trạng thái</th>
                {isEditing && <th className="px-3 py-2.5 font-semibold">Xóa</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#185C3A]/10">
              {specialModule.tasks.map((task) => (
                <tr key={task.id}>
                  <td className="px-3 py-2.5 font-medium text-[#14261C]">
                    {isEditing ? (
                      <input
                        type="text"
                        value={task.taskName}
                        onChange={(e) => updateTask(task.id, 'taskName', e.target.value)}
                        className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                      />
                    ) : (
                      task.taskName
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-[#4A5D52]">
                    {isEditing ? (
                      <input
                        type="text"
                        value={task.toolUsed}
                        onChange={(e) => updateTask(task.id, 'toolUsed', e.target.value)}
                        className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                      />
                    ) : (
                      task.toolUsed
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-[#4A5D52]">
                    {isEditing ? (
                      <input
                        type="text"
                        value={task.rolePlaceholder}
                        onChange={(e) => updateTask(task.id, 'rolePlaceholder', e.target.value)}
                        className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                      />
                    ) : (
                      <span className={isPlaceholderText(task.rolePlaceholder) ? 'italic' : 'text-[#14261C]'}>
                        {task.rolePlaceholder}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-[#185C3A] font-medium">
                    {isEditing ? (
                      <input
                        type="text"
                        value={task.progressStatus}
                        onChange={(e) => updateTask(task.id, 'progressStatus', e.target.value)}
                        className="w-full rounded border border-[#185C3A]/25 px-2 py-1 text-xs"
                      />
                    ) : (
                      task.progressStatus
                    )}
                  </td>
                  {isEditing && (
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        onClick={() => removeTask(task.id)}
                        aria-label={`Xóa đầu việc ${task.taskName}`}
                        className="rounded p-1 text-red-700 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (specialModule.type === 'ai-content-creation') {
    return (
      <div className="space-y-5 rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[#185C3A]/12 bg-white p-4">
            <p className="text-xs font-semibold text-[#185C3A]">Ý tưởng nội dung</p>
            {isEditing ? (
              <input
                type="text"
                value={specialModule.conceptTitle}
                onChange={(e) =>
                  onUpdateSpecialModule({ ...specialModule, conceptTitle: e.target.value })
                }
                className="mt-1.5 w-full rounded border border-[#185C3A]/25 px-2.5 py-1.5 text-sm"
              />
            ) : (
              <p className={`mt-1 text-sm ${isPlaceholderText(specialModule.conceptTitle) ? 'italic text-[#4A5D52]' : 'font-semibold text-[#14261C]'}`}>
                {specialModule.conceptTitle}
              </p>
            )}
          </div>
          <div className="rounded-lg border border-[#185C3A]/12 bg-white p-4">
            <p className="text-xs font-semibold text-[#185C3A]">Đối tượng tiếp nhận</p>
            {isEditing ? (
              <input
                type="text"
                value={specialModule.targetAudience}
                onChange={(e) =>
                  onUpdateSpecialModule({ ...specialModule, targetAudience: e.target.value })
                }
                className="mt-1.5 w-full rounded border border-[#185C3A]/25 px-2.5 py-1.5 text-sm"
              />
            ) : (
              <p className={`mt-1 text-sm ${isPlaceholderText(specialModule.targetAudience) ? 'italic text-[#4A5D52]' : 'text-[#14261C]'}`}>
                {specialModule.targetAudience}
              </p>
            )}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-[#14261C]">Quy trình 4 bước sáng tạo Người – AI</h4>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {specialModule.workflowSteps.map((step) => (
              <div key={step.stepNumber} className="rounded-lg border border-[#185C3A]/12 bg-white p-4">
                <p className="text-xs font-semibold text-[#185C3A] tabular-nums">
                  Bước {step.stepNumber} · {step.stage}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A5D52]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#185C3A]/12 bg-white p-4">
          <p className="text-xs font-semibold text-[#185C3A]">Đánh giá hiệu quả AI trong sáng tạo</p>
          {isEditing ? (
            <textarea
              rows={3}
              value={specialModule.evaluationNote}
              onChange={(e) =>
                onUpdateSpecialModule({ ...specialModule, evaluationNote: e.target.value })
              }
              className="mt-2 w-full rounded border border-[#185C3A]/25 p-2 text-sm"
            />
          ) : (
            <p className={`mt-1.5 text-sm leading-relaxed ${isPlaceholderText(specialModule.evaluationNote) ? 'italic text-[#4A5D52]' : 'text-[#14261C]'}`}>
              {specialModule.evaluationNote}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ai-ethics
  return (
    <div className="space-y-5 rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
      <h4 className="text-base font-bold text-[#14261C]">
        4 Nguyên tắc sử dụng AI có trách nhiệm trong học tập &amp; nghiên cứu
      </h4>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {specialModule.principles.map((p) => (
          <div key={p.title} className="rounded-lg border border-[#185C3A]/12 bg-white p-4">
            <h5 className="text-sm font-bold text-[#185C3A]">{p.title}</h5>
            <p className="mt-2 text-xs leading-relaxed text-[#4A5D52]">{p.analysis}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-[#185C3A]/25 bg-[#DCE9DF]/40 p-5">
        <p className="text-xs font-bold text-[#185C3A]">Cam kết liêm chính học thuật cá nhân</p>
        {isEditing ? (
          <textarea
            rows={3}
            value={specialModule.personalCommitment}
            onChange={(e) =>
              onUpdateSpecialModule({ ...specialModule, personalCommitment: e.target.value })
            }
            className="mt-2 w-full rounded border border-[#185C3A]/25 bg-white p-2.5 text-sm"
          />
        ) : (
          <blockquote className="font-editorial mt-2 text-base italic leading-relaxed text-[#14261C]">
            “{specialModule.personalCommitment}”
          </blockquote>
        )}
      </div>
    </div>
  );
};
