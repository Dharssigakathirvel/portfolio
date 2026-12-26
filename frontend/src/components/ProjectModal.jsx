import { useState } from "react";
import { Cpu, Layers, PlayCircle, Target, Wrench } from "lucide-react";
import DetailModal from "./DetailModal";
import MediaGallery from "./MediaGallery";
import ProjectIllustration from "./illustrations/ProjectIllustration";

/**
 * Click-to-reveal interactive case-study modal for hardware and software projects.
 * Shows temporary animated 2D technical illustrations until real photos/diagrams
 * are added in src/data/projects.js.
 */
export default function ProjectModal({ project, onClose }) {
  const [tabState, setTabState] = useState({ id: null, tab: "overview" });
  const activeTab = project && tabState.id === project.id ? tabState.tab : "overview";
  const setActiveTab = (tab) => setTabState({ id: project?.id ?? null, tab });

  if (!project) {
    return <DetailModal isOpen={false} onClose={onClose} titleId="project-modal-title" />;
  }

  const diagrams = [
    project.technical?.circuitDiagram,
    project.technical?.blockDiagram,
  ].filter(Boolean);

  const implPhotos = [
    ...(project.implementation?.photos || []),
    ...(project.implementation?.assemblyPhotos || []),
  ];

  const demoVideos = project.implementation?.demoVideos || [];

  const hasResultsText =
    project.results?.outcomes ||
    project.results?.testingResults ||
    project.results?.limitations ||
    project.results?.futureImprovements;

  return (
    <DetailModal isOpen={Boolean(project)} onClose={onClose} titleId="project-modal-title" maxWidth={860}>
      <p className="dh-project__type" style={{ marginBottom: "0.45rem" }}>
        {project.type}
      </p>
      <h3 id="project-modal-title" className="dh-modal__title" style={{ marginBottom: "0.65rem" }}>
        {project.title}
      </h3>
      <p className="dh-modal__desc" style={{ marginBottom: "1rem" }}>
        {project.desc}
      </p>

      <div style={{ marginBottom: "1.5rem" }}>
        {project.tech.map((t) => (
          <span key={t} className="dh-pill">
            {t}
          </span>
        ))}
      </div>

      <div className="dh-modal__tabs" role="tablist" aria-label="Project case study sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "overview"}
          className={`dh-modal__tab ${activeTab === "overview" ? "is-active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          <Target size={14} /> Overview
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "technical"}
          className={`dh-modal__tab ${activeTab === "technical" ? "is-active" : ""}`}
          onClick={() => setActiveTab("technical")}
        >
          <Cpu size={14} /> Technical
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "implementation"}
          className={`dh-modal__tab ${activeTab === "implementation" ? "is-active" : ""}`}
          onClick={() => setActiveTab("implementation")}
        >
          <Wrench size={14} /> Implementation
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "results"}
          className={`dh-modal__tab ${activeTab === "results" ? "is-active" : ""}`}
          onClick={() => setActiveTab("results")}
        >
          <Layers size={14} /> Results
        </button>
      </div>

      {activeTab === "overview" && (
        <div className="dh-case-grid">
          <div className="dh-case-block">
            <h4 className="dh-case-block__title">Problem Statement</h4>
            <p className="dh-case-block__text">{project.overview?.problem}</p>
          </div>
          <div className="dh-case-block">
            <h4 className="dh-case-block__title">Proposed Solution</h4>
            <p className="dh-case-block__text">{project.overview?.solution}</p>
          </div>
          {project.overview?.objectives?.length > 0 && (
            <div className="dh-case-block dh-case-block--full">
              <h4 className="dh-case-block__title">Objectives</h4>
              <ul className="dh-case-list">
                {project.overview.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {activeTab === "technical" && (
        <div className="dh-case-stack">
          <div className="dh-case-grid">
            {project.isHardware && project.technical?.microcontrollers?.length > 0 && (
              <div className="dh-case-block">
                <h4 className="dh-case-block__title">Microcontrollers</h4>
                <div>
                  {project.technical.microcontrollers.map((m) => (
                    <span key={m} className="dh-pill">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.isHardware && project.technical?.sensors?.length > 0 && (
              <div className="dh-case-block">
                <h4 className="dh-case-block__title">Sensors</h4>
                <div>
                  {project.technical.sensors.map((s) => (
                    <span key={s} className="dh-pill">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.technical?.components?.length > 0 && (
              <div className="dh-case-block">
                <h4 className="dh-case-block__title">Hardware Components</h4>
                <div>
                  {project.technical.components.map((c) => (
                    <span key={c} className="dh-pill">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.technical?.software?.length > 0 && (
              <div className="dh-case-block">
                <h4 className="dh-case-block__title">Software & Technologies</h4>
                <div>
                  {project.technical.software.map((sw) => (
                    <span key={sw} className="dh-pill">
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {project.technical?.architectureNote && (
            <div className="dh-case-block">
              <h4 className="dh-case-block__title">System Architecture</h4>
              <p className="dh-case-block__text">{project.technical.architectureNote}</p>
            </div>
          )}

          <div>
            <h4 className="dh-case-block__title" style={{ marginBottom: "0.75rem" }}>
              {project.isHardware ? "Circuit & Block Diagrams" : "Architecture Diagrams"}
            </h4>
            <MediaGallery
              items={diagrams}
              fallback={
                <ProjectIllustration
                  variant={project.illustration || project.id}
                  mode="diagram"
                  projectId={project.id}
                />
              }
            />
          </div>
        </div>
      )}

      {activeTab === "implementation" && (
        <div className="dh-case-stack">
          <div>
            <h4 className="dh-case-block__title" style={{ marginBottom: "0.75rem" }}>
              {project.isHardware ? "Prototype & Hardware Assembly Photos" : "Screenshots & Interface Views"}
            </h4>
            <MediaGallery
              items={implPhotos}
              fallback={
                <ProjectIllustration
                  variant={project.illustration || project.id}
                  mode="prototype"
                  projectId={project.id}
                />
              }
            />
          </div>

          {demoVideos.length > 0 && (
            <div>
              <h4 className="dh-case-block__title" style={{ marginBottom: "0.75rem" }}>
                <PlayCircle size={15} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                Working Demonstration
              </h4>
              <div className="dh-case-stack">
                {demoVideos.map((vid, idx) => (
                  <div key={idx} className="dh-case-block">
                    {vid.title && (
                      <p className="dh-gallery__caption" style={{ marginTop: 0, marginBottom: "0.6rem" }}>
                        {vid.title}
                      </p>
                    )}
                    <video controls preload="metadata" className="dh-case-video" src={vid.src}>
                      Your browser does not support embedded video playback.
                    </video>
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.implementation?.testingNotes && (
            <div className="dh-case-block">
              <h4 className="dh-case-block__title">Testing & Experimentation</h4>
              <p className="dh-case-block__text">{project.implementation.testingNotes}</p>
            </div>
          )}

          {project.implementation?.challenges?.length > 0 && (
            <div className="dh-case-block">
              <h4 className="dh-case-block__title">Implementation Challenges</h4>
              <ul className="dh-case-list">
                {project.implementation.challenges.map((ch, idx) => (
                  <li key={idx}>{ch}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {activeTab === "results" && (
        <div className="dh-case-stack">
          {hasResultsText ? (
            <>
              {project.results.outcomes && (
                <div className="dh-case-block">
                  <h4 className="dh-case-block__title">Achieved Outcomes</h4>
                  <p className="dh-case-block__text">{project.results.outcomes}</p>
                </div>
              )}
              {project.results.testingResults && (
                <div className="dh-case-block">
                  <h4 className="dh-case-block__title">Testing Results</h4>
                  <p className="dh-case-block__text">{project.results.testingResults}</p>
                </div>
              )}
              {project.results.limitations && (
                <div className="dh-case-block">
                  <h4 className="dh-case-block__title">Current Limitations</h4>
                  <p className="dh-case-block__text">{project.results.limitations}</p>
                </div>
              )}
              {project.results.futureImprovements && (
                <div className="dh-case-block">
                  <h4 className="dh-case-block__title">Future Improvements</h4>
                  <p className="dh-case-block__text">{project.results.futureImprovements}</p>
                </div>
              )}
            </>
          ) : (
            <div className="dh-media-empty">
              <p className="dh-media-empty__title">Measured test results & observations not added yet</p>
              <p className="dh-media-empty__hint">
                You can add verified outcomes, limitations, and future improvements for {project.title} in{" "}
                <code>src/data/projects.js</code>.
              </p>
            </div>
          )}
        </div>
      )}
    </DetailModal>
  );
}
