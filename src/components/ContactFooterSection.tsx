import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Plus,
  RotateCcw,
  Share2,
  Trash2,
  Upload,
} from 'lucide-react';
import { ContactInfo, SocialLinkItem } from '../types/portfolio';
import { isPlaceholderText, validateExternalUrl } from '../utils/portfolioStorage';

interface ContactFooterSectionProps {
  contact: ContactInfo;
  isEditMode: boolean;
  onUpdateContact: (patch: Partial<ContactInfo>) => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDefaults: () => void;
  statusMessage: string | null;
}

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  contact,
  isEditMode,
  onUpdateContact,
  onExportJson,
  onImportJson,
  onResetDefaults,
  statusMessage,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [newPlatform, setNewPlatform] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const emailIsPlaceholder = isPlaceholderText(contact.email);

  const handleCopyEmail = async () => {
    if (emailIsPlaceholder || !contact.email.trim()) return;
    try {
      await navigator.clipboard.writeText(contact.email.trim());
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked in some contexts
    }
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShareUrl(true);
      setTimeout(() => setCopiedShareUrl(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    setLinkError(null);
    const checked = validateExternalUrl(newUrl);
    if (!checked.valid) {
      setLinkError(checked.reason || 'Đường dẫn chưa hợp lệ.');
      return;
    }
    const created: SocialLinkItem = {
      id: `lnk-${Date.now()}`,
      platform: newPlatform.trim() || 'Liên kết',
      label: newLabel.trim() || checked.normalized,
      url: checked.normalized,
    };
    onUpdateContact({ links: [...contact.links, created] });
    setNewPlatform('');
    setNewLabel('');
    setNewUrl('');
  };

  const handleUpdateLinkUrl = (id: string, rawUrl: string) => {
    onUpdateContact({
      links: contact.links.map((item) => (item.id === id ? { ...item, url: rawUrl } : item)),
    });
  };

  const handleRemoveLink = (id: string) => {
    onUpdateContact({
      links: contact.links.filter((item) => item.id !== id),
    });
  };

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-[#185C3A]/12 bg-[#F8F7F2] pt-16 pb-12 lg:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#185C3A]">Contact</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-3xl">
              Thông tin liên hệ &amp; Kết nối học tập
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5D52]">
              Cảm ơn Quý Thầy/Cô và các bạn đã dành thời gian xem Digital Portfolio của Nhữ Nhật
              Anh. Mọi góp ý về nội dung học tập và sản phẩm dự án xin vui lòng gửi qua thông tin
              bên cạnh.
            </p>

            {/* Portfolio Backup & Sharing Utilities */}
            <div className="mt-8 rounded-xl border border-[#185C3A]/15 bg-[#E8E3D8]/45 p-5">
              <p className="text-xs font-bold text-[#14261C]">
                Lưu trữ &amp; Chia sẻ hồ sơ cuối kỳ
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A5D52]">
                Sao chép đường dẫn URL để chia sẻ trực tuyến hoặc xuất tệp dữ liệu JSON để lưu
                trữ toàn bộ nội dung bạn đã cập nhật.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#185C3A] px-3.5 py-2 text-xs font-semibold text-[#F8F7F2] hover:bg-[#11442B] cursor-pointer"
                >
                  {copiedShareUrl ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                  <span>{copiedShareUrl ? 'Đã sao chép URL' : 'Sao chép liên kết URL'}</span>
                </button>

                <button
                  type="button"
                  onClick={onExportJson}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#185C3A]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#14261C] hover:bg-[#DCE9DF]/50 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Xuất JSON</span>
                </button>

                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onImportJson(file);
                    e.target.value = '';
                  }}
                  className="hidden"
                  aria-label="Nhập dữ liệu Portfolio từ tệp JSON"
                />
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#185C3A]/25 bg-white px-3.5 py-2 text-xs font-semibold text-[#14261C] hover:bg-[#DCE9DF]/50 cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Nhập JSON</span>
                </button>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#185C3A]/20 px-3 py-2 text-xs font-medium text-[#4A5D52] hover:text-[#14261C] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Khôi phục mẫu</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmReset(false);
                      }}
                      className="rounded-lg bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                    >
                      Xác nhận khôi phục
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-[#185C3A]/20 px-3 py-2 text-xs font-medium text-[#4A5D52] cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>

              {statusMessage && (
                <p className="mt-3 text-xs font-semibold text-[#185C3A]" role="status">
                  {statusMessage}
                </p>
              )}
            </div>
          </div>

          {/* Right contact details & editable fields */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#185C3A]/15 bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#4A5D52]">Họ và tên</p>
                  <p className="mt-1 text-base font-bold text-[#14261C]">{contact.fullName}</p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#4A5D52]">
                    <Mail className="h-3.5 w-3.5 text-[#185C3A]" />
                    <span>Email cá nhân</span>
                  </p>
                  {isEditMode ? (
                    <input
                      type="email"
                      value={contact.email}
                      onChange={(e) => onUpdateContact({ email: e.target.value })}
                      aria-label="Email cá nhân"
                      className="mt-1 w-full rounded-lg border border-[#185C3A]/30 px-3 py-1.5 text-sm text-[#14261C]"
                    />
                  ) : (
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {emailIsPlaceholder ? (
                        <span className="text-sm italic text-[#4A5D52]">{contact.email}</span>
                      ) : (
                        <>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-sm font-semibold text-[#185C3A] hover:underline break-all"
                          >
                            {contact.email}
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Sao chép địa chỉ email"
                            className="inline-flex items-center gap-1 rounded border border-[#185C3A]/20 px-2 py-0.5 text-xs text-[#4A5D52] hover:text-[#185C3A] cursor-pointer"
                          >
                            {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            <span>{copiedEmail ? 'Đã chép' : 'Sao chép'}</span>
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-[#4A5D52]">
                    <GraduationCap className="h-3.5 w-3.5 text-[#185C3A]" />
                    <span>Trường / Khoa đào tạo</span>
                  </p>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={contact.schoolAndFaculty}
                      onChange={(e) => onUpdateContact({ schoolAndFaculty: e.target.value })}
                      aria-label="Trường và Khoa đào tạo"
                      className="mt-1 w-full rounded-lg border border-[#185C3A]/30 px-3 py-1.5 text-sm text-[#14261C]"
                    />
                  ) : (
                    <p
                      className={`mt-1 text-sm ${
                        isPlaceholderText(contact.schoolAndFaculty)
                          ? 'italic text-[#4A5D52]'
                          : 'font-medium text-[#14261C]'
                      }`}
                    >
                      {contact.schoolAndFaculty}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-[#4A5D52]">Khóa / Lớp học phần</p>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={contact.academicYearPlaceholder}
                      onChange={(e) =>
                        onUpdateContact({ academicYearPlaceholder: e.target.value })
                      }
                      aria-label="Khóa học hoặc lớp học phần"
                      className="mt-1 w-full rounded-lg border border-[#185C3A]/30 px-3 py-1.5 text-sm text-[#14261C]"
                    />
                  ) : (
                    <p
                      className={`mt-1 text-sm ${
                        isPlaceholderText(contact.academicYearPlaceholder)
                          ? 'italic text-[#4A5D52]'
                          : 'text-[#14261C]'
                      }`}
                    >
                      {contact.academicYearPlaceholder}
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-[#4A5D52]">Mã số sinh viên</p>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={contact.studentIdPlaceholder}
                      onChange={(e) =>
                        onUpdateContact({ studentIdPlaceholder: e.target.value })
                      }
                      aria-label="Mã số sinh viên"
                      className="mt-1 w-full rounded-lg border border-[#185C3A]/30 px-3 py-1.5 text-sm text-[#14261C]"
                    />
                  ) : (
                    <p
                      className={`mt-1 text-sm tabular-nums ${
                        isPlaceholderText(contact.studentIdPlaceholder)
                          ? 'italic text-[#4A5D52]'
                          : 'text-[#14261C]'
                      }`}
                    >
                      {contact.studentIdPlaceholder}
                    </p>
                  )}
                </div>
              </div>

              {/* Social & Learning Links */}
              <div className="mt-8 border-t border-[#185C3A]/12 pt-6">
                <h3 className="text-sm font-bold text-[#14261C]">
                  Liên kết mạng xã hội &amp; Nền tảng học tập
                </h3>

                <div className="mt-4 space-y-3">
                  {contact.links.map((item) => {
                    const hasValidUrl = Boolean(item.url && validateExternalUrl(item.url).valid);
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col gap-2 rounded-lg border border-[#185C3A]/12 bg-[#F8F7F2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#185C3A]">{item.platform}</p>
                          <p className="text-sm text-[#14261C]">{item.label}</p>
                        </div>

                        {isEditMode ? (
                          <div className="flex flex-1 items-center gap-2 sm:max-w-xs">
                            <input
                              type="text"
                              value={item.url}
                              onChange={(e) => handleUpdateLinkUrl(item.id, e.target.value)}
                              placeholder="https://..."
                              aria-label={`Đường dẫn ${item.platform}`}
                              className="w-full rounded border border-[#185C3A]/25 bg-white px-2.5 py-1.5 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveLink(item.id)}
                              aria-label={`Xóa liên kết ${item.platform}`}
                              className="rounded p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ) : hasValidUrl ? (
                          <a
                            href={validateExternalUrl(item.url).normalized}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-xs font-semibold text-[#185C3A] hover:underline"
                          >
                            <span>Truy cập liên kết</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span className="text-xs italic text-[#4A5D52]">
                            [Chờ bổ sung đường dẫn]
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {isEditMode && (
                  <form
                    onSubmit={handleAddLink}
                    className="mt-4 grid grid-cols-1 gap-2 rounded-lg border border-dashed border-[#185C3A]/25 bg-[#F8F7F2] p-3 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={newPlatform}
                      onChange={(e) => setNewPlatform(e.target.value)}
                      placeholder="Nền tảng (Canva, GitHub...)"
                      aria-label="Tên nền tảng mới"
                      className="rounded border border-[#185C3A]/25 bg-white px-2.5 py-1.5 text-xs sm:col-span-3"
                    />
                    <input
                      type="text"
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      placeholder="Mô tả ngắn"
                      aria-label="Mô tả liên kết mới"
                      className="rounded border border-[#185C3A]/25 bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                    />
                    <input
                      type="text"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://..."
                      aria-label="URL liên kết mới"
                      className="rounded border border-[#185C3A]/25 bg-white px-2.5 py-1.5 text-xs sm:col-span-3"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1 rounded bg-[#185C3A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#11442B] sm:col-span-2 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Thêm</span>
                    </button>
                    {linkError && (
                      <p className="text-xs font-medium text-red-700 sm:col-span-12" role="alert">
                        {linkError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean minimal academic footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-[#185C3A]/12 pt-6 text-xs text-[#4A5D52] sm:flex-row">
          <p>© 2026 Nhữ Nhật Anh · Digital Portfolio</p>
          <p>Quản trị Dịch vụ Du lịch và Lữ hành · Nhập môn Công nghệ số &amp; Ứng dụng AI</p>
        </div>
      </div>
    </footer>
  );
};
