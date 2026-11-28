
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuraButton } from "@/components/aura/AuraButton";
import { AuraInput } from "@/components/aura/AuraInput";
import { AuraDrawer } from "@/components/aura/AuraDrawer";
import { AuraCard } from "@/components/aura/AuraCard";
import { AuraAccordion } from "@/components/aura/AuraAccordion";
import { AuraScrollBackground } from "@/components/aura/AuraScrollBackground";
import { AuraTermsDialog } from "@/components/aura/AuraTermsDialog";
import { AuraPhoneDialog } from "@/components/aura/AuraPhoneDialog";


type Language = "es" | "en";

const copy = {
    es: {
        nav: ["Inicio", "Solución", "Ventajas", "Cómo funciona", "Preguntas"],
        access: "Acceder",
        login: "Iniciar sesión",
        register: "Crear cuenta",
        email: "Correo electrónico",
        password: "Contraseña",
        close: "Cerrar",
        authNotice: "Demostración visual. La autenticación todavía no está conectada.",
        hero: "Cuando no puedes hablar, tu Aura habla por ti",
        codePlaceholder: "XXXX-XXXX",
        codeLabel: "¿Tienes un código myAura?",
        codeAction: "Consultar",
        codeIncomplete: "Ingresa el código completo.",
        codeDemo: "La consulta de códigos se conectará posteriormente.",
        discover: "Descubre myAura",
        problemTitle: "Hay momentos en que las palabras no alcanzan",
        problemBody: "A veces, una persona o mascota necesita comunicar algo importante y no puede hacerlo por sí misma.",
        needTitle: "La información está. Lo difícil es hacerla llegar",
        needBody: "Los datos importantes pueden existir, pero no siempre están disponibles para quien los necesita.",
        needEnd: "¿Y si esa información pudiera acompañarte?",
        solutionTitle: "Tu información. Siempre a tu alcance",
        solutionBody: "Un identificador físico QR conecta con información digital compartida. La persona responsable decide qué registrar y qué hacer visible.",
        physical: "Identificador físico",
        scan: "Lectura con smartphone",
        digital: "Información compartida",
        advantagesTitle: "Tan simple como escanear",
        advantages: [
            ["Familiar", "Un símbolo ampliamente reconocido."],
            ["Intuitivo", "Invita a escanearlo."],
            ["Rápido", "Acceso en pocos pasos."],
            ["Sin aplicaciones", "Quien consulta no necesita instalar una app."],
            ["Sin batería", "El identificador físico no necesita energía."],
            ["Resistente al agua", "Según el material y formato."],
            ["Compatible", "Con teléfonos capaces de leer QR y abrir enlaces."],
            ["Accesible", "La información pública no exige crear una cuenta."],
        ],
        advantagesNote: "No depende de la batería de tu teléfono. Ni de que puedas utilizarlo.",
        technicalNote: "La consulta digital requiere un dispositivo compatible, internet y disponibilidad del servicio.",
        humanTitle: "Un pequeño gesto puede marcar una gran diferencia",
        humanItems: ["Una mascota extraviada", "Un adulto mayor durante una consulta", "Una persona que no puede expresarse"],
        humanEnd: "No necesitas estar presente para compartir lo importante",
        acquireTitle: "Dale una voz a lo que más importa",
        acquireBody: "Para personas, familiares y mascotas. Información importante que puede acompañarlos.",
        acquireAction: "Conocer opciones",
        acquireDemo: "Destino comercial pendiente de definición.",
        howTitle: "Cómo funciona",
        howSteps: ["Obtén un identificador myAura.", "Asócialo a la información que deseas compartir.", "Quien escanea puede consultar la información pública."],
        faqTitle: "Preguntas frecuentes",
        faqs: [
            ["¿Es necesario instalar una aplicación?", "No para consultar la información pública. Basta un dispositivo compatible con enlaces QR."],
            ["¿Quién decide qué información se comparte?", "La persona responsable de la información."],
            ["¿El identificador necesita batería?", "No. El identificador físico QR no requiere energía propia."],
        ],
        support: "Asistencia y contacto",
        supportBody: "Los canales definitivos de asistencia se incorporarán posteriormente.",
        legal: "Información legal",
        legalBody: "Enlaces legales pendientes de integración.",
        footer: "Prototipo experimental de myAura",
        menu: "Abrir menú",
    },
    en: {
        nav: ["Home", "Solution", "Benefits", "How it works", "Questions"],
        access: "Sign in",
        login: "Log in",
        register: "Create account",
        email: "Email",
        password: "Password",
        close: "Close",
        authNotice: "Visual prototype. Authentication is not connected yet.",
        hero: "When you cannot speak, your Aura speaks for you",
        codePlaceholder: "XXXX-XXXX",
        codeLabel: "Have a myAura code?",
        codeAction: "Look up",
        codeIncomplete: "Enter the complete code.",
        codeDemo: "Code lookup will be connected later.",
        discover: "Discover myAura",
        problemTitle: "Sometimes words are not enough",
        problemBody: "Sometimes a person or pet needs to communicate something important but cannot do it themselves.",
        needTitle: "The information exists. Getting it there is the challenge",
        needBody: "Important information may exist but not be available to the person who needs it.",
        needEnd: "What if that information could travel with you?",
        solutionTitle: "Your information. Always within reach",
        solutionBody: "A physical QR identifier connects to shared digital information. The responsible person chooses what to record and make visible.",
        physical: "Physical identifier",
        scan: "Smartphone scan",
        digital: "Shared information",
        advantagesTitle: "As simple as scanning",
        advantages: [
            ["Familiar", "A widely recognized symbol."],
            ["Intuitive", "Naturally invites scanning."],
            ["Fast", "Information in just a few steps."],
            ["No app required", "Viewers do not need to install an app."],
            ["No battery", "The physical identifier needs no power."],
            ["Water-resistant", "Depending on material and format."],
            ["Compatible", "With phones that read QR codes and open links."],
            ["Accessible", "Public information requires no account."],
        ],
        advantagesNote: "It does not depend on your phone's battery. Or on your ability to use it.",
        technicalNote: "Digital access requires a compatible device, internet connection, and service availability.",
        humanTitle: "A small gesture can make a big difference",
        humanItems: ["A lost pet", "An older adult during an appointment", "Someone unable to express themselves"],
        humanEnd: "You do not need to be present to share what matters",
        acquireTitle: "Give a voice to what matters most",
        acquireBody: "For people, families, and pets. Important information that can stay with them.",
        acquireAction: "Explore options",
        acquireDemo: "Commercial destination not yet defined.",
        howTitle: "How it works",
        howSteps: ["Get a myAura identifier.", "Connect it to the information you want to share.", "Anyone scanning it can view public information."],
        faqTitle: "Frequently asked questions",
        faqs: [
            ["Do I need to install an app?", "Not to view public information. A device that can open QR links is enough."],
            ["Who chooses what information is shared?", "The person responsible for the information."],
            ["Does the identifier need a battery?", "No. The physical QR identifier needs no power."],
        ],
        support: "Support and contact",
        supportBody: "Official support channels will be added later.",
        legal: "Legal information",
        legalBody: "Legal links pending integration.",
        footer: "myAura experimental prototype",
        menu: "Open menu",
    },
} as const;

