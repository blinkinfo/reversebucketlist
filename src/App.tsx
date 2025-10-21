import { useState, useMemo } from 'react';
import { useExperiences } from './hooks/useExperiences';
import type { SortOption } from './types';
import Header from './components/Header';
import ExperienceCard from './components/ExperienceCard';
import AddExperienceForm from './components/AddExperienceForm';
import EmptyState from './components/EmptyState';
import './App.css';

function App() {
  const {
    experiences,
    isLoading,
    addExperience,
    updateExperience,
    deleteExperience,
    sortExperiences,
    getAllTags,
  } = useExperiences();

  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('date-desc');
  const [filterTag, setFilterTag] = useState<string>('all');

  const allTags = useMemo(() => getAllTags(), [getAllTags]);

  const filteredAndSortedExperiences = useMemo(() => {
    let filtered = experiences;

    // Filter by tag
    if (filterTag !== 'all') {
      filtered = experiences.filter((exp) => exp.tags?.includes(filterTag));
    }

    // Sort
    return sortExperiences(filtered, sortBy);
  }, [experiences, filterTag, sortBy, sortExperiences]);

  const handleAddExperience = (data: any) => {
    addExperience(data);
    setShowForm(false);
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your memories...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <Header experienceCount={experiences.length} />

      <main className="main-content">
        <div className="container">
          {experiences.length > 0 && (
            <>
              <div className="controls">
                <div className="filter-group">
                  <label htmlFor="tag-filter" className="filter-label">
                    Filter:
                  </label>
                  <select
                    id="tag-filter"
                    value={filterTag}
                    onChange={(e) => setFilterTag(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Memories</option>
                    {allTags.map((tag) => (
                      <option key={tag} value={tag}>
                        {tag}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-group">
                  <label htmlFor="sort-select" className="filter-label">
                    Sort:
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="filter-select"
                  >
                    <option value="date-desc">Newest First</option>
                    <option value="date-asc">Oldest First</option>
                    <option value="created-desc">Recently Added</option>
                    <option value="created-asc">First Added</option>
                  </select>
                </div>
              </div>

              <div className="experiences-grid">
                {filteredAndSortedExperiences.map((experience) => (
                  <ExperienceCard
                    key={experience.id}
                    experience={experience}
                    onDelete={deleteExperience}
                    onEdit={updateExperience}
                  />
                ))}
              </div>

              {filteredAndSortedExperiences.length === 0 && filterTag !== 'all' && (
                <div className="no-results">
                  <p>No memories found with tag "{filterTag}"</p>
                  <button
                    onClick={() => setFilterTag('all')}
                    className="reset-filter-btn"
                  >
                    Show All Memories
                  </button>
                </div>
              )}
            </>
          )}

          {experiences.length === 0 && (
            <EmptyState onAddClick={() => setShowForm(true)} />
          )}
        </div>
      </main>

      {experiences.length > 0 && (
        <button
          className="fab"
          onClick={() => setShowForm(true)}
          aria-label="Add new memory"
          title="Add new memory"
        >
          +
        </button>
      )}

      {showForm && (
        <AddExperienceForm
          onAdd={handleAddExperience}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}

export default App;
