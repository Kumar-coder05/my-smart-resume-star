import { useState, useRef } from "react";
import { ResumeData, emptyResume } from "@/types/resume";
import { PersonalInfoForm } from "@/components/resume/PersonalInfoForm";
import { ExperienceForm } from "@/components/resume/ExperienceForm";
import { EducationForm } from "@/components/resume/EducationForm";
import { SkillsForm } from "@/components/resume/SkillsForm";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Briefcase, GraduationCap, Sparkles, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

const Index = () => {
  const [resume, setResume] = useState<ResumeData>(emptyResume);
  const previewRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "in", "letter");
      const pdfWidth = 8.5;
      const pdfHeight = 11;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      const name = resume.personal.fullName || "resume";
      pdf.save(`${name.replace(/\s+/g, "_")}.pdf`);
    } finally {
      setDownloading(false);
    }
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <FileText className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-xl tracking-tight text-foreground">ResumeForge</h1>
            <p className="text-xs text-muted-foreground">Craft your story, land the role</p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Editor */}
          <div className="space-y-1">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="w-full grid grid-cols-4 mb-6">
                <TabsTrigger value="personal" className="gap-1.5 text-xs">
                  <User className="w-3.5 h-3.5" /> Personal
                </TabsTrigger>
                <TabsTrigger value="experience" className="gap-1.5 text-xs">
                  <Briefcase className="w-3.5 h-3.5" /> Experience
                </TabsTrigger>
                <TabsTrigger value="education" className="gap-1.5 text-xs">
                  <GraduationCap className="w-3.5 h-3.5" /> Education
                </TabsTrigger>
                <TabsTrigger value="skills" className="gap-1.5 text-xs">
                  <Sparkles className="w-3.5 h-3.5" /> Skills
                </TabsTrigger>
              </TabsList>

              <TabsContent value="personal">
                <PersonalInfoForm data={resume.personal} onChange={(personal) => setResume((r) => ({ ...r, personal }))} />
              </TabsContent>
              <TabsContent value="experience">
                <ExperienceForm data={resume.experiences} onChange={(experiences) => setResume((r) => ({ ...r, experiences }))} />
              </TabsContent>
              <TabsContent value="education">
                <EducationForm data={resume.education} onChange={(education) => setResume((r) => ({ ...r, education }))} />
              </TabsContent>
              <TabsContent value="skills">
                <SkillsForm data={resume.skills} onChange={(skills) => setResume((r) => ({ ...r, skills }))} />
              </TabsContent>
            </Tabs>
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Live Preview</p>
              <Button size="sm" variant="outline" onClick={handleDownloadPDF} disabled={downloading} className="gap-1.5">
                <Download className="w-3.5 h-3.5" />
                {downloading ? "Exporting…" : "Download PDF"}
              </Button>
            </div>
            <ResumePreview data={resume} previewRef={previewRef} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
