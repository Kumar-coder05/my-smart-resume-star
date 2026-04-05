import { ResumeData } from "@/types/resume";
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";

interface Props {
  data: ResumeData;
  previewRef?: React.Ref<HTMLDivElement>;
}

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-3">
    <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-resume-accent">{children}</h3>
    <div className="section-divider mt-1" />
  </div>
);

const ContactItem = ({ icon: Icon, value }: { icon: any; value: string }) => {
  if (!value) return null;
  return (
    <span className="flex items-center gap-1 text-[9px] text-resume-muted">
      <Icon className="w-2.5 h-2.5 shrink-0" />
      {value}
    </span>
  );
};

export const ResumePreview = ({ data, previewRef }: Props) => {
  const { personal, experiences, education, skills } = data;
  const hasContent = personal.fullName || experiences.length > 0 || education.length > 0 || skills.length > 0;

  if (!hasContent) {
    return (
      <div className="resume-paper w-full aspect-[8.5/11] rounded-lg flex items-center justify-center p-8">
        <div className="text-center space-y-2">
          <p className="text-muted-foreground font-medium">Your resume preview</p>
          <p className="text-sm text-muted-foreground/60">Start filling in your details to see it come to life</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={previewRef} className="resume-paper w-full aspect-[8.5/11] rounded-lg overflow-hidden">
      <div className="p-8 h-full overflow-auto text-resume-body" style={{ fontSize: "10px", lineHeight: "1.5" }}>
        {/* Header */}
        <div className="text-center mb-5">
          {personal.fullName && (
            <h1 className="font-display text-2xl font-normal text-resume-heading tracking-wide">
              {personal.fullName}
            </h1>
          )}
          {personal.title && (
            <p className="text-[11px] text-resume-muted mt-0.5 tracking-wide uppercase">{personal.title}</p>
          )}
          <div className="flex items-center justify-center gap-3 mt-2 flex-wrap">
            <ContactItem icon={Mail} value={personal.email} />
            <ContactItem icon={Phone} value={personal.phone} />
            <ContactItem icon={MapPin} value={personal.location} />
            <ContactItem icon={Globe} value={personal.website} />
            <ContactItem icon={Linkedin} value={personal.linkedin} />
          </div>
        </div>

        {/* Summary */}
        {personal.summary && (
          <div className="mb-4">
            <SectionTitle>Summary</SectionTitle>
            <p className="text-[10px] text-resume-body leading-relaxed">{personal.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div className="mb-4">
            <SectionTitle>Experience</SectionTitle>
            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-[11px] font-semibold text-resume-heading">{exp.position}</h4>
                    <span className="text-[9px] text-resume-muted shrink-0 ml-2">
                      {exp.startDate}{exp.startDate && (exp.endDate || exp.current) ? " — " : ""}
                      {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  {exp.company && (
                    <p className="text-[10px] text-resume-accent font-medium">{exp.company}</p>
                  )}
                  {exp.description && (
                    <p className="text-[10px] text-resume-body mt-1 leading-relaxed whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-4">
            <SectionTitle>Education</SectionTitle>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-[11px] font-semibold text-resume-heading">
                      {edu.degree}{edu.degree && edu.field ? " in " : ""}{edu.field}
                    </h4>
                    <span className="text-[9px] text-resume-muted shrink-0 ml-2">
                      {edu.startDate}{edu.startDate && edu.endDate ? " — " : ""}{edu.endDate}
                    </span>
                  </div>
                  {edu.institution && (
                    <p className="text-[10px] text-resume-accent font-medium">{edu.institution}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <SectionTitle>Skills</SectionTitle>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 text-[9px] rounded-full border border-resume-border text-resume-body"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
