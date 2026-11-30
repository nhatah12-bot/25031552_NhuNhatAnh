import { useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import {
  ContactInfo,
  PersonalValue,
  PortfolioData,
  ProfileInfo,
  ProjectAttachment,
  ProjectItem,
  ReflectionData,
} from './types/portfolio';
import {
  getNextProjectId,
  getPrevProjectId,
  mergePortfolioDefaults,
  parsePortfolioImport,
  PORTFOLIO_STORAGE_KEY,
} from './utils/portfolioStorage';
import { Navbar } from './components/Navbar';
import { HeroAboutSection } from './components/HeroAboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ReflectionSection } from './components/ReflectionSection';
import { ContactFooterSection } from './components/ContactFooterSection';

export default function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(() => {
    try {
      const raw = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
      if (!raw) return DEFAULT_PORTFOLIO;
      return mergePortfolioDefaults(DEFAULT_PORTFOLIO, JSON.parse(raw));
    } catch {
      return DEFAULT_PORTFOLIO;
    }
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Persist changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(portfolio));
    } catch {
      setStatusMessage(
        'Dung lượng lưu trữ trình duyệt đã gần đầy. Hãy dùng Xuất JSON để sao lưu hoặc dùng liên kết Drive cho tệp lớn.'
      );
    }
  }, [portfolio]);

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'reflection', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setSelectedProjectId(null);
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleUpdateProfile = (patch: Partial<ProfileInfo>) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      profile: { ...prev.profile, ...patch },
    }));
  };

  const handleUpdateValue = (id: string, patch: Partial<PersonalValue>) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      personalValues: prev.personalValues.map((v) => (v.id === id ? { ...v, ...patch } : v)),
    }));
  };

  const handleUpdateProject = (projectId: string, patch: Partial<ProjectItem>) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, ...patch } : p)),
    }));
  };

  const handleAddAttachment = (projectId: string, attachment: ProjectAttachment) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      projects: prev.projects.map((p) =>
        p.id === projectId ? { ...p, attachments: [...p.attachments, attachment] } : p
      ),
    }));
  };

  const handleRemoveAttachment = (projectId: string, attachmentId: string) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, attachments: p.attachments.filter((a) => a.id !== attachmentId) }
          : p
      ),
    }));
  };

  const handleUpdateReflection = (patch: Partial<ReflectionData>) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      reflection: { ...prev.reflection, ...patch },
    }));
  };

  const handleUpdateContact = (patch: Partial<ContactInfo>) => {
    setPortfolio((prev) => ({
      ...prev,
      lastUpdated: new Date().toISOString().slice(0, 10),
      contact: { ...prev.contact, ...patch },
    }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(portfolio, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nhu-nhat-anh-digital-portfolio-${portfolio.lastUpdated}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Đã tải xuống tệp sao lưu Digital Portfolio (.json).');
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const result = parsePortfolioImport(text, DEFAULT_PORTFOLIO);
      if (result.ok) {
        setPortfolio(result.data);
        setStatusMessage('Đã nhập dữ liệu Digital Portfolio thành công.');
      } else {
        setStatusMessage(result.error);
      }
    } catch {
      setStatusMessage('Không thể đọc tệp JSON đã chọn.');
    }
  };

  const handleResetDefaults = () => {
    setPortfolio(DEFAULT_PORTFOLIO);
    try {
      localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
    } catch {
      // ignore storage removal errors
    }
    setStatusMessage('Đã khôi phục toàn bộ nội dung mẫu ban đầu.');
  };

  const selectedProject = selectedProjectId
    ? portfolio.projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#14261C]">
      <Navbar
        activeSection={activeSection}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
        onNavigate={handleNavigate}
      />

      {isEditMode && (
        <div
          role="status"
          className="border-b border-[#185C3A]/20 bg-[#DCE9DF]/65 px-4 py-2.5 text-center text-xs font-medium text-[#14261C]"
        >
          Chế độ chỉnh sửa đang bật — Bạn có thể sửa trực tiếp các khung văn bản, thông tin cá
          nhân và bảng biểu; mọi thay đổi tự động lưu trên trình duyệt.
        </div>
      )}

      <main>
        <HeroAboutSection
          profile={portfolio.profile}
          personalValues={portfolio.personalValues}
          isEditMode={isEditMode}
          onUpdateProfile={handleUpdateProfile}
          onUpdateValue={handleUpdateValue}
          onNavigate={handleNavigate}
        />

        <ProjectsSection
          projects={portfolio.projects}
          onSelectProject={(projectId) => setSelectedProjectId(projectId)}
        />

        <ReflectionSection
          reflection={portfolio.reflection}
          isEditMode={isEditMode}
          onUpdateReflection={handleUpdateReflection}
        />
      </main>

      <ContactFooterSection
        contact={portfolio.contact}
        isEditMode={isEditMode}
        onUpdateContact={handleUpdateContact}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onResetDefaults={handleResetDefaults}
        statusMessage={statusMessage}
      />

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          totalProjects={portfolio.projects.length}
          globalEditMode={isEditMode}
          onCloseToHome={() => {
            setSelectedProjectId(null);
            handleNavigate('home');
          }}
          onPrevProject={() => {
            const prevId = getPrevProjectId(portfolio.projects, selectedProject.id);
            if (prevId) setSelectedProjectId(prevId);
          }}
          onNextProject={() => {
            const nextId = getNextProjectId(portfolio.projects, selectedProject.id);
            if (nextId) setSelectedProjectId(nextId);
          }}
          onUpdateProject={handleUpdateProject}
          onAddAttachment={handleAddAttachment}
          onRemoveAttachment={handleRemoveAttachment}
        />
      )}
    </div>
  );
}
