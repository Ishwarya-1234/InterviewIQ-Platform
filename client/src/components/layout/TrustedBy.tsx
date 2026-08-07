import { motion } from "framer-motion";

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Adobe",
  "Atlassian",
  "Infosys",
];

function TrustedBy() {
  return (
    <section className="py-14 border-y border-border-subtle bg-hover-bg/40">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="text-center text-body-sm font-medium uppercase tracking-widest text-text-tertiary mb-8"
        >
          Trusted by candidates preparing for
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {companies.map((company) => (
            <motion.span
              key={company}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { duration: 0.4 } },
              }}
              className="text-lg sm:text-xl font-semibold text-text-tertiary hover:text-text-secondary transition-colors duration-200 cursor-default select-none"
            >
              {company}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default TrustedBy;
