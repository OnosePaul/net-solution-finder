import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandInput, CommandList, CommandItem, CommandGroup } from '@/components/ui/command';
import { productOptionsQuery } from '@/lib/catalogue-queries';
import { useDebouncedValue } from '@/lib/use-debounced-value';

export function ProductPicker({ label, value, name, onSelect }: { label: string; value: string; name: string | undefined; onSelect: (slug: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query);
  const results = useQuery({ ...productOptionsQuery(debounced, 20), enabled: open });
  return <div><p className="text-sm font-medium">{label}</p><Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><Button variant="outline" aria-label={label} aria-haspopup="dialog" aria-expanded={open} className="mt-2 h-auto min-h-12 w-full justify-between whitespace-normal text-left"><span className="min-w-0 break-words">{name ?? 'Select a model'}</span><ChevronsUpDown className="shrink-0" /></Button></PopoverTrigger>
    <PopoverContent aria-label={`${label} selection`} className="w-[var(--radix-popover-trigger-width)] max-w-[calc(100vw-2rem)] p-0">
      <Command shouldFilter={false}><CommandInput aria-label={`Search ${label.toLowerCase()}`} value={query} onValueChange={setQuery} placeholder="Search model or brand…" />
        {results.isFetching || query !== debounced ? <p role="status" className="p-3 text-sm text-muted-foreground">Loading models…</p> : results.isError ? <div role="alert" className="p-3 text-sm">Models could not be loaded.<Button variant="link" onClick={() => void results.refetch()}>Retry</Button></div> : null}
        <CommandList aria-label={`${label} results`}><CommandGroup>
          <CommandItem value="clear-selection" onSelect={() => { onSelect(''); setOpen(false); }}>Clear selection</CommandItem>
          {query === debounced && results.data?.map(p => <CommandItem key={p.slug} value={p.slug} className="min-h-11" onSelect={() => { onSelect(p.slug); setOpen(false); setQuery(''); }}><Check className={value === p.slug ? 'opacity-100' : 'opacity-0'} /><span>{p.name}</span></CommandItem>)}
        </CommandGroup>
      </CommandList></Command>
      {!results.isFetching && !results.isError && !results.data?.length && <p role="status" className="p-3 text-sm text-muted-foreground">No matching models.</p>}
    </PopoverContent>
  </Popover></div>;
}