import { useState, useRef } from 'react';
import type { ExperienceFormData } from '../types';
import { imageToBase64, compressImage } from '../utils/storage';
import './AddExperienceForm.css';

interface AddExperienceFormProps {
  onAdd: (data: ExperienceFormData) => void;
  onCancel: () => void;
}

const AddExperienceForm: React.FC<AddExperienceFormProps> = ({ onAdd, onCancel }) => {
  const [formData, setFormData] = useState<ExperienceFormData>({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    feeling: '',
    photo: undefined,
    tags: [],
  });

  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const base64 = await imageToBase64(file);
        const compressed = await compressImage(base64);
        setFormData((prev) => ({ ...prev, photo: compressed }));
        setPhotoPreview(compressed);
      } catch (error) {
        console.error('Error processing image:', error);
      }
    }
  };

  const handleRemovePhoto = () => {
    setFormData((prev) => ({ ...prev, photo: undefined }));
    setPhotoPreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim();
      if (!formData.tags?.includes(newTag)) {
        setFormData((prev) => ({
          ...prev,
          tags: [...(prev.tags || []), newTag],
        }));
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags?.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.feeling.trim()) {
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 300)); // Smooth transition
    onAdd(formData);
    setIsSubmitting(false);
  };

  return (
    <div className="form-overlay" onClick={onCancel}>
      <div className="form-container" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h2 className="form-title">Add a Cherished Memory</h2>
          <button
            type="button"
            className="close-btn"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="experience-form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              What did you experience? *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., First time skydiving"
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="date" className="form-label">
              When did it happen? *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Tell us about it
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Describe what made this experience special..."
              rows={4}
            />
          </div>

          <div className="form-group">
            <label htmlFor="feeling" className="form-label">
              How did it make you feel? *
            </label>
            <input
              type="text"
              id="feeling"
              name="feeling"
              value={formData.feeling}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., Exhilarated and free"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Photo (optional)</label>
            {photoPreview ? (
              <div className="photo-preview">
                <img src={photoPreview} alt="Preview" className="preview-image" />
                <button
                  type="button"
                  className="remove-photo-btn"
                  onClick={handleRemovePhoto}
                >
                  Remove Photo
                </button>
              </div>
            ) : (
              <div className="photo-upload">
                <input
                  ref={fileInputRef}
                  type="file"
                  id="photo"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="file-input"
                />
                <label htmlFor="photo" className="file-label">
                  <span className="upload-icon">📸</span>
                  <span>Choose a photo</span>
                </label>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="tags" className="form-label">
              Tags (optional)
            </label>
            <input
              type="text"
              id="tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              className="form-input"
              placeholder="Press Enter to add tags (e.g., travel, adventure)"
            />
            {formData.tags && formData.tags.length > 0 && (
              <div className="tag-list">
                {formData.tags.map((tag) => (
                  <span key={tag} className="tag-item">
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="tag-remove"
                      aria-label={`Remove ${tag} tag`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting || !formData.title.trim() || !formData.feeling.trim()}
            >
              {isSubmitting ? 'Saving...' : 'Save Memory'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExperienceForm;
