import type { ParsedResume } from "../../services/resume.service";
import { FileText, Mail, Phone, GraduationCap, Briefcase, Code, Award, Cpu } from "lucide-react";

interface Props {
  data: ParsedResume;
}

export default function ResumeParsedData({ data }: Props) {
  const { name, email, phone, skills, education, experience, projects, certifications } = data;

  return (
    <div className="space-y-4 mt-4">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
        <FileText className="w-5 h-5 text-indigo-400" />
        Parsed Resume Data
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {name ? (
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1">Name</p>
            <p className="text-sm font-medium text-white">{name}</p>
          </div>
        ) : null}
        {email ? (
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <Mail className="w-3 h-3" /> Email
            </p>
            <p className="text-sm text-white">{email}</p>
          </div>
        ) : null}
        {phone ? (
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
              <Phone className="w-3 h-3" /> Phone
            </p>
            <p className="text-sm text-white">{phone}</p>
          </div>
        ) : null}
      </div>
      {skills.length > 0 ? (
        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
            <Cpu className="w-3 h-3" /> Skills
          </p>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-full bg-indigo-600/20 text-indigo-300 text-xs">
                {s}
              </span>
            ))}
</div>
        </div>
      ) : null}
      {education.length > 0 ? (
        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
            <GraduationCap className="w-3 h-3" /> Education
          </p>
          <div className="space-y-2">
            {education.map((e, i) => (
              <div key={i} className="text-sm">
                <p className="text-white font-medium">{e.degree}</p>
                {e.institution ? <p className="text-slate-400 text-xs">{e.institution}</p> : null}
                {e.year ? <p className="text-slate-500 text-xs">{e.year}</p> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {experience.length > 0 ? (
        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
            <Briefcase className="w-3 h-3" /> Experience
          </p>
          <div className="space-y-2">
            {experience.map((e, i) => (
              <div key={i} className="text-sm">
                <p className="text-white font-medium">{e.title}</p>
                {e.company ? <p className="text-slate-400 text-xs">{e.company}</p> : null}
                {e.duration ? <p className="text-slate-500 text-xs">{e.duration}</p> : null}
                {e.description ? <p className="text-slate-400 text-xs mt-1">{e.description}</p> : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {projects.length > 0 ? (
        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
            <Code className="w-3 h-3" /> Projects
          </p>
          <div className="space-y-2">
            {projects.map((p, i) => (
              <div key={i} className="text-sm">
                <p className="text-white font-medium">{p.name}</p>
                {p.description ? <p className="text-slate-400 text-xs">{p.description}</p> : null}
                {p.technologies && p.technologies.length > 0 ? (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {p.technologies.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {certifications.length > 0 ? (
        <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
            <Award className="w-3 h-3" /> Certifications
          </p>
          <div className="space-y-1">
            {certifications.map((c, i) => (
              <p key={i} className="text-sm text-white">{c}</p>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
