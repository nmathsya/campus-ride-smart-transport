import React from 'react';
import { Award, Code2, Users } from 'lucide-react';

const team = [
  { name: 'Mathsya N', initials: 'MN', accent: 'from-blue-600 to-indigo-500' },
  { name: 'Mehekha', initials: 'M', accent: 'from-emerald-500 to-teal-500' },
  { name: 'Mayank Kumar', initials: 'MK', accent: 'from-violet-600 to-fuchsia-500' },
];

export const TeamSection: React.FC = () => (
  <section aria-labelledby="team-heading" className="my-8">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 px-1">
      <div>
        <div className="flex items-center gap-2 text-campus-primary mb-1">
          <Users className="w-4 h-4" />
          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">Built together</span>
        </div>
        <h2 id="team-heading" className="text-xl sm:text-2xl font-extrabold text-campus-text tracking-tight">Our Team</h2>
        <p className="text-xs sm:text-sm text-campus-muted mt-1">The people behind the CAMPUS RIDE experience.</p>
      </div>
      <span className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-white border border-campus-border text-[11px] font-semibold text-campus-muted shadow-subtle">
        <Code2 className="w-3.5 h-3.5 text-campus-primary" /> Smart mobility project
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      {team.map((member) => (
        <article key={member.name} className="group bg-campus-card rounded-card-lg border border-campus-border p-4 sm:p-5 shadow-subtle hover:-translate-y-0.5 hover:shadow-card transition-all">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.accent} text-white flex items-center justify-center text-lg font-extrabold shadow-lg ring-4 ring-white mb-4`}>
            {member.initials}
          </div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-campus-text text-sm sm:text-base">{member.name}</h3>
              <p className="text-xs text-campus-muted mt-1">Project team member</p>
            </div>
            <Award className="w-4 h-4 text-campus-primary/60 group-hover:text-campus-primary transition-colors" />
          </div>
        </article>
      ))}
    </div>
  </section>
);
