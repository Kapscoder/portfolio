interface TechTagProps {
  name: string;
}

export function TechTag({ name }: TechTagProps) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-mono font-medium hover:bg-accent/20 hover:border-accent/40 transition-colors">
      {name}
    </span>
  );
}
