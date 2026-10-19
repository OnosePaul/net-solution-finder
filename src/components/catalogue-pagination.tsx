import { Link } from '@tanstack/react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CataloguePagination({ current, pages }: { current: number; pages: number }) {
  if (pages < 2) return null;
  return <nav aria-label="Catalogue pages" className="mt-8 flex flex-wrap items-center justify-center gap-2">
    {current > 1 && <Button variant="outline" asChild><Link to="." search={{ page: current - 1 }}><ChevronLeft /> Previous</Link></Button>}
    <span className="px-3 text-sm text-muted-foreground">Page {current} of {pages}</span>
    {current < pages && <Button variant="outline" asChild><Link to="." search={{ page: current + 1 }}>Next <ChevronRight /></Link></Button>}
  </nav>;
}