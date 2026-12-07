import React from 'react'
import { motion } from 'framer-motion'
import { Building2, Scale, ShieldCheck, Cookie, ExternalLink } from 'lucide-react'

const sections = [
  {
    icon: Building2,
    title: 'Éditeur du site',
    content: (
      <>
        <p>Le site <a className="legal-link" href="https://www.onlycloz.com">www.onlycloz.com</a> est édité par <strong>Only Cloz</strong>, EURL au capital de 1 000 €.</p>
        <dl className="legal-details">
          <div><dt>Siège social</dt><dd>310 route de la Lande, 37460 Genillé</dd></div>
          <div><dt>RCS</dt><dd>Tours 130 043 474</dd></div>
          <div><dt>SIRET</dt><dd>130 043 474 00019</dd></div>
          <div><dt>TVA intracommunautaire</dt><dd>FR23130043474</dd></div>
          <div><dt>Téléphone</dt><dd><a className="legal-link" href="tel:+33615837561">06 15 83 75 61</a></dd></div>
          <div><dt>Email</dt><dd><a className="legal-link" href="mailto:paul@onlycloz.com">paul@onlycloz.com</a></dd></div>
        </dl>
      </>
    ),
  },
  {
    icon: Scale,
    title: 'Directeur de la publication',
    content: <p>Paul Lelievre, gérant.</p>,
  },
  {
    icon: Building2,
    title: 'Hébergement',
    content: (
      <dl className="legal-details">
        <div><dt>Hébergeur</dt><dd>OVH SAS</dd></div>
        <div><dt>Adresse</dt><dd>2 rue Kellermann, 59100 Roubaix, France</dd></div>
        <div><dt>Téléphone</dt><dd>1007</dd></div>
        <div><dt>Site web</dt><dd><a className="legal-link inline-flex items-center gap-1.5" href="https://www.ovhcloud.com" target="_blank" rel="noreferrer">www.ovhcloud.com <ExternalLink size={13} /></a></dd></div>
      </dl>
    ),
  },
  {
    icon: ShieldCheck,
    title: 'Propriété intellectuelle',
    content: <p>Tous les contenus du site (textes, images, logos, graphismes, vidéos, structure) sont la propriété d’Only Cloz ou de ses partenaires. Toute reproduction, modification ou diffusion, même partielle, sans autorisation écrite préalable est interdite.</p>,
  },
  {
    icon: ShieldCheck,
    title: 'Données personnelles',
    content: (
      <>
        <p>Les informations envoyées via le formulaire de contact servent uniquement à répondre à votre demande et à vous recontacter. Elles ne sont ni vendues ni cédées à des tiers.</p>
        <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de rectification, d’effacement, d’opposition et de portabilité de vos données. Pour l’exercer, écrivez à <a className="legal-link" href="mailto:paul@onlycloz.com">paul@onlycloz.com</a>. Vous pouvez aussi déposer une réclamation auprès de la CNIL (<a className="legal-link" href="https://www.cnil.fr" target="_blank" rel="noreferrer">www.cnil.fr</a>).</p>
        <p>Pour plus de détails, consultez notre <strong>Politique de confidentialité</strong>.</p>
      </>
    ),
  },
  {
    icon: Cookie,
    title: 'Cookies',
    content: <p>Le site peut utiliser des cookies pour mesurer l’audience et améliorer la navigation. Les cookies non essentiels ne sont déposés qu’avec votre accord, que vous pouvez retirer à tout moment.</p>,
  },
  {
    icon: Scale,
    title: 'Responsabilité',
    content: <p>Only Cloz s’efforce de fournir des informations exactes et à jour, sans pouvoir en garantir l’exhaustivité. Only Cloz ne peut être tenue responsable des dommages liés à l’utilisation du site ni du contenu des sites vers lesquels il renvoie.</p>,
  },
  {
    icon: Scale,
    title: 'Droit applicable',
    content: <p>Les présentes mentions légales sont régies par le droit français. Tout litige relève des tribunaux compétents de Tours.</p>,
  },
]

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <section className="relative pt-32 pb-16 hero-gradient-vibrant grid-bg">
        <div className="max-w-5xl mx-auto px-6 section-padding">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6">Informations légales</span>
            <h1 className="font-heading font-bold text-5xl md:text-6xl text-[#111111] tracking-tight mb-5">Mentions légales</h1>
            <a className="legal-link text-lg" href="https://www.onlycloz.com">www.onlycloz.com</a>
          </motion.div>
        </div>
      </section>

      <main className="pb-24">
        <div className="max-w-5xl mx-auto px-6 section-padding">
          <div className="space-y-5">
            {sections.map(({ icon: Icon, title, content }, index) => (
              <motion.section
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.03 }}
                className="card-glass p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#FFE957]/35 border border-[#E0C700]/30">
                    <Icon size={20} className="text-[#7A6D00]" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-heading font-bold text-xl md:text-2xl text-[#111111] mb-4">{title}</h2>
                    <div className="legal-copy text-[#111111]/65 leading-relaxed space-y-3">{content}</div>
                  </div>
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
