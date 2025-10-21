import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  experienceCount: number;
}

const Header = ({ experienceCount }: HeaderProps) => {
  return (
    <header className="w-full bg-gradient-to-r from-primary via-primary/90 to-primary/80 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground tracking-tight">
              Reverse Bucket List
            </h1>
            <p className="text-sm sm:text-base text-primary-foreground/80 max-w-2xl">
              Celebrate the amazing things you've already experienced
            </p>
          </div>
          {experienceCount > 0 && (
            <Badge
              variant="secondary"
              className="h-fit px-4 py-2 text-base sm:text-lg font-semibold self-start sm:self-center"
            >
              {experienceCount} {experienceCount === 1 ? 'memory' : 'memories'}
            </Badge>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
