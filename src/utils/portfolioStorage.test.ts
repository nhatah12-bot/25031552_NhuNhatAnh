import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countAttachmentsByKind,
  countProjectsWithEvidence,
  formatFileSize,
  getNextProjectId,
  getPrevProjectId,
  isPlaceholderText,
  mergePortfolioDefaults,
  parsePortfolioImport,
  validateExternalUrl,
} from './portfolioStorage';
import { DEFAULT_PORTFOLIO } from '../data/defaultPortfolio';

test('validateExternalUrl normalizes valid https and domain inputs and rejects unsafe protocols', () => {
  const withHttps = validateExternalUrl('https://drive.google.com/file/d/123');
  assert.equal(withHttps.valid, true);
  assert.equal(withHttps.normalized, 'https://drive.google.com/file/d/123');

  const withoutProtocol = validateExternalUrl('linkedin.com/in/nhu-nhat-anh');
  assert.equal(withoutProtocol.valid, true);
  assert.equal(withoutProtocol.normalized, 'https://linkedin.com/in/nhu-nhat-anh');

  const invalidProto = validateExternalUrl('javascript:alert(1)');
  assert.equal(invalidProto.valid, false);

  const empty = validateExternalUrl('   ');
  assert.equal(empty.valid, false);
});

test('getNextProjectId and getPrevProjectId navigate cleanly across all 6 projects', () => {
  assert.equal(getNextProjectId(DEFAULT_PORTFOLIO.projects, 'project-01'), 'project-02');
  assert.equal(getNextProjectId(DEFAULT_PORTFOLIO.projects, 'project-06'), 'project-01');
  assert.equal(getPrevProjectId(DEFAULT_PORTFOLIO.projects, 'project-01'), 'project-06');
  assert.equal(getPrevProjectId(DEFAULT_PORTFOLIO.projects, 'project-03'), 'project-02');
  assert.equal(getNextProjectId(DEFAULT_PORTFOLIO.projects, 'non-existent'), null);
});

test('formatFileSize formats bytes, KB, and MB cleanly', () => {
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(1048576 * 2.5), '2.50 MB');
  assert.equal(formatFileSize(undefined), '');
});

test('countAttachmentsByKind and countProjectsWithEvidence compute accurate counts', () => {
  const sampleAttachments = [
    { id: '1', kind: 'image' as const, title: 'Img', url: 'data:image/png;base64,a', addedAt: '2026-11-16' },
    { id: '2', kind: 'pdf' as const, title: 'Doc', url: 'data:application/pdf;base64,a', addedAt: '2026-11-16' },
    { id: '3', kind: 'link' as const, title: 'Url', url: 'https://example.com', addedAt: '2026-11-16' },
  ];
  const counts = countAttachmentsByKind(sampleAttachments);
  assert.deepEqual(counts, { image: 1, pdf: 1, video: 0, link: 1 });

  const modifiedProjects = DEFAULT_PORTFOLIO.projects.map((p, idx) =>
    idx === 0 ? { ...p, attachments: sampleAttachments } : p
  );
  assert.equal(countProjectsWithEvidence(modifiedProjects), 2);
});

test('mergePortfolioDefaults preserves stored edits while keeping missing default fields intact', () => {
  const partialStored = {
    profile: { fullName: 'NHỮ NHẬT ANH', bio: 'Updated personal bio' },
    contact: { email: 'nhatanh@example.edu.vn' },
  };
  const merged = mergePortfolioDefaults(DEFAULT_PORTFOLIO, partialStored);
  assert.equal(merged.profile.bio, 'Updated personal bio');
  assert.equal(merged.profile.slogan, DEFAULT_PORTFOLIO.profile.slogan);
  assert.equal(merged.contact.email, 'nhatanh@example.edu.vn');
  assert.equal(merged.projects.length, 6);
});

test('parsePortfolioImport handles invalid JSON and valid exported JSON', () => {
  const bad = parsePortfolioImport('{invalid', DEFAULT_PORTFOLIO);
  assert.equal(bad.ok, false);

  const exported = JSON.stringify(DEFAULT_PORTFOLIO);
  const good = parsePortfolioImport(exported, DEFAULT_PORTFOLIO);
  assert.equal(good.ok, true);
  if (good.ok) {
    assert.equal(good.data.projects.length, 6);
  }
});

test('isPlaceholderText detects bracketed student placeholders accurately', () => {
  assert.equal(isPlaceholderText('[Bổ sung email cá nhân]'), true);
  assert.equal(isPlaceholderText('nhatanh@university.edu.vn'), false);
});

test('mergePortfolioDefaults upgrades v1 stored data to v2 with Project 03 PDF and student ID', () => {
  const v1Stored = {
    version: 1,
    projects: [
      {
        id: 'project-03',
        attachments: [
          {
            id: 'user-extra',
            kind: 'link',
            title: 'Ghi chú thêm',
            url: 'https://example.com/extra',
            addedAt: '2026-11-16',
          },
        ],
      },
    ],
    contact: {
      studentIdPlaceholder: '[Bổ sung Mã số sinh viên (nếu cần)]',
    },
  };
  const upgraded = mergePortfolioDefaults(DEFAULT_PORTFOLIO, v1Stored);
  const p3 = upgraded.projects.find((p) => p.id === 'project-03');
  assert.ok(p3);
  assert.equal(p3.attachments.length, 2);
  assert.equal(p3.attachments[0].kind, 'pdf');
  assert.equal(upgraded.contact.studentIdPlaceholder, '25031552');
  assert.equal(upgraded.contact.academicYearPlaceholder, 'VNU1001 QH8');
});
