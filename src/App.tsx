import { useState, useMemo } from 'react';
import { useExperiences } from './hooks/useExperiences';
import type { SortOption } from './types';
import Header from './components/Header';
import ExperienceCard from './components/ExperienceCard';
import AddExperienceForm from './components/AddExperienceForm';
import EmptyState from './components/EmptyState';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Filter, ArrowUpDown, Loader2 } from 'lucide-react';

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
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <Loader2 className="h-12 w-12 text-primary animate-spin" />
        <p className="text-muted-foreground text-lg">Loading your memories...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header experienceCount={experiences.length} />

      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {experiences.length > 0 && (
            <>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className="flex-1 space-y-2">
                  <label htmlFor="tag-filter" className="text-sm font-medium flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    Filter by tag
                  </label>
                  <Select value={filterTag} onValueChange={setFilterTag}>
                    <SelectTrigger id="tag-filter" className="w-full">
                      <SelectValue placeholder="All Memories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Memories</SelectItem>
                      {allTags.map((tag) => (
                        <SelectItem key={tag} value={tag}>
                          {tag}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 space-y-2">
                  <label htmlFor="sort-select" className="text-sm font-medium flex items-center gap-2">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort by
                  </label>
                  <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                    <SelectTrigger id="sort-select" className="w-full">
                      <SelectValue placeholder="Newest First" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date-desc">Newest First</SelectItem>
                      <SelectItem value="date-asc">Oldest First</SelectItem>
                      <SelectItem value="created-desc">Recently Added</SelectItem>
                      <SelectItem value="created-asc">First Added</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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
                <Card className="max-w-md mx-auto mt-12">
                  <CardContent className="pt-12 pb-10 text-center space-y-4">
                    <p className="text-muted-foreground text-lg">
                      No memories found with tag "{filterTag}"
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setFilterTag('all')}
                    >
                      Show All Memories
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {experiences.length === 0 && (
            <EmptyState onAddClick={() => setShowForm(true)} />
          )}
        </div>
      </main>

      {experiences.length > 0 && (
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow z-40"
          onClick={() => setShowForm(true)}
          aria-label="Add new memory"
        >
          <Plus className="h-6 w-6" />
        </Button>
      )}

      <AddExperienceForm
        open={showForm}
        onAdd={handleAddExperience}
        onCancel={() => setShowForm(false)}
      />
    </div>
  );
}

export default App;
