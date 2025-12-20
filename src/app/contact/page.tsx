"use client";

import { useTranslation } from "@/app/lib/i18n-client";
import {
	FaEnvelope,
	FaWhatsapp,
	FaLinkedin,
	FaMapMarkerAlt,
} from "react-icons/fa";

const EMAIL = "marcos@badrng.net";
const PHONE_DISPLAY = "+55 31 99759-4945";
const WHATSAPP = "https://wa.me/5531997594945?text=Ol%C3%A1!%20Quero%20falar%20sobre%20seu%20portf%C3%B3lio.";
const LINKEDIN = "https://www.linkedin.com/in/marcos-vinicios-cordeiro-pires-junior";

export default function ContactPage() {
	const { t } = useTranslation();

	const cards = [
		{
			icon: <FaEnvelope className="h-5 w-5" aria-hidden />,
			label: t("contactPage.email"),
			value: EMAIL,
			href: `mailto:${EMAIL}`,
			cta: t("contactPage.emailCta"),
		},
		{
			icon: <FaWhatsapp className="h-5 w-5" aria-hidden />,
			label: t("contactPage.whatsapp"),
			value: PHONE_DISPLAY,
			href: WHATSAPP,
			cta: t("contactPage.messageCta"),
		},
		{
			icon: <FaLinkedin className="h-5 w-5" aria-hidden />,
			label: t("contactPage.linkedin"),
			value: "LinkedIn",
			href: LINKEDIN,
			cta: t("contactPage.connectCta"),
		},
	];

	return (
		<div className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-10 px-4 pb-16 pt-24 sm:px-6 md:pt-24 lg:px-10 md:pr-20">
			<header className="flex flex-col gap-2">
				<p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-300">
					{t("nav.contact")}
				</p>
				<h1 className="text-3xl font-bold sm:text-4xl">{t("contactPage.title")}</h1>
				<p className="max-w-3xl text-base text-zinc-700 dark:text-zinc-300">{t("contactPage.subtitle")}</p>
				<p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">{t("contactPage.response")}</p>
			</header>

			<div className="grid gap-4 sm:grid-cols-2">
				{cards.map((card) => (
					<a
						key={card.label}
						href={card.href}
						target={card.href.startsWith("http") ? "_blank" : undefined}
						rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
						className="group flex items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-white/75 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-gray-50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-zinc-700"
					>
						<div className="flex items-center gap-3">
							<span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-blue-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-200">
								{card.icon}
							</span>
							<div className="flex flex-col">
								<span className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
									{card.label}
								</span>
								<span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{card.value}</span>
							</div>
						</div>
						<span className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-700 transition group-hover:underline dark:text-blue-200">
							{card.cta}
						</span>
					</a>
				))}

					<div className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white/75 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
					<div className="flex items-center gap-3">
							<span className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-blue-700 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-200">
							<FaMapMarkerAlt className="h-5 w-5" aria-hidden />
						</span>
						<div>
							<span className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
								{t("contactPage.location")}
							</span>
							<p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
								{t("contactPage.locationValue")}
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
