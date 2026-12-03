import React, { useState, useRef } from 'react';

import { projects } from '../data/projects';
import type { Project } from '../data/projects';

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [previewImageIndex, setPreviewImageIndex] = useState<number | null>(null);

  // Determine number of pages (2 for most, 3 for ExerGuide AR)
  const isAR = selectedProject?.title === 'DatastructAR';
  const totalPages = isAR ? 3 : 2;

  // Define category order: Email Design should appear after Web App
  const categoryOrder = ['Website', 'Mobile App', 'Web App', 'Email Design', 'Graphic Design'];
  const uniqueCategories = Array.from(new Set(projects.map(p => p.category)));
  const orderedCategories = categoryOrder.filter(cat => uniqueCategories.includes(cat));
  const remainingCategories = uniqueCategories.filter(cat => !categoryOrder.includes(cat));
  const categories = ['All', ...orderedCategories, ...remainingCategories];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setCurrentPage(0);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  const handleImageClick = (index: number) => {
    setPreviewImageIndex(index);
  };

  const closeImagePreview = () => {
    setPreviewImageIndex(null);
  };

  const handleNextImage = () => {
    if (selectedProject && previewImageIndex !== null) {
      setPreviewImageIndex((previewImageIndex + 1) % selectedProject.gallery.length);
    }
  };

  const handlePrevImage = () => {
    if (selectedProject && previewImageIndex !== null) {
      setPreviewImageIndex((previewImageIndex - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
    }
  };

  return (
    <div className="projects-and-featured-wrapper">
      <div className="projects-bg-art">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
        <div className="blob blob-4"></div>
        <div className="blob blob-5"></div>
        <div className="blob blob-6"></div>
      </div>

      <section
        ref={sectionRef}
        id="projects"
        className="projects-section"
      >
        <div className="projects-container">
          <div className="projects-header">
          <h2 className="projects-title ont-bold text-2xl sm:text-3xl md:text-4xl tracking-wide cursor-target">
          <strong>
          <span className="title-highlight">P</span>ROJECT{" "}
          <span className="title-highlight">G</span>ALLERY
        </strong>
        </h2>
            <p className="projects-subtitle">
              A collection of creative digital experiences that showcase the intersection of art and technology
            </p>
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-button cursor-target ${selectedCategory === category ? 'active' : ''}`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredProjects.map((project, idx) => (
              <div
                key={idx}
                className="project-card"
                style={{ transitionDelay: `${idx * 100}ms` }}
                onClick={() => handleProjectClick(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />

                <div className="card-overlay"></div>

                <div className="card-content">
                  <div className="card-title-container">
                    <h3 className="project-title-text">{project.title}</h3>
                    <p className="project-category-text">
                      {project.category}
                      {project.subcategory && (
                        <>
                          <span className="project-category-sep"> · </span>
                          <span className="project-subcategory-text">{project.subcategory}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="card-hover-content">
                    <p className="project-description-text">{project.description}</p>
                    <div className="tech-tags">
                      {project.technologies.map(tech => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      className="project-link cursor-target"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>View Project</span>
                      <svg className="link-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {selectedProject && (
          <div
            className="modal-backdrop"
            onClick={closeModal}
          >
            <div
              className="modal-content"
              onClick={e => e.stopPropagation()}
              style={{ fontFamily: "'Figtree', sans-serif" }}
            >
              <button onClick={closeModal} className="modal-close-button">
                <svg className="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <div className="modal-page-container">
                <div className={`modal-page ${currentPage === 0 ? 'visible' : ''}`}> {/* Frontpage */}
                  <span className="modal-project-category">
                    {selectedProject.category}
                    {selectedProject.subcategory && (
                      <>
                        <span className="project-category-sep"> · </span>
                        <span className="project-subcategory-text">{selectedProject.subcategory}</span>
                      </>
                    )}
                  </span>
                  <h2 className="modal-project-title">{selectedProject.title}</h2>
                  {(selectedProject.link?.trim() && selectedProject.link !== '#' && !/^javascript:/i.test(selectedProject.link)) || selectedProject.title === 'ExerGuide AR' ? (
                  <div style={{ margin: '0 0 0.5rem 0', display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                    {selectedProject.link?.trim() && selectedProject.link !== '#' && !/^javascript:/i.test(selectedProject.link) && (
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="modal-website-link modal-link-small cursor-target">
                      <span>
                        {selectedProject.title === 'Uppa' 
                          ? 'Visit Design' 
                          : selectedProject.title === 'ExerGuide AR' 
                          ? 'GitHub Link' 
                          : selectedProject.category === 'Email Design'
                          ? 'View Figma link'
                          : 'Visit Website'}
                      </span>
                      <svg style={{marginLeft: '0.3em', width: '1.1em', height: '1.1em', verticalAlign: 'middle', opacity: 0.8}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
                        <path d="M10 14L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M15 4h5v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </a>
                    )}
                    {selectedProject.title === 'ExerGuide AR' && (
                      <a href="https://drive.google.com/drive/u/0/folders/1xQN5uzOku0qNGzQwqFNX_hSV_-TypQfD" target="_blank" rel="noopener noreferrer" className="modal-website-link modal-link-small cursor-target">
                        <span>APK Link</span>
                        <svg style={{marginLeft: '0.3em', width: '1.1em', height: '1.1em', verticalAlign: 'middle', opacity: 0.8}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
                          <path d="M10 14L20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M15 4h5v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </a>
                    )}
                  </div>
                  ) : null}
                  <div className="modal-divider"></div>
                  <p className="modal-project-description">{selectedProject.description}</p>
                  <div className="modal-role-section">
                    <span className="modal-role-title">Role</span>
                    <div className="modal-tag-list">
                      {selectedProject.role.split(',').map(role => (
                        <span key={role.trim()} className="modal-tag">{role.trim()}</span>
                      ))}
                    </div>
                  </div>
                  <h4 className="modal-tech-title">Technologies Used</h4>
                  <div className="modal-tag-list">
                    {selectedProject.technologies.map(tech => (
                      <span key={tech} className="modal-tag">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className={`modal-page ${currentPage === 1 ? 'visible' : ''}`}> {/* Gallery */}
                  <h2 className="modal-gallery-title">Image Gallery</h2>
                  {selectedProject.gallery.length > 1 ? (
                    <div className="modal-image-grid">
                      {selectedProject.gallery.map((img, index) => (
                        <div key={index} className="modal-image-container" onClick={() => handleImageClick(index)}>
                          <img src={img} alt={`${selectedProject.title} gallery ${index + 1}`} className="modal-gallery-image" />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="modal-single-image-container" onClick={() => handleImageClick(0)}>
                      <img src={selectedProject.gallery[0]} alt={`${selectedProject.title} gallery 1`} className="modal-single-image" />
                    </div>
                  )}
                </div>

                {/* AR Video Page */}
                {isAR && (
                  <div className={`modal-page ${currentPage === 2 ? 'visible' : ''}`}> {/* Video */}
                    <h2 className="modal-gallery-title">Demo Video</h2>
                    <div className="featured-video-wrapper" style={{marginTop: '2rem'}}>
                      <iframe
                        className="featured-video"
                        src="https://www.youtube.com/embed/GwXIXIdi_8E"
                        title="DatastructAR Demo Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-footer" style={{justifyContent: 'center', gap: '1.5rem'}}>
                  <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 0}
                    className="modal-nav-btn-modern"
                    aria-label="Previous"
                  >
                    <svg width="1.5em" height="1.5em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                  </button>
                  <div className="modal-page-pill">Page {currentPage + 1} of {totalPages}</div>
                  <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages - 1}
                    className="modal-nav-btn-modern"
                    aria-label="Next"
                  >
                    <svg width="1.5em" height="1.5em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6"/></svg>
                  </button>
              </div>
            </div>
          </div>
        )}

        {previewImageIndex !== null && selectedProject && (
          <div className="image-preview-backdrop" onClick={closeImagePreview}>
            <button className="image-preview-close" onClick={closeImagePreview} aria-label="Close">
              <svg className="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <button className="image-preview-nav prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}>
              <svg width="2em" height="2em" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>

            <div className="image-preview-content" onClick={(e) => e.stopPropagation()}>
              <img
                src={selectedProject.gallery[previewImageIndex]}
                alt={`${selectedProject.title} preview ${previewImageIndex + 1}`}
                className="image-preview-large"
              />
            </div>

            <button className="image-preview-nav next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); handleNextImage(); }}>
              <svg width="2em" height="2em" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        )}
      </section>

      {/* Featured Section */}
      <h3 className="featured-title-v2 text-center" style={{ fontWeight: 500 }}>
        <span className="cursor-target">FEATURED SHOWCASE</span>
      </h3>

      <section className="featured-section">
        <div className="featured-container artistic" style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2rem', justifyContent: 'center'}}>
            <div className="featured-video-card-v2">
              <iframe
                src="https://www.youtube.com/embed/GwXIXIdi_8E"
                title="Featured Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          <div className="featured-column-right" style={{flex: '2 1 320px', minWidth: '280px', maxWidth: '600px', margin: '0 auto'}}>
            <div className="featured-details-v2">
              <h3 className="featured-details-title-v2" style={{ fontWeight: 450 }}>DatastructAR: Data Structures Education through an Augmented Reality Application
              </h3>
              <p className="featured-details-text-v2">
              An AR-powered learning tool for CS students. Data structures come to life through interactive 3D visualizations.
              </p>
              <ul className="featured-details-list-v2">
                <li>- Real-time AR manipulation of data structures</li>
                <li>- Interactive 3D models for active learning</li>
                <li>- Supports arrays, linked lists, stacks, and queues</li>
                <li>- Grounded in Constructivist Learning Theory and TAM</li>
              </ul>
            </div>
          </div>

          <div className="featured-video-card-v2">
              <iframe
                src="https://www.youtube.com/embed/fqfxjSRFJx0"
                title="Featured Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          <div className="featured-column-right" style={{flex: '2 1 320px', minWidth: '280px', maxWidth: '600px', margin: '0 auto'}}>
            <div className="featured-details-v2">
              <h3 className="featured-details-title-v2" style={{ fontWeight: 450 }}> 1081
              </h3>
              <p className="featured-details-text-v2">
              A top-down educational stealth game set in Cebu, Philippines during  Former President Ferdinand Marcos Sr.'s regime. Players, as student activists, evade military forces, save key figures, and restore democracy, blending stealth gameplay with historical education.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects; 