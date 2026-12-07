import { motion } from 'framer-motion'
import { Building2, Scale, ShieldCheck, Cookie, ExternalLink } from 'lucide-react'

const sections = [
	{
		icon: Building2,
		title: 'Éditeur du site',
		content: (
			<>
				<p>
					Le site{' '}
					<a className="legal-link" href="https://www.onlycloz.com">
						www.onlycloz.com
					</a>{' '}
					est édité par <strong>Only Cloz</strong>, EURL au capital de 1 000 €.
				</p>
				<dl className="legal-details">
					<div>
						<dt>Siège social</dt>
						<dd>310 route de la Lande, 37460 Genillé</dd>
					</div>
					<div>
						<dt>RCS</dt>
						<dd>Tours 130 043 474</dd>
					</div>
					<div>
						<dt>SIRET</dt>
						<dd>130 043 474 00019</dd>
					</div>
					<div>
						<dt>TVA intracommunautaire</dt>
						<dd>FR23130043474</dd>
					</div>
					<div>
						<dt>Téléphone</dt>
						<dd>
							<a className="legal-link" href="tel:+33615837561">
								06 15 83 75 61
							</a>
						</dd>
					</div>
					<div>
						<dt>Email</dt>
						<dd>
							<a className="legal-link" href="mailto:paul@onlycloz.com">
								paul@onlycloz.com
							</a>
						</dd>
					</div>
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
				<div>
					<dt>Hébergeur</dt>
					<dd>OVH SAS</dd>
				</div>
				<div>
					<dt>Adresse</dt>
					<dd>2 rue Kellermann, 59100 Roubaix, France</dd>
				</div>
				<div>
					<dt>Téléphone</dt>
					<dd>1007</dd>
				</div>
				<div>
					<dt>Site web</dt>
					<dd>
						<a
							className="legal-link inline-flex items-center gap-1.5"
							href="https://www.ovhcloud.com"
							target="_blank"
							rel="noreferrer"
						>
							www.ovhcloud.com{' '}
							<ExternalLink size={13} />
						</a>
					</dd>
				</div>
			</dl>
		),
	},
	{
		icon: ShieldCheck,
		title: 'Propriété intellectuelle',
		content: (
			<p>
				Tous les contenus du site (textes, images, logos, graphismes, vidéos,
				structure) sont la propriété d’Only Cloz ou de ses partenaires. Toute
				reproduction, modification ou diffusion, même partielle, sans autorisation
				écrite préalable est interdite.
			</p>
		),
	},
	{
		icon: ShieldCheck,
		title: 'Données personnelles',
		content: (
			<>
				<p>
					Les informations envoyées via le formulaire de contact servent uniquement
					à répondre à votre demande et à vous recontacter. Elles ne sont ni
					vendues ni cédées à des tiers.
				</p>
				<p>
					Conformément au RGPD et à la loi Informatique et Libertés, vous
					disposez d’un droit d’accès, de rectification, d’effacement, d’opposition
					et de portabilité de vos données. Pour l’exercer, écrivez à{' '}
					<a className="legal-link" href="mailto:paul@onlycloz.com">
						paul@onlycloz.com
					</a>
					. Vous pouvez aussi déposer une réclamation auprès de la CNIL ({' '}
					<a
						className="legal-link"
						href="https://www.cnil.fr"
						target="_blank"
						rel="noreferrer"
					>
						www.cnil.fr
					</a>
					).
				</p>
				<p>
					Pour plus de détails, consultez notre <strong>Politique de
					confidentialité</strong>.
				</p>
			</>
		),
	},
	{
		icon: Cookie,
		title: 'Cookies',
		content: (
			<p>
				Le site peut utiliser des cookies pour mesurer l’audience et améliorer la
				navigation. Les cookies non essentiels ne sont déposés qu’avec votre
				accord, que vous pouvez retirer à tout moment.
			</p>
		),
	},
	{
		icon: Scale,
		title: 'Responsabilité',
		content: (
			<p>
				Only Cloz s’efforce de fournir des informations exactes et à jour, sans
				pouvoir en garantir l’exhaustivité. Only Cloz ne peut être tenue
				responsable des dommages liés à l’utilisation du site ni du contenu des
				sites vers lesquels il renvoie.
			</p>
		),
	},
	{
		icon: Scale,
		title: 'Droit applicable',
		content: (
			<p>
				Les présentes mentions légales sont régies par le droit français. Tout
				litige relève des tribunaux compétents de Tours.
			</p>
		),
	},
]

export default function MentionsLegales() {
	return (
		<div className="min-h-screen bg-[#F7F6F2]">
			<section className="relative overflow-hidden pt-32 pb-16 hero-gradient-vibrant">
				<div className="absolute inset-0 grid-bg opacity-70" />
				<div className="absolute right-[-8rem] top-[-10rem] h-80 w-80 rounded-full bg-[#FFE957]/25 blur-3xl" />
				<div className="relative max-w-6xl mx-auto px-6">
					<motion.div
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
						className="max-w-3xl"
					>
						<div className="mb-6 flex items-center gap-3">
							<span className="badge">Informations légales</span>
							<span className="h-px w-16 bg-[#087C5E]/25" />
						</div>
						<h1 className="font-heading text-5xl md:text-7xl font-bold text-[#111111] tracking-tight leading-[1.05] mb-5">
							Mentions légales
						</h1>
						<p className="mb-5 max-w-2xl text-base leading-7 text-[#111111]/55 md:text-lg">
							Informations relatives à l'éditeur, à l'hébergement et aux règles
							d'utilisation du site Only Cloz.
						</p>
						<a className="legal-link inline-flex items-center gap-2 text-lg" href="https://www.onlycloz.com">
							www.onlycloz.com <ExternalLink size={15} />
						</a>
					</motion.div>
				</div>
			</section>

			<main className="pb-24 pt-10">
				<div className="max-w-6xl mx-auto px-6">
					<div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
						<aside className="hidden lg:block">
							<div className="sticky top-28 rounded-2xl border border-[#111111]/8 bg-white p-5 shadow-[0_12px_40px_rgba(16,24,40,.05)]">
								<p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#087C5E]">
									Sommaire
								</p>
								<nav className="space-y-1">
									{sections.map(({ title }, index) => (
										<a
											key={title}
											href={`#legal-${index + 1}`}
											className="block rounded-lg px-3 py-2 text-sm leading-5 text-[#111111]/55 transition hover:bg-[#FFE957]/20 hover:text-[#111111]"
										>
											{index + 1}. {title}
										</a>
									))}
								</nav>
							</div>
						</aside>

						<div className="space-y-5">
							{sections.map(({ icon: Icon, title, content }, index) => (
								<motion.section
									id={`legal-${index + 1}`}
									key={title}
									initial={{ opacity: 0, y: 18 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, margin: '-40px' }}
									transition={{ duration: 0.45, delay: index * 0.02 }}
									className="legal-section scroll-mt-28"
								>
									<div className="legal-section-index">
										{String(index + 1).padStart(2, '0')}
									</div>
									<div className="flex min-w-0 items-start gap-4 md:gap-6">
										<div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 bg-[#087C5E] shadow-[0_8px_24px_rgba(8,124,94,.18)]">
											<Icon size={20} className="text-white" />
										</div>
										<div className="min-w-0 pt-1">
											<h2 className="font-heading font-bold text-xl md:text-2xl text-[#111111] mb-4">
												{title}
											</h2>
											<div className="legal-copy text-[#111111]/65 leading-7 space-y-3">
												{content}
											</div>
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
