import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Mountain, Star, Users, Lightbulb, Heart } from 'lucide-react';

interface EmptyStateProps {
  onAddClick: () => void;
}

const EmptyState = ({ onAddClick }: EmptyStateProps) => {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4 py-12">
      <Card className="max-w-2xl w-full">
        <CardContent className="pt-12 pb-10 px-6 sm:px-12">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-primary/10 p-6 animate-pulse">
                <Sparkles className="h-12 w-12 text-primary" />
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Your Journey Awaits
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg max-w-md mx-auto leading-relaxed">
                Start building your reverse bucket list by adding the amazing experiences you've already lived.
                Celebrate your accomplishments, big and small.
              </p>
            </div>

            <Button
              onClick={onAddClick}
              size="lg"
              className="mt-4 px-8 text-base font-semibold"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Add Your First Memory
            </Button>

            <div className="mt-10 pt-8 border-t">
              <p className="text-sm font-semibold text-muted-foreground mb-4">
                What to include:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {[
                  { icon: Mountain, text: 'Adventures and travels' },
                  { icon: Star, text: 'Personal achievements' },
                  { icon: Users, text: 'Special moments with loved ones' },
                  { icon: Lightbulb, text: 'Learning experiences' },
                  { icon: Heart, text: 'Anything that made you feel alive' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <item.icon className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmptyState;
