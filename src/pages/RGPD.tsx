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
      <section className="relative pt-32 pb-16 hero-gradient-vibrant grid-bg">
        <div className="max-w-5xl mx-auto px-6 section-padding">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge mb-6">Protection des données</span>
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-[#111111] tracking-tight mb-5">Politique de confidentialité et RGPD</h1>
            <a className="legal-link text-lg" href="https://www.onlycloz.com">www.onlycloz.com</a>
          </motion.div>
        </div>
      </section>

      <main className="pb-24">
        <div className="max-w-5xl mx-auto px-6 section-padding">
          <div className="space-y-5">
            {sections.map(({ icon: Icon, title, content }, index) => (
              <motion.section key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.45, delay: index * 0.025 }} className="card-glass p-6 md:p-8">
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
