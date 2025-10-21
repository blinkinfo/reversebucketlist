import { useState } from 'react';
import type { Experience } from '../types';
import { formatDate } from '../utils/storage';
import './ExperienceCard.css';

interface ExperienceCardProps {
  experience: Experience;
  onDelete: (id: string) => void;
  onEdit: (id: string, data: Partial<Experience>) => void;
}

const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    if (showDeleteConfirm) {
      onDelete(experience.id);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => setShowDeleteConfirm(false), 3000);
    }
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <article className="experience-card" data-expanded={isExpanded}>
      {experience.photo && (
        <div className="card-image-container" onClick={toggleExpand}>
          <img
            src={experience.photo}
            alt={experience.title}
            className="card-image"
            loading="lazy"
          />
          <div className="image-overlay">
            <span className="expand-hint">{isExpanded ? 'Click to collapse' : 'Click to expand'}</span>
          </div>
        </div>
      )}

      <div className="card-content">
        <div className="card-header">
          <div className="card-header-text">
            <h3 className="card-title">{experience.title}</h3>
            <time className="card-date" dateTime={experience.date}>
              {formatDate(experience.date)}
            </time>
          </div>
          <button
            className={`delete-btn ${showDeleteConfirm ? 'confirm' : ''}`}
            onClick={handleDelete}
            aria-label={showDeleteConfirm ? 'Confirm delete' : 'Delete experience'}
            title={showDeleteConfirm ? 'Click again to confirm' : 'Delete'}
          >
            {showDeleteConfirm ? '✓ Confirm?' : '×'}
          </button>
        </div>

        <p className="card-description">{experience.description}</p>

        <div className="card-feeling">
          <span className="feeling-icon">💭</span>
          <span className="feeling-text">{experience.feeling}</span>
        </div>

        {experience.tags && experience.tags.length > 0 && (
          <div className="card-tags">
            {experience.tags.map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ExperienceCard;
