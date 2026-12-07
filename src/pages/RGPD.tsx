import { motion } from 'framer-motion'
import { ShieldCheck, Database, Scale, Clock3, Users, LockKeyhole, UserCheck, Cookie, RefreshCcw } from 'lucide-react'

const sections = [
  {
    icon: ShieldCheck,
    title: '1. Responsable du traitement',
    content: (
      <>
        <p>Les données personnelles collectées sur le site <a className="legal-link" href="https://www.onlycloz.com">www.onlycloz.com</a> sont traitées par <strong>Only Cloz</strong>, EURL au capital de 1 000 €, RCS Tours 130 043 474, 310 route de la Lande, 37460 Genillé, représentée par <strong>Paul Lelievre</strong>, gérant.</p>
        <p>Contact pour toute question sur vos données : <a className="legal-link" href="mailto:paul@onlycloz.com">paul@onlycloz.com</a></p>
      </>
    ),
  },
  {
    icon: Database,
    title: '2. Données collectées',
    content: (
      <>
        <p>Nous collectons uniquement les données que vous nous transmettez via le formulaire de contact ou par email :</p>
        <ul className="legal-list">
          <li>Nom et prénom</li>
          <li>Adresse email</li>
          <li>Numéro de téléphone</li>
          <li>Nom de l'entreprise</li>
          <li>Contenu de votre message</li>
        </ul>
        <p>Nous collectons aussi des données de navigation (pages consultées, type d'appareil, adresse IP) via des cookies, uniquement avec votre accord pour les cookies non essentiels.</p>
      </>
    ),
  },
  {
    icon: Scale,
    title: '3. Pourquoi nous utilisons vos données',
    content: (
      <ul className="legal-list">
        <li><strong>Répondre à votre demande et vous recontacter :</strong> base légale, votre consentement et les mesures précontractuelles prises à votre demande</li>
        <li><strong>Établir un devis et exécuter nos prestations :</strong> base légale, l'exécution du contrat</li>
        <li><strong>Mesurer l'audience du site et l'améliorer :</strong> base légale, votre consentement</li>
        <li><strong>Respecter nos obligations comptables et fiscales :</strong> base légale, l'obligation légale</li>
      </ul>
    ),
  },
  {
    icon: Users,
    title: '4. Qui a accès à vos données',
    content: (
      <>
        <p>Vos données sont réservées à Only Cloz et à ses équipes. Elles ne sont jamais vendues ni louées. Elles peuvent être transmises uniquement aux prestataires techniques nécessaires au fonctionnement du site et de nos services :</p>
        <ul className="legal-list">
          <li>OVH SAS, hébergeur du site (Roubaix, France)</li>
          <li>Nos outils de gestion de la relation client et de téléphonie</li>
        </ul>
      </>
    ),
  },
  {
    icon: Clock3,
    title: '5. Durée de conservation',
    content: (
      <ul className="legal-list">
        <li><strong>Demandes de contact et prospects :</strong> 3 ans à compter du dernier échange</li>
        <li><strong>Clients :</strong> durée de la relation commerciale, puis 3 ans</li>
        <li><strong>Factures et pièces comptables :</strong> 10 ans</li>
        <li><strong>Cookies :</strong> 13 mois maximum</li>
      </ul>
    ),
  },
  {
    icon: UserCheck,
    title: '6. Personnes contactées lors de nos campagnes de prospection',
    content: (
      <>
        <p>Dans le cadre de nos missions, nous pouvons contacter des professionnels par téléphone ou par email. Leurs coordonnées professionnelles proviennent de sources publiques (annuaires professionnels, sites internet des entreprises, registres publics) ou nous sont fournies par nos clients.</p>
        <p>Ce traitement repose sur l'intérêt légitime à prospecter des professionnels pour des offres en lien avec leur activité. Vous pouvez vous y opposer à tout moment, lors de l'appel ou en écrivant à <a className="legal-link" href="mailto:paul@onlycloz.com">paul@onlycloz.com</a>. Vos coordonnées seront alors retirées de nos fichiers.</p>
      </>
    ),
  },
  {
    icon: LockKeyhole,
    title: '7. Sécurité',
    content: <p>Nous mettons en place des mesures techniques et organisationnelles pour protéger vos données : accès limité aux seules personnes qui en ont besoin, mots de passe robustes, hébergement sécurisé.</p>,
  },
  {
    icon: ShieldCheck,
    title: '8. Vos droits',
    content: (
      <>
        <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
        <ul className="legal-list">
          <li>Droit d'accès à vos données</li>
          <li>Droit de rectification</li>
          <li>Droit à l'effacement</li>
          <li>Droit d'opposition et de limitation du traitement</li>
          <li>Droit à la portabilité</li>
          <li>Droit de retirer votre consentement à tout moment</li>
        </ul>
        <p>Pour exercer ces droits, écrivez à <a className="legal-link" href="mailto:paul@onlycloz.com">paul@onlycloz.com</a> en précisant votre demande. Nous répondons sous un mois maximum.</p>
        <p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez déposer une réclamation auprès de la CNIL : <a className="legal-link" href="https://www.cnil.fr" target="_blank" rel="noreferrer">www.cnil.fr</a>, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.</p>
      </>
    ),
  },
  {
    icon: Cookie,
    title: '9. Cookies',
    content: <p>Lors de votre première visite, un bandeau vous permet d'accepter ou de refuser les cookies non essentiels. Vous pouvez modifier votre choix à tout moment depuis ce bandeau ou les paramètres de votre navigateur. Les cookies strictement nécessaires au fonctionnement du site ne demandent pas de consentement.</p>,
  },
  {
    icon: RefreshCcw,
    title: '10. Modification de la politique',
    content: (
      <>
        <p>Cette politique peut être mise à jour. La version en vigueur est celle publiée sur le site.</p>
        <p><strong>Dernière mise à jour : 7 décembre 2026.</strong></p>
      </>
    ),
  },
]

export default function RGPD() {
  return (
    <div className="min-h-screen bg-[#F7F6F2]">
      <section className="relative overflow-hidden pt-32 pb-16 hero-gradient-vibrant">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="absolute right-[-7rem] top-[-8rem] h-72 w-72 rounded-full bg-[#FFE957]/25 blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="badge">Protection des données</span>
              <span className="h-px w-16 bg-[#087C5E]/25" />
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-[#111111] tracking-tight leading-[1.08] mb-5">Politique de confidentialité et RGPD</h1>
            <p className="mb-5 max-w-2xl text-base leading-7 text-[#111111]/55 md:text-lg">Découvrez comment Only Cloz collecte, utilise, conserve et protège vos données personnelles.</p>
            <a className="legal-link inline-flex items-center gap-2 text-lg" href="https://www.onlycloz.com">www.onlycloz.com</a>
          </motion.div>
        </div>
      </section>

      <main className="pb-24 pt-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-2xl border border-[#111111]/8 bg-white p-5 shadow-[0_12px_40px_rgba(16,24,40,.05)]">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#087C5E]">Sommaire</p>
                <nav className="max-h-[calc(100vh-10rem)] space-y-1 overflow-y-auto pr-1">
                  {sections.map(({ title }, index) => (
                    <a key={title} href={`#rgpd-${index + 1}`} className="block rounded-lg px-3 py-2 text-sm leading-5 text-[#111111]/55 transition hover:bg-[#FFE957]/20 hover:text-[#111111]">
                      {title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="space-y-5">
              {sections.map(({ icon: Icon, title, content }, index) => (
                <motion.section
                  id={`rgpd-${index + 1}`}
                  key={title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.02 }}
                  className="legal-section scroll-mt-28"
                >
                  <div className="legal-section-index">{String(index + 1).padStart(2, '0')}</div>
                  <div className="flex min-w-0 items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#087C5E] shadow-[0_8px_24px_rgba(8,124,94,.18)]">
                      <Icon size={20} className="text-white" />
                    </div>
                    <div className="min-w-0 pt-1">
                      <h2 className="font-heading font-bold text-xl md:text-2xl text-[#111111] mb-4">{title}</h2>
                      <div className="legal-copy text-[#111111]/65 leading-7 space-y-3">{content}</div>
                    </div>
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
