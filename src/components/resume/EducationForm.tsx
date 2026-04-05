import { Education } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  data: Education[];
  onChange: (data: Education[]) => void;
}

export const EducationForm = ({ data, onChange }: Props) => {
  const add = () =>
    onChange([...data, { id: crypto.randomUUID(), institution: "", degree: "", field: "", startDate: "", endDate: "" }]);

  const remove = (id: string) => onChange(data.filter((e) => e.id !== id));

  const update = (id: string, key: keyof Education, value: string) =>
    onChange(data.map((e) => (e.id === id ? { ...e, [key]: value } : e)));

  return (
    <div className="space-y-4">
      {data.map((edu) => (
        <div key={edu.id} className="p-4 rounded-lg border border-border bg-card space-y-3 relative group">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => remove(edu.id)}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Institution</Label>
              <Input value={edu.institution} onChange={(e) => update(edu.id, "institution", e.target.value)} placeholder="MIT" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Degree</Label>
              <Input value={edu.degree} onChange={(e) => update(edu.id, "degree", e.target.value)} placeholder="Bachelor of Science" />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Field of Study</Label>
            <Input value={edu.field} onChange={(e) => update(edu.id, "field", e.target.value)} placeholder="Computer Science" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Start Date</Label>
              <Input value={edu.startDate} onChange={(e) => update(edu.id, "startDate", e.target.value)} placeholder="Sep 2018" />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">End Date</Label>
              <Input value={edu.endDate} onChange={(e) => update(edu.id, "endDate", e.target.value)} placeholder="Jun 2022" />
            </div>
          </div>
        </div>
      ))}
      <Button variant="outline" className="w-full" onClick={add}>
        <Plus className="w-4 h-4 mr-2" /> Add Education
      </Button>
    </div>
  );
};
