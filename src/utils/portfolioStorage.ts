import { PortfolioData, ProjectAttachment, ProjectItem } from '../types/portfolio';

export const PORTFOLIO_STORAGE_KEY = 'nhu_nhat_anh_digital_portfolio_v1';

export function validateExternalUrl(rawUrl: string): { valid: boolean; normalized: string; reason?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, normalized: '', reason: 'Vui lòng nhập đường dẫn URL.' };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, normalized: '', reason: 'Chỉ hỗ trợ liên kết http:// hoặc https://.' };
    }
    if (!parsed.hostname.includes('.')) {
      return { valid: false, normalized: '', reason: 'Tên miền URL chưa hợp lệ.' };
    }
    return { valid: true, normalized: parsed.toString() };
  } catch {
    return { valid: false, normalized: '', reason: 'Định dạng URL không hợp lệ.' };
  }
}

export function formatFileSize(bytes?: number): string {
  if (bytes === undefined || bytes < 0 || Number.isNaN(bytes)) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function getNextProjectId(projects: ProjectItem[], currentId: string): string | null {
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1 || projects.length === 0) return null;
  const nextIdx = (idx + 1) % projects.length;
  return projects[nextIdx].id;
}

export function getPrevProjectId(projects: ProjectItem[], currentId: string): string | null {
  const idx = projects.findIndex((p) => p.id === currentId);
  if (idx === -1 || projects.length === 0) return null;
  const prevIdx = (idx - 1 + projects.length) % projects.length;
  return projects[prevIdx].id;
}

export function countAttachmentsByKind(attachments: ProjectAttachment[]): Record<ProjectAttachment['kind'], number> {
  return attachments.reduce(
    (acc, item) => {
      acc[item.kind] += 1;
      return acc;
    },
    { image: 0, pdf: 0, video: 0, link: 0 }
  );
}

export function countProjectsWithEvidence(projects: ProjectItem[]): number {
  return projects.filter((p) => p.attachments.length > 0).length;
}

export function mergePortfolioDefaults(
  defaults: PortfolioData,
  stored: unknown
): PortfolioData {
  if (!stored || typeof stored !== 'object') {
    return defaults;
  }

  const candidate = stored as Partial<PortfolioData>;
  const storedVersion = typeof candidate.version === 'number' ? candidate.version : 1;
  const isVersionUpgrade = storedVersion < defaults.version;

  const mergedProjects = defaults.projects.map((defProj) => {
    const found = Array.isArray(candidate.projects)
      ? candidate.projects.find((p) => p && p.id === defProj.id)
      : undefined;
    if (!found) return defProj;

    // On version upgrade when Project 03 now ships with authentic PDF evidence,
    // upgrade Project 03 content while keeping any extra user-uploaded attachments.
    if (isVersionUpgrade && defProj.id === 'project-03') {
      const existingAttachments = Array.isArray(found.attachments) ? found.attachments : [];
      const extraUserAttachments = existingAttachments.filter(
        (att) => !defProj.attachments.some((defAtt) => defAtt.url === att.url)
      );
      return {
        ...defProj,
        attachments: [...defProj.attachments, ...extraUserAttachments],
      };
    }

    return {
      ...defProj,
      ...found,
      process: Array.isArray(found.process) ? found.process : defProj.process,
      tools: Array.isArray(found.tools) ? found.tools : defProj.tools,
      attachments: Array.isArray(found.attachments) ? found.attachments : defProj.attachments,
      specialModule: found.specialModule && found.specialModule.type === defProj.specialModule.type
        ? found.specialModule
        : defProj.specialModule,
    };
  });

  const storedContact =
    candidate.contact && typeof candidate.contact === 'object' ? candidate.contact : {};

  return {
    ...defaults,
    version: defaults.version,
    lastUpdated: typeof candidate.lastUpdated === 'string' ? candidate.lastUpdated : defaults.lastUpdated,
    profile: {
      ...defaults.profile,
      ...(candidate.profile && typeof candidate.profile === 'object' ? candidate.profile : {}),
    },
    personalValues: Array.isArray(candidate.personalValues) && candidate.personalValues.length === defaults.personalValues.length
      ? candidate.personalValues
      : defaults.personalValues,
    projects: mergedProjects,
    reflection: {
      ...defaults.reflection,
      ...(candidate.reflection && typeof candidate.reflection === 'object' ? candidate.reflection : {}),
      skillsDeveloped:
        candidate.reflection && Array.isArray(candidate.reflection.skillsDeveloped) && candidate.reflection.skillsDeveloped.length > 0
          ? candidate.reflection.skillsDeveloped
          : defaults.reflection.skillsDeveloped,
    },
    contact: {
      ...defaults.contact,
      ...storedContact,
      studentIdPlaceholder:
        isPlaceholderText((storedContact as { studentIdPlaceholder?: string }).studentIdPlaceholder || '') ||
        !(storedContact as { studentIdPlaceholder?: string }).studentIdPlaceholder
          ? defaults.contact.studentIdPlaceholder
          : (storedContact as { studentIdPlaceholder: string }).studentIdPlaceholder,
      academicYearPlaceholder:
        isPlaceholderText((storedContact as { academicYearPlaceholder?: string }).academicYearPlaceholder || '') ||
        !(storedContact as { academicYearPlaceholder?: string }).academicYearPlaceholder
          ? defaults.contact.academicYearPlaceholder
          : (storedContact as { academicYearPlaceholder: string }).academicYearPlaceholder,
      links:
        candidate.contact && Array.isArray(candidate.contact.links)
          ? candidate.contact.links
          : defaults.contact.links,
    },
  };
}

export function parsePortfolioImport(rawJson: string, defaults: PortfolioData): { ok: true; data: PortfolioData } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as Partial<PortfolioData>).projects)) {
      return { ok: false, error: 'Tệp JSON không đúng cấu trúc Digital Portfolio.' };
    }
    return { ok: true, data: mergePortfolioDefaults(defaults, parsed) };
  } catch {
    return { ok: false, error: 'Không thể đọc tệp JSON. Vui lòng kiểm tra lại định dạng tệp.' };
  }
}

export function isPlaceholderText(value: string): boolean {
  return /\[.*?(bổ sung|cập nhật|điền|thêm).*?\]/i.test(value);
}
