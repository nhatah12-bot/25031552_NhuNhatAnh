import React, { useRef, useState } from 'react';
import {
  ExternalLink,
  FileText,
  Film,
  Image as ImageIcon,
  Link2,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { AttachmentKind, ProjectAttachment } from '../types/portfolio';
import { formatFileSize, validateExternalUrl } from '../utils/portfolioStorage';

interface ProjectEvidenceZoneProps {
  projectId: string;
  attachments: ProjectAttachment[];
  onAddAttachment: (attachment: ProjectAttachment) => void;
  onRemoveAttachment: (attachmentId: string) => void;
}

const KIND_TABS: { id: AttachmentKind; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'image', label: 'Hình ảnh', icon: ImageIcon },
  { id: 'pdf', label: 'Tệp PDF', icon: FileText },
  { id: 'video', label: 'Video', icon: Film },
  { id: 'link', label: 'Đường dẫn sản phẩm', icon: Link2 },
];

export const ProjectEvidenceZone: React.FC<ProjectEvidenceZoneProps> = ({
  projectId,
  attachments,
  onAddAttachment,
  onRemoveAttachment,
}) => {
  const [activeTab, setActiveTab] = useState<AttachmentKind>('image');
  const [titleInput, setTitleInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [noteInput, setNoteInput] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<ProjectAttachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, expectedKind: 'image' | 'pdf' | 'video') => {
    setErrorMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = expectedKind === 'video' ? 5 * 1024 * 1024 : 3.5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorMessage(
        `Tệp "${file.name}" vượt quá giới hạn lưu trữ trình duyệt (${formatFileSize(maxBytes)}). Với tệp lớn, hãy dùng mục Đường dẫn sản phẩm (Google Drive / YouTube).`
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAddAttachment({
          id: `${projectId}-att-${Date.now()}`,
          kind: expectedKind,
          title: titleInput.trim() || file.name,
          url: reader.result,
          fileName: file.name,
          fileSize: file.size,
          note: noteInput.trim() || undefined,
          addedAt: new Date().toISOString().slice(0, 10),
        });
        setTitleInput('');
        setNoteInput('');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddExternalUrl = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const checked = validateExternalUrl(urlInput);
    if (!checked.valid) {
      setErrorMessage(checked.reason || 'Đường dẫn URL không hợp lệ.');
      return;
    }

    onAddAttachment({
      id: `${projectId}-att-${Date.now()}`,
      kind: activeTab === 'video' ? 'video' : 'link',
      title: titleInput.trim() || (activeTab === 'video' ? 'Video minh chứng sản phẩm' : 'Liên kết sản phẩm học tập'),
      url: checked.normalized,
      note: noteInput.trim() || undefined,
      addedAt: new Date().toISOString().slice(0, 10),
    });
    setTitleInput('');
    setUrlInput('');
    setNoteInput('');
  };

  const getAcceptAttribute = () => {
    if (activeTab === 'image') return 'image/*';
    if (activeTab === 'pdf') return 'application/pdf,.pdf';
    if (activeTab === 'video') return 'video/*';
    return '*/*';
  };

  return (
    <div className="rounded-xl border border-[#185C3A]/15 bg-[#F8F7F2] p-5 sm:p-6">
      <div className="flex flex-col gap-1">
        <h4 className="text-base font-bold text-[#14261C]">
          Khu vực tải lên minh chứng &amp; Đường dẫn sản phẩm
        </h4>
        <p className="text-xs leading-relaxed text-[#4A5D52]">
          Mỗi dự án hỗ trợ đính kèm trực tiếp ảnh chụp màn hình, tài liệu PDF, video hoặc đường dẫn
          sản phẩm (Google Drive, Canva, YouTube). Dữ liệu được lưu cục bộ trên trình duyệt và có
          thể xuất thành tệp JSON dự phòng.
        </p>
      </div>

      {/* Upload kind selector tabs */}
      <div
        role="tablist"
        aria-label="Loại minh chứng cần thêm"
        className="mt-4 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#E8E3D8]/70 p-1"
      >
        {KIND_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                setActiveTab(tab.id);
                setErrorMessage(null);
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white text-[#185C3A]'
                  : 'text-[#4A5D52] hover:text-[#14261C]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Upload / URL input form */}
      <div className="mt-4 rounded-lg border border-[#185C3A]/12 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-[#4A5D52]">Tên minh chứng (tùy chọn)</span>
            <input
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder={
                activeTab === 'image'
                  ? 'Ví dụ: Ảnh chụp cây thư mục Google Drive'
                  : activeTab === 'pdf'
                  ? 'Ví dụ: Báo cáo đánh giá nguồn tin học thuật'
                  : activeTab === 'video'
                  ? 'Ví dụ: Video thuyết trình sản phẩm'
                  : 'Ví dụ: Liên kết thiết kế Canva / Tài liệu Drive'
              }
              className="mt-1 w-full rounded-lg border border-[#185C3A]/20 px-3 py-2 text-xs text-[#14261C] focus:border-[#185C3A] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[#4A5D52]">Ghi chú ngắn (tùy chọn)</span>
            <input
              type="text"
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Ví dụ: Phiên bản nộp cuối kỳ"
              className="mt-1 w-full rounded-lg border border-[#185C3A]/20 px-3 py-2 text-xs text-[#14261C] focus:border-[#185C3A] focus:outline-none"
            />
          </label>
        </div>

        {(activeTab === 'image' || activeTab === 'pdf' || activeTab === 'video') && (
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept={getAcceptAttribute()}
              onChange={(e) =>
                handleFileUpload(e, activeTab === 'image' ? 'image' : activeTab === 'pdf' ? 'pdf' : 'video')
              }
              className="hidden"
              aria-label={`Chọn tệp ${activeTab}`}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#185C3A] px-4 py-2 text-xs font-semibold text-[#F8F7F2] hover:bg-[#11442B] transition-colors cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>
                {activeTab === 'image'
                  ? 'Tải lên Hình ảnh'
                  : activeTab === 'pdf'
                  ? 'Tải lên tệp PDF'
                  : 'Tải lên Video (≤ 5MB)'}
              </span>
            </button>
          </div>
        )}

        {(activeTab === 'link' || activeTab === 'video') && (
          <form onSubmit={handleAddExternalUrl} className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              aria-label="Đường dẫn URL sản phẩm"
              placeholder={
                activeTab === 'video'
                  ? 'Hoặc dán liên kết video (YouTube, Google Drive...)'
                  : 'Dán đường dẫn sản phẩm (https://drive.google.com/...)'
              }
              className="flex-1 rounded-lg border border-[#185C3A]/20 px-3 py-2 text-xs text-[#14261C] focus:border-[#185C3A] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#185C3A] px-4 py-2 text-xs font-semibold text-[#185C3A] hover:bg-[#185C3A] hover:text-[#F8F7F2] transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Lưu liên kết</span>
            </button>
          </form>
        )}

        {errorMessage && (
          <p className="mt-2.5 text-xs font-medium text-red-700" role="alert">
            {errorMessage}
          </p>
        )}
      </div>

      {/* Attached evidence list */}
      <div className="mt-5">
        <p className="text-xs font-semibold text-[#14261C] tabular-nums">
          Danh sách minh chứng đã đính kèm ({attachments.length})
        </p>

        {attachments.length === 0 ? (
          <p className="mt-2 rounded-lg border border-dashed border-[#185C3A]/20 bg-white/60 px-4 py-5 text-center text-xs text-[#4A5D52]">
            Chưa có tệp hoặc đường dẫn nào được thêm cho dự án này. Hãy chọn loại tài liệu ở trên
            để bổ sung minh chứng thực tế của bạn.
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {attachments.map((att) => (
              <div
                key={att.id}
                className="flex items-start justify-between gap-3 rounded-lg border border-[#185C3A]/15 bg-white p-3.5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  {att.kind === 'image' ? (
                    <img
                      src={att.url}
                      alt={att.title}
                      className="h-14 w-14 shrink-0 rounded-md border border-[#185C3A]/12 object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#DCE9DF]/60 text-[#185C3A]">
                      {att.kind === 'pdf' && <FileText className="h-5 w-5" />}
                      {att.kind === 'video' && <Film className="h-5 w-5" />}
                      {att.kind === 'link' && <Link2 className="h-5 w-5" />}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#14261C]">{att.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#4A5D52] tabular-nums">
                      {att.kind.toUpperCase()}
                      {att.fileSize ? ` · ${formatFileSize(att.fileSize)}` : ''} · {att.addedAt}
                    </p>
                    {att.note && <p className="mt-1 text-[11px] text-[#4A5D52]">{att.note}</p>}

                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      {(att.url.startsWith('data:') || att.url.startsWith('/assets/')) ? (
                        <>
                          {(att.kind === 'image' || att.kind === 'video' || att.kind === 'pdf') && (
                            <button
                              type="button"
                              onClick={() => setPreviewItem(att)}
                              className="text-xs font-semibold text-[#185C3A] hover:underline cursor-pointer"
                            >
                              Xem trước
                            </button>
                          )}
                          <a
                            href={att.url}
                            download={att.fileName || att.title}
                            className="text-xs font-medium text-[#4A5D52] hover:text-[#14261C] hover:underline"
                          >
                            Tải xuống
                          </a>
                          {att.url.startsWith('/assets/') && (
                            <a
                              href={att.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#185C3A] hover:underline"
                            >
                              <span>Mở tab mới</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </>
                      ) : (
                        <a
                          href={att.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#185C3A] hover:underline"
                        >
                          <span>Mở liên kết</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveAttachment(att.id)}
                  aria-label={`Xóa minh chứng ${att.title}`}
                  className="rounded p-1.5 text-[#4A5D52] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inline media preview lightbox */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem trước ${previewItem.title}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#14261C]/75 p-4"
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-2xl bg-[#F8F7F2] shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#185C3A]/15 px-5 py-3.5">
              <p className="truncate text-sm font-bold text-[#14261C]">{previewItem.title}</p>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewItem.url}
                  download={previewItem.fileName || previewItem.title}
                  className="rounded-lg border border-[#185C3A]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/50"
                >
                  Tải xuống
                </a>
                {!previewItem.url.startsWith('data:') && (
                  <a
                    href={previewItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#185C3A] px-3 py-1.5 text-xs font-semibold text-[#F8F7F2] hover:bg-[#11442B]"
                  >
                    <span>Mở tab mới</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#185C3A] hover:bg-[#DCE9DF]/60 cursor-pointer"
                >
                  Đóng xem trước
                </button>
              </div>
            </div>
            <div className="max-h-[75vh] overflow-auto p-4">
              {previewItem.kind === 'image' && (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="mx-auto max-h-[65vh] rounded-lg object-contain"
                />
              )}
              {previewItem.kind === 'video' && (
                <video
                  src={previewItem.url}
                  controls
                  className="mx-auto max-h-[65vh] w-full rounded-lg bg-black"
                />
              )}
              {previewItem.kind === 'pdf' && (
                <div className="space-y-3">
                  {previewItem.note && (
                    <p className="rounded-lg bg-[#E8E3D8]/60 px-3.5 py-2 text-xs text-[#4A5D52]">
                      {previewItem.note}
                    </p>
                  )}
                  <object
                    data={previewItem.url}
                    type="application/pdf"
                    aria-label={previewItem.title}
                    className="h-[60vh] w-full rounded-lg border border-[#185C3A]/15 bg-white"
                  >
                    <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                      <FileText className="h-10 w-10 text-[#185C3A]" />
                      <p className="mt-3 text-sm font-semibold text-[#14261C]">
                        Trình duyệt không hỗ trợ hiển thị PDF trực tiếp trong khung xem trước.
                      </p>
                      <p className="mt-1 text-xs text-[#4A5D52]">
                        Vui lòng sử dụng nút Tải xuống hoặc Mở tab mới ở phía trên để đọc toàn văn
                        tài liệu.
                      </p>
                    </div>
                  </object>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
