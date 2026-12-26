import { useState } from "react";
import { Award, Calendar, ExternalLink, FileText, MapPin, User } from "lucide-react";
import DetailModal from "./DetailModal";
import MediaGallery from "./MediaGallery";
import AchievementIllustration from "./illustrations/AchievementIllustration";

/**
 * Click-to-reveal modal displaying full achievement details, event photos,
 * certificates, and supporting documents. Shows temporary animated 2D
 * illustrations until real media files are added in src/data/achievements.js.
 */
export default function AchievementModal({ item, onClose }) {
  const [tabState, setTabState] = useState({ id: null, tab: "photos" });
  const activeTab = item && tabState.id === item.id ? tabState.tab : "photos";
  const setActiveTab = (tab) => setTabState({ id: item?.id ?? null, tab });

  if (!item) {
    return <DetailModal isOpen={false} onClose={onClose} titleId="achieve-modal-title" />;
  }

  const photoCount = item.photos?.length || 0;
  const certCount = item.certificates?.length || 0;
  const docCount = item.documents?.length || 0;
  const illusVariant = item.illustration || item.id;

  return (
    <DetailModal isOpen={Boolean(item)} onClose={onClose} titleId="achieve-modal-title" maxWidth={780}>
      <p className="dh-eyebrow" style={{ marginBottom: "0.6rem" }}>
        {item.category}
      </p>

      <div className="dh-modal__header">
        <span className="dh-modal__emoji" aria-hidden="true">
          {item.emoji}
        </span>
        <div>
          <h3 id="achieve-modal-title" className="dh-modal__title">
            {item.title}
          </h3>
          <p className="dh-modal__org">{item.event || item.org}</p>
        </div>
      </div>

      <div className="dh-modal__meta">
        <span>
          <MapPin size={14} /> {item.where}
        </span>
        {item.dateYear && (
          <span>
            <Calendar size={14} /> {item.dateYear}
          </span>
        )}
        {item.roleOrContribution && (
          <span>
            <User size={14} /> {item.roleOrContribution}
          </span>
        )}
      </div>

      <p className="dh-modal__desc">{item.desc}</p>

      <div className="dh-modal__tabs" role="tablist" aria-label="Achievement evidence sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "photos"}
          className={`dh-modal__tab ${activeTab === "photos" ? "is-active" : ""}`}
          onClick={() => setActiveTab("photos")}
        >
          Photographs{photoCount > 0 ? ` (${photoCount})` : ""}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "certificates"}
          className={`dh-modal__tab ${activeTab === "certificates" ? "is-active" : ""}`}
          onClick={() => setActiveTab("certificates")}
        >
          <Award size={14} /> Certificates{certCount > 0 ? ` (${certCount})` : ""}
        </button>
        {(docCount > 0 || activeTab === "documents") && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "documents"}
            className={`dh-modal__tab ${activeTab === "documents" ? "is-active" : ""}`}
            onClick={() => setActiveTab("documents")}
          >
            <FileText size={14} /> Documents{docCount > 0 ? ` (${docCount})` : ""}
          </button>
        )}
      </div>

      {activeTab === "photos" && (
        <MediaGallery
          items={item.photos}
          fallback={<AchievementIllustration variant={illusVariant} kind="event" itemId={item.id} />}
        />
      )}

      {activeTab === "certificates" && (
        <MediaGallery
          items={item.certificates}
          fallback={<AchievementIllustration variant={illusVariant} kind="certificate" itemId={item.id} />}
        />
      )}

      {activeTab === "documents" && (
        <div className="dh-modal__doc-list">
          {docCount > 0 ? (
            item.documents.map((doc) => (
              <a
                key={doc.href}
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                className="dh-modal__doc-link"
              >
                <FileText size={16} />
                <span>{doc.label}</span>
                <ExternalLink size={14} style={{ marginLeft: "auto" }} />
              </a>
            ))
          ) : (
            <p className="dh-media-empty__hint">No supporting documents added yet.</p>
          )}
        </div>
      )}
    </DetailModal>
  );
}
