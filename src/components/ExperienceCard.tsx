import { useState } from 'react';
import type { Experience } from '../types';
import { formatDate } from '../utils/storage';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, Calendar, Heart } from 'lucide-react';

interface ExperienceCardProps {
  experience: Experience;
  onDelete: (id: string) => void;
  onEdit: (id: string, data: Partial<Experience>) => void;
}

const ExperienceCard = ({ experience, onDelete }: ExperienceCardProps) => {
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
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg animate-in">
      {experience.photo && (
        <div
          className={`relative cursor-pointer overflow-hidden transition-all duration-300 ${
            isExpanded ? 'h-64 sm:h-80' : 'h-48'
          }`}
          onClick={toggleExpand}
        >
          <img
            src={experience.photo}
            alt={experience.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <span className="text-white text-sm font-medium">
              {isExpanded ? 'Click to collapse' : 'Click to expand'}
            </span>
          </div>
        </div>
      )}

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 space-y-1">
            <h3 className="text-lg sm:text-xl font-semibold leading-tight line-clamp-2">
              {experience.title}
            </h3>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
              <Calendar className="h-3.5 w-3.5" />
              <time dateTime={experience.date}>{formatDate(experience.date)}</time>
            </div>
          </div>
          <Button
            variant={showDeleteConfirm ? 'destructive' : 'ghost'}
            size="icon"
            className="shrink-0 h-8 w-8"
            onClick={handleDelete}
            aria-label={showDeleteConfirm ? 'Confirm delete' : 'Delete experience'}
          >
            {showDeleteConfirm ? '✓' : <Trash2 className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {experience.description}
        </p>

        <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-md border border-primary/10">
          <Heart className="h-4 w-4 text-primary shrink-0" />
          <span className="text-sm font-medium text-primary">{experience.feeling}</span>
        </div>

        {experience.tags && experience.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {experience.tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ExperienceCard;
