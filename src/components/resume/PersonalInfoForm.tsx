import { PersonalInfo } from "@/types/resume";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin, Briefcase, Globe, Linkedin } from "lucide-react";

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

const Field = ({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">
      <Icon className="w-3.5 h-3.5" />
      {label}
    </Label>
    {children}
  </div>
);

export const PersonalInfoForm = ({ data, onChange }: Props) => {
  const update = (key: keyof PersonalInfo, value: string) =>
    onChange({ ...data, [key]: value });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field icon={User} label="Full Name">
          <Input value={data.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="Jane Doe" />
        </Field>
        <Field icon={Briefcase} label="Job Title">
          <Input value={data.title} onChange={(e) => update("title", e.target.value)} placeholder="Senior Designer" />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field icon={Mail} label="Email">
          <Input type="email" value={data.email} onChange={(e) => update("email", e.target.value)} placeholder="jane@email.com" />
        </Field>
        <Field icon={Phone} label="Phone">
          <Input value={data.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+1 (555) 123-4567" />
        </Field>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field icon={MapPin} label="Location">
          <Input value={data.location} onChange={(e) => update("location", e.target.value)} placeholder="San Francisco, CA" />
        </Field>
        <Field icon={Globe} label="Website">
          <Input value={data.website} onChange={(e) => update("website", e.target.value)} placeholder="janedoe.com" />
        </Field>
      </div>
      <Field icon={Linkedin} label="LinkedIn">
        <Input value={data.linkedin} onChange={(e) => update("linkedin", e.target.value)} placeholder="linkedin.com/in/janedoe" />
      </Field>
      <Field icon={User} label="Professional Summary">
        <Textarea
          value={data.summary}
          onChange={(e) => update("summary", e.target.value)}
          placeholder="A brief summary of your professional background and goals..."
          className="min-h-[80px] resize-none"
        />
      </Field>
    </div>
  );
};
