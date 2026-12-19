import { motion } from 'framer-motion';
import { GraduationCap, Award, Languages, ExternalLink } from 'lucide-react';
import { education, certifications, languages } from '../data/portfolioData';
import Card from '../components/Card';
import SectionHeading from '../components/SectionHeading';

const Education = () => {
  return (
    <section id="education" className="scroll-mt-24 py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="04"
          badge="Learning Journey"
          icon={GraduationCap}
          title="Education &"
          titleAccent="Certifications"
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          <div className="space-y-6">
            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold">Education & Training</h3>
              </div>
              <div className="space-y-5">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    className="border-l-2 border-primary/30 pl-4"
                  >
                    <h4 className="font-semibold leading-snug">{edu.institution}</h4>
                    {edu.field && <p className="text-sm text-primary mt-1">{edu.field}</p>}
                    <p className="text-xs text-muted mt-1">{edu.year}</p>
                  </motion.div>
                ))}
              </div>
            </Card>

            <Card className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
                  <Languages className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold">Languages</h3>
              </div>
              <div className="space-y-5">
                {languages.map((lang, index) => (
                  <motion.div
                    key={lang.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-semibold">{lang.name}</span>
                      <span className="text-xs text-muted">{lang.level}</span>
                    </div>
                    <div
                      className="h-2 bg-surface rounded-full overflow-hidden"
                      role="progressbar"
                      aria-label={`${lang.name} proficiency`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={lang.proficiency}
                    >
                      <motion.div
                        aria-hidden="true"
                        className="h-full bg-gradient-to-r from-primary to-primary/50"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.3, duration: 0.8 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="xl:col-span-2"
          >
            <Card className="p-6 sm:p-8 h-full" glow>
              <div className="flex items-start gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 shrink-0">
                  <Award className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Certificates & Credentials</h3>
                  <p className="text-sm text-muted mt-1">Course completions, professional learning, and event participation.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-4 auto-rows-fr">
                {certifications.map((cert, index) => (
                  <motion.article
                    key={cert.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex h-full min-w-0 flex-col p-4 rounded-xl bg-surface/50 border border-foreground/5 hover:border-primary/20 transition-colors"
                  >
                    {cert.image && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View and verify ${cert.name} certificate`}
                        className="mb-4 block overflow-hidden rounded-lg border border-foreground/10 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <img
                          src={cert.image}
                          alt={`${cert.name} certificate preview`}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[16/10] w-full object-contain"
                        />
                      </a>
                    )}
                    <div className="flex items-start gap-3">
                      {!cert.image && <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />}
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold leading-snug">{cert.name}</h4>
                        <p className="text-xs text-muted mt-0.5">{cert.issuer}</p>
                        {cert.issued && <p className="text-xs text-muted mt-1">Issued {cert.issued}</p>}
                        {cert.description && <p className="text-xs text-muted leading-relaxed mt-3">{cert.description}</p>}
                        {cert.detail && <p className="text-xs text-muted mt-1">{cert.detail}</p>}
                      </div>
                    </div>
                    {cert.credentialUrl && cert.image && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Verify credential <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                    {cert.courseUrl && (
                      <a
                        href={cert.courseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Course details <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    )}
                  </motion.article>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
