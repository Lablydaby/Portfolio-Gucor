import React, { useState } from 'react';
import type { Project } from '../data/projects';
import { ArrowUpRight, CloseIcon, Lightbox, isRealLink, useOverlay } from './shared';

/** Extra media that v2 showed for specific projects. */
const VIDEOS: Record<string, string> = {
  DatastructAR: 'https://www.youtube.com/embed/GwXIXIdi_8E',
};

function linkLabel(url: string) {
  if (/figma\.com/i.test(url)) return 'View in Figma';
  if (/github\.com/i.test(url)) return 'View on GitHub';
  if (/youtube\.com|youtu\.be/i.test(url)) return 'Watch demo';
  if (/itch\.io/i.test(url)) return 'Play on itch.io';
  return 'Visit website';
}

export default function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [preview, setPreview] = useState<number | null>(null);
  // Escape inside the lightbox is captured there, so this only closes the modal.
  useOverlay(true, onClose);
  const video = VIDEOS[project.title];
  const roles = project.role.split(',').map((r) => r.trim()).filter(Boolean);

  return (
    <div className="v3-modal-backdrop" onClick={onClose}>
      <div className="v3-modal" role="dialog" aria-modal="true" aria-labelledby="v3-modal-title" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="v3-modal-close" aria-label="Close project" onClick={onClose} autoFocus>
          <CloseIcon />
        </button>
        <div className="v3-modal-hero">
          <img src={project.image} alt={`${project.title} cover`} />
        </div>
        <div className="v3-modal-body">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p className="v3-eyebrow">
              {project.category}
              {project.subcategory ? ` · ${project.subcategory}` : ''}
            </p>
            <h2 id="v3-modal-title">{project.title}</h2>
          </div>
          <p className="v3-body">{project.description}</p>
          {isRealLink(project.link) && (
            <div className="v3-actions">
              <a className="v3-btn v3-btn-primary" href={project.link} target="_blank" rel="noopener noreferrer">
                {linkLabel(project.link).toUpperCase()} <ArrowUpRight />
              </a>
            </div>
          )}
          <div className="v3-modal-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="v3-label">Role</span>
              <div className="v3-chips">{roles.map((r) => <span key={r} className="v3-chip">{r}</span>)}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="v3-label">Tools</span>
              <div className="v3-chips">{project.technologies.map((t) => <span key={t} className="v3-chip v3-chip-soft">{t}</span>)}</div>
            </div>
          </div>
          {video && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="v3-label">Demo video</span>
              <div className="v3-video">
                <iframe src={video} title={`${project.title} demo video`} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            </div>
          )}
          {project.gallery.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="v3-label">Gallery · {project.gallery.length} {project.gallery.length === 1 ? 'image' : 'images'}</span>
              <div className="v3-gallery">
                {project.gallery.map((src, i) => (
                  <button type="button" key={i} onClick={() => setPreview(i)} aria-label={`Open ${project.title} image ${i + 1}`}>
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {preview !== null && (
        <Lightbox images={project.gallery} index={preview} onChange={setPreview} onClose={() => setPreview(null)} title={project.title} />
      )}
    </div>
  );
}