const navIds = ["inicio", "solucion", "ventajas", "como-funciona", "preguntas"];

function AuraMark({ size = 64 }: { size?: number }) {
    const paths = [
        "M 8 34 V 8 H 34",
        "M 66 8 H 92 V 34",
        "M 92 66 V 92 H 66",
        "M 34 92 H 8 V 66",
    ];

    return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
            {paths.map((path) => (
                <path
                    key={path}
                    d={path}
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            ))}
            <circle cx="50" cy="50" r="17" fill="var(--aura-primary)" />
        </svg>
    );
}

function Scene({
    id,
    children,
    dark = false,
    className = "",
}: {
    id: string;
    children: React.ReactNode;
    dark?: boolean;
    className?: string;
}) {
    return (
        <section
            id={id}
            data-aura-scene
            data-aura-theme={dark ? "dark" : "light"}
            className={`relative flex min-h-[100svh] scroll-mt-20 items-center px-5 py-28 sm:px-10 lg:px-16 ${dark ? "dark text-[#F7FAFC]" : "text-foreground"}${className}`}
        >
            <div className={`mx-auto w-full max-w-6xl ${dark ? "text-white" : "text-[#11181C]"}`}>
                {children}
            </div>
        </section>
    );
}

export default function LandingPrototype() {
    const [language, setLanguage] = useState<Language>("es");
    const [accessOpen, setAccessOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [code, setCode] = useState("");
    const [codeMessage, setCodeMessage] = useState("");

    const [commercialMessage, setCommercialMessage] = useState(false);
    const [testDialogOpen, setTestDialogOpen] = useState(false);
    const [testTermsOpen, setTestTermsOpen] = useState(false);

    const t = copy[language];
    const router = useRouter();

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);



    function updateCode(value: string) {
        const normalized = value
            .toUpperCase()
            .replace(/[^A-Z0-9]/g, "")
            .slice(0, 8);

        setCode(
            normalized.length > 4
                ? `${normalized.slice(0, 4)}-${normalized.slice(4)}`
                : normalized
        );
        setCodeMessage("");
    }

    function submitCode(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setCodeMessage(code.replace("-", "").length === 8 ? t.codeDemo : t.codeIncomplete);
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* HEADER */}
            <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080B0D]/95 text-white backdrop-blur-xl">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
                    <a href="#inicio" className="flex shrink-0 items-center gap-2" aria-label="myAura">
                        <AuraMark size={35} />
                        <span className="font-brand text-2xl font-bold tracking-tight">myAura</span>
                    </a>

                    <nav className="hidden items-center gap-6 lg:flex" aria-label="Principal">
                        {t.nav.map((label, index) => (
                            <a
                                key={navIds[index]}
                                href={`#${navIds[index]}`}
                                className="text-sm text-white/75 transition hover:text-[#00C2FF]"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <div className="flex rounded-lg border border-white/20 p-0.5" aria-label="Idioma">
                            {(["es", "en"] as const).map((lang) => (
                                <button
                                    key={lang}
                                    type="button"
                                    onClick={() => setLanguage(lang)}
                                    aria-pressed={language === lang}
                                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${language === lang ? "bg-[#00C2FF] text-[#080B0D]" : "text-white/70"
                                        }`}
                                >
                                    {lang.toUpperCase()}
                                </button>
                            ))}
                        </div>

                        <button

                            type="button"
                            onClick={() => setAccessOpen(true)}
                            className="rounded-lg border border-white/25 px-3 py-2 text-sm font-medium hover:border-[#00C2FF]"
                        >
                            {t.access}
                        </button>

                        <button
                            type="button"
                            className="rounded-lg p-2 lg:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={t.menu}
                            aria-expanded={mobileMenuOpen}
                        >
                            <span aria-hidden="true">☰</span>
                        </button>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <nav className="flex flex-col gap-1 border-t border-white/10 px-5 py-3 lg:hidden">
                        {t.nav.map((label, index) => (
                            <a
                                key={navIds[index]}
                                href={`#${navIds[index]}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>
                )}
            </header>
            <AuraScrollBackground />
            <main className="relative z-10">
                <div className="mx-auto max-w-md px-6 pt-32 pb-6">

                    <button
                        type="button"
                        onClick={() => setTestDialogOpen(true)}
                        className="mt-4 rounded-xl bg-[#00C2FF] px-5 py-3 font-semibold text-black"
                    >
                        Probar modal de teléfono
                    </button>
                    <AuraPhoneDialog
                        open={testDialogOpen}
                        onOpenChange={setTestDialogOpen}
                        onSave={(phone) => {
                            console.log("Teléfono de prueba:", phone);
                            setTestDialogOpen(false);
                        }}
                        onSignOut={() => setTestDialogOpen(false)}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            setTestTermsOpen(true);
                        }}
                        className="mt-4 rounded-xl border border-[var(--aura-border)] px-5 py-3 font-semibold text-[var(--aura-text)]"
                    >
                        Probar términos y condiciones
                    </button>
                    <AuraTermsDialog
                        open={testTermsOpen}
                        onOpenChange={setTestTermsOpen}
                        termsContent={
                            <p>
                                Contenido provisional de los términos y condiciones.
                                Posteriormente cargaremos la versión vigente desde Supabase.
                            </p>
                        }
                        onAccept={() => setTestTermsOpen(false)}
                        onSignOut={() => setTestTermsOpen(false)}
                    />
                </div>
                {/* PORTADA */}
                <Scene id="inicio" dark className="text-white">
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="text-white">
                            <AuraMark size={128} />
                        </div>

                        <div>
                            <p className="font-brand text-5xl font-bold tracking-tight sm:text-7xl">
                                myAura
                            </p>
                            <h1 className="mx-auto mt-6 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
                                {t.hero}
                            </h1>
                        </div>

                        <form onSubmit={submitCode} className="w-full max-w-sm">
                            <label htmlFor="aura-code" className="mb-3 block text-sm text-white/70">
                                {t.codeLabel}
                            </label>
                            <div className="flex gap-2">

                                <AuraInput
                                    id="aura-code"
                                    size="xl"
                                    value={code}
                                    onChange={(event) => updateCode(event.target.value)}
                                    placeholder={t.codePlaceholder}
                                    autoComplete="off"
                                    maxLength={9}
                                    aria-describedby="code-feedback"
                                    className="min-w-0 flex-1 text-center font-mono tracking-wider"
                                />

                                <AuraButton type="submit" size="xl">
                                    {t.codeAction}
                                </AuraButton>
                            </div>
                            <p id="code-feedback" role="status" className="mt-3 min-h-5 text-sm text-white/70">
                                {codeMessage}
                            </p>
                        </form>

                        <a href="#problema" className="text-sm text-white/60 hover:text-[#00C2FF]">
                            {t.discover} ↓
                        </a>
                    </div>
                </Scene>

                {/* PROBLEMA */}
                <Scene id="problema">
                    <div className="grid items-center gap-12 md:grid-cols-2">
                        <div>
                            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#087EAD]">
                                01
                            </p>
                            <h2 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
                                {t.problemTitle}
                            </h2>
                            <p className="mt-6 max-w-lg text-lg text-[var(--aura-text-secondary)]">
                                {t.problemBody}
                            </p>
                        </div>
                        <div className="flex aspect-[4/5] items-center justify-center rounded-3xl border border-border bg-surface md:aspect-square">
                            <div className="px-8 text-center">
                                <span className="text-6xl" aria-hidden="true">◌</span>
                                <p className="mt-5 text-sm text-[var(--aura-text-secondary)]">
                                    Imagen narrativa temporal
                                </p>
                            </div>
                        </div>
                    </div>
                </Scene>

                {/* NECESIDAD */}
                <Scene id="necesidad" dark>
                    <div className="mx-auto max-w-4xl text-center">
                        <p className="mb-6 text-sm font-semibold tracking-widest text-[#00C2FF]">
                            02
                        </p>
                        <h2 className="text-4xl font-bold leading-tight sm:text-6xl">
                            {t.needTitle}
                        </h2>
                        <p className="mx-auto mt-8 max-w-2xl text-lg text-[#A8B5BD]">
                            {t.needBody}
                        </p>
                        <p className="mt-14 text-2xl font-semibold text-[#00C2FF] sm:text-3xl">
                            {t.needEnd}
                        </p>
                    </div>
                </Scene>

                {/* SOLUCIÓN */}
                <Scene id="solucion">
                    <div className="text-center">
                        <p className="mb-5 text-sm font-semibold tracking-widest text-[#087EAD]">
                            03
                        </p>
                        <h2 className="text-4xl font-bold sm:text-6xl">{t.solutionTitle}</h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--aura-text-secondary)]">
                            {t.solutionBody}
                        </p>

                        <div className="mt-14 grid gap-5 md:grid-cols-3">
                            {[
                                { title: t.physical, icon: "▦" },
                                { title: t.scan, icon: "▯" },
                                { title: t.digital, icon: "≡" },
                            ].map((item, index) => (
                                <div key={index} className="rounded-3xl border border-border bg-surface p-8">
                                    <div className="mb-6 text-6xl text-[#087EAD]" aria-hidden="true">
                                        {item.icon}
                                    </div>
                                    <p className="font-semibold">{item.title}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Scene>

                {/* VENTAJAS */}
                <Scene id="ventajas" dark>
                    <div>
                        <p className="mb-5 text-sm font-semibold tracking-widest text-[#00C2FF]">
                            04
                        </p>
                        <h2 className="text-4xl font-bold sm:text-6xl">{t.advantagesTitle}</h2>
                        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {t.advantages.map(([title, description], index) => (
                                <AuraCard
                                    key={index}
                                    variant="default"
                                    padding="lg"
                                    className=""
                                >
                                    <span className="text-sm font-semibold text-[var(--aura-primary)]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="mt-4 text-lg font-bold">{title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[var(--aura-text-muted)]">
                                        {description}
                                    </p>
                                </AuraCard>
                            ))}
                        </div>
                        <p className="mt-10 text-center text-xl font-semibold">
                            {t.advantagesNote}
                        </p>
                        <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-[#A8B5BD]">
                            {t.technicalNote}
                        </p>
                    </div>
                </Scene>

                {/* UTILIDAD HUMANA */}
                <Scene id="utilidad">
                    <div className="text-center">
                        <p className="mb-5 text-sm font-semibold tracking-widest text-[#087EAD]">
                            05
                        </p>
                        <h2 className="mx-auto max-w-4xl text-4xl font-bold sm:text-6xl">
                            {t.humanTitle}
                        </h2>
                        <div className="mt-12 grid gap-5 md:grid-cols-3">
                            {t.humanItems.map((item, index) => (
                                <div key={index} className="overflow-hidden rounded-3xl border border-border bg-surface">
                                    <div className="flex aspect-[4/3] items-center justify-center bg-[var(--aura-surface)]">
                                        <span className="text-5xl text-[var(--aura-text-secondary)]" aria-hidden="true">
                                            ◌
                                        </span>
                                    </div>
                                    <p className="p-6 font-semibold">{item}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-12 text-2xl font-semibold text-[#087EAD]">
                            {t.humanEnd}
                        </p>
                    </div>
                </Scene>

                {/* ADQUIRIR */}
                <Scene id="adquirir" dark>
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-10 flex justify-center">
                            <AuraMark size={110} />
                        </div>
                        <h2 className="text-4xl font-bold sm:text-6xl">{t.acquireTitle}</h2>
                        <p className="mx-auto mt-6 max-w-xl text-lg text-[#A8B5BD]">
                            {t.acquireBody}
                        </p>
                        <AuraButton
                            type="button"
                            size="xl"
                            onClick={() => setCommercialMessage(true)}
                            className="mt-10"
                        >
                            {t.acquireAction}
                        </AuraButton>
                        {commercialMessage && (
                            <p role="status" className="mt-5 text-sm text-[#A8B5BD]">
                                {t.acquireDemo}
                            </p>
                        )}
                    </div>
                </Scene>

                {/* INFORMACIÓN COMPLEMENTARIA */}
                <section id="como-funciona" className="scroll-mt-20 px-5 py-24 sm:px-10">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="text-3xl font-bold sm:text-4xl">{t.howTitle}</h2>
                        <div className="mt-10 grid gap-5 md:grid-cols-3">
                            {t.howSteps.map((step, index) => (
                                <div key={index} className="rounded-2xl border border-border bg-surface p-7">
                                    <span className="text-2xl font-bold text-[#087EAD]">
                                        {index + 1}
                                    </span>
                                    <p className="mt-5">{step}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="preguntas" className="scroll-mt-20 bg-surface px-5 py-24 sm:px-10">
                    <div className="mx-auto max-w-3xl">
                        <h2 className="mb-10 text-3xl font-bold sm:text-4xl">{t.faqTitle}</h2>
                        <AuraAccordion
                            items={t.faqs.map(([question, answer]) => ({
                                title: question,
                                content: answer,
                            }))}
                        />
                    </div>
                </section>

                <section id="contacto" className="scroll-mt-20 px-5 py-20 sm:px-10">
                    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
                        <div>
                            <h2 className="text-2xl font-bold">{t.support}</h2>
                            <p className="mt-4 text-[var(--aura-text-secondary)]">{t.supportBody}</p>
                        </div>
                        <div id="legal">
                            <h2 className="text-2xl font-bold">{t.legal}</h2>
                            <p className="mt-4 text-[var(--aura-text-secondary)]">{t.legalBody}</p>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-[#344149] bg-[#080B0D] px-5 py-8 text-[#A8B5BD]">
                <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-sm sm:flex-row">
                    <span>myAura</span>
                    <span>{t.footer}</span>
                </div>
            </footer>


            {/* PANEL DE ACCESO — RUTA NORMAL DE USUARIO */}
            <AuraDrawer
                open={accessOpen}
                onOpenChange={setAccessOpen}
                title={t.access}
                closeLabel={t.close}
            >
                <div className="space-y-3 pt-4">
                    <AuraButton
                        type="button"
                        size="xl"
                        className="block w-3/4 mx-auto"
                        onClick={() => {
                            setAccessOpen(false);
                            router.push("/dev/login");
                        }}
                    >
                        {t.login}
                    </AuraButton>
                    <AuraButton
                        type="button"
                        size="xl"
                        variant="outline"
                        className="block w-3/4 mx-auto rounded-xl"
                        onClick={() => {
                            setAccessOpen(false);
                            router.push("/dev/register");
                        }}
                    >
                        {t.register}
                    </AuraButton>
                </div>
            </AuraDrawer>

        </div>
    );
}
