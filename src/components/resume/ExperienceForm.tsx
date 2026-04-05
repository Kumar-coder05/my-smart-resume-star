import { Experience } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  data: Experience[];
  onChange: (data: Experience[]) => void;
}

export const ExperienceForm = ({ data, onChange }: Props) => {
  const add = () =>
    onChange([
      ...data,
      { id: crypto.randomUUID(), company: "", position: "", startDate: "", endDate: "", current: false, description: "" },
    ]);

  const remove = (id: string) => onChange(data.filter((e) => e.id !== id));

  const update = (id: string, key: keyof Experience, value: any) =>
    onChange(data.map((e) => (e.id === id ? { ...e, [key]: value } : e)));

  return (
    <div className="space-y-4">
      {data.map((exp) => (
        <div key={exp.id} className="p-4 rounded-lg border border-border bg-card space-y-3 relative group">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => remove(exp.id)}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Company</Label>
              <Input value={exp.company} onChange={(e) => update(exp.id, "company", e.target.value)} placeholder="Acme Inc." />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Position</Label>
              <Input value={exp.position} onChange={(e) => update(exp.id, "position", e.target.value)} placeholder="Senior Engineer" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Start Date</Label>
              <Input value={exp.startDate} onChange={(e) => update(exp.id, "startDate", e.target.value)} placeholder="Jan 2022" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">End Date</Label>
              <Input
                value={exp.current ? "" : exp.endDate}
                onChange={(e) => update(exp.id, "endDate", e.target.value)}
                placeholder="Present"
                disabled={exp.current}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              checked={exp.current}
              onCheckedChange={(checked) => update(exp.id, "current", !!checked)}
              id={`current-${exp.id}`}
            />
            <Label htmlFor={`current-${exp.id}`} className="text-xs text-muted-foreground cursor-pointer">
              Currently working here
            </Label>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Description</Label>
            <Textarea
              value={exp.description}
              onChange={(e) => update(exp.id, "description", e.target.value)}
              placeholder="Describe your responsibilities and achievements..."
              className="min-h-[60px] resize-none"
            />
          </div>
        </div>
      ))}
      <Button variant="outline" className="w-full" onClick={add}>
        <Plus className="w-4 h-4 mr-2" /> Add Experience
      </Button>
    </div>
  );
};
