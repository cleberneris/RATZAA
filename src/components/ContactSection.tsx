"use client";

import { useState } from "react";
import Link from "next/link";
import { RATZA_DATA } from "@/data/ratzaData";

const MAX_MESSAGE_LENGTH = 300;

type CustomerType = "varejo" | "atacado";

export default function ContactSection() {
  const [formData, setFormData] = useState<{
    customerType: CustomerType;
    name: string;
    phone: string;
    email: string;
    message: string;
    consent: boolean;
  }>({
    customerType: "varejo",
    name: "",
    phone: "",
    email: "",
    message: "",
    consent: false,
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, "");
    if (raw.length > 11) raw = raw.slice(0, 11);

    let formatted = raw;
    if (raw.length > 2) {
      formatted = `(${raw.slice(0, 2)}) ${raw.slice(2)}`;
    }
    if (raw.length > 7) {
      formatted = `(${raw.slice(0, 2)}) ${raw.slice(2, 7)}-${raw.slice(7)}`;
    }

    setFormData((prev) => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setErrorMessage(
        "Confirme que leu e concorda com a Política de Privacidade para continuar."
      );
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          throw new Error("Erro ao enviar. Tente novamente em instantes.");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setStatus("success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erro ao enviar dados.";
      setErrorMessage(msg);
      setStatus("error");
    }
  };

  const discountValue = RATZA_DATA.commercial.waitlistDiscount.trim();

  return (
    <section
      id="contato"
      className="relative z-20 w-full overflow-hidden border-t border-zinc-900/80 bg-black py-16 text-white sm:py-24"
    >
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-[#84f800]/6 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 h-[350px] w-[350px] rounded-full bg-[#84f800]/4 blur-[130px]"
      />

      <div className="relative mx-auto max-w-4xl px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#84f800]/40 bg-zinc-950/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#84f800] backdrop-blur-md shadow-[0_0_15px_rgba(132,248,0,0.2)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#84f800] animate-pulse" />
            <span>Lista de Espera • Lançamento {RATZA_DATA.launchYear}</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Entre na lista de espera
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Deixe seu nome, WhatsApp e e-mail para receber novidades sobre o lançamento da Ratza em {RATZA_DATA.launchYear}.
          </p>
        </div>

        {/* Main Glass Form Container */}
        <div className="relative rounded-3xl border border-zinc-800/80 bg-zinc-950/70 p-7 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.6)] sm:p-10">
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#84f800] bg-[#84f800]/15 text-[#84f800] shadow-[0_0_25px_rgba(132,248,0,0.5)]">
                <svg
                  className="h-8 w-8 stroke-[2.5]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
              </div>

              <h3 className="mb-2 text-2xl font-bold text-white">
                Você está na lista!
              </h3>
              <p className="mx-auto max-w-md text-sm text-zinc-300 sm:text-base">
                Avisaremos no WhatsApp e no e-mail sobre a chegada das primeiras unidades em {RATZA_DATA.launchYear}.
              </p>

              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setFormData({
                    customerType: "varejo",
                    name: "",
                    phone: "",
                    email: "",
                    message: "",
                    consent: false,
                  });
                }}
                className="mt-8 text-xs font-semibold text-[#84f800] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] rounded-sm px-2 py-1"
              >
                Cadastrar outro contato
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Tipo de compra: Varejo ou Atacado */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Tipo de interesse <span className="text-[#84f800]">*</span>
                </span>
                <div
                  role="group"
                  aria-label="Selecione se o interesse é Varejo ou Atacado"
                  className="grid grid-cols-2 gap-3"
                >
                  {(
                    [
                      {
                        id: "varejo",
                        title: "Varejo",
                        subtitle: "Para uso pessoal",
                      },
                      {
                        id: "atacado",
                        title: "Atacado",
                        subtitle: "Revenda ou frotas",
                      },
                    ] as const
                  ).map((option) => {
                    const isSelected = formData.customerType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            customerType: option.id,
                          }))
                        }
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] ${
                          isSelected
                            ? "border-[#84f800] bg-[#84f800]/15 text-white shadow-[0_0_20px_rgba(132,248,0,0.2)]"
                            : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700 hover:text-white"
                        }`}
                      >
                        <div>
                          <span
                            className={`block text-sm font-bold ${
                              isSelected ? "text-[#84f800]" : "text-white"
                            }`}
                          >
                            {option.title}
                          </span>
                          <span className="block text-xs text-zinc-400">
                            {option.subtitle}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            isSelected
                              ? "border-[#84f800] bg-[#84f800]"
                              : "border-zinc-600 bg-transparent"
                          }`}
                        >
                          {isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-black" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Nome */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="ratza-name"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-300"
                >
                  Nome completo <span className="text-[#84f800]">*</span>
                </label>
                <input
                  id="ratza-name"
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 text-sm text-white placeholder-zinc-500 backdrop-blur-sm transition-all focus:border-[#84f800] focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#84f800]/30"
                />
              </div>

              {/* Grid: WhatsApp + E-mail */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="ratza-phone"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    WhatsApp com DDD <span className="text-[#84f800]">*</span>
                  </label>
                  <input
                    id="ratza-phone"
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 text-sm text-white placeholder-zinc-500 backdrop-blur-sm transition-all focus:border-[#84f800] focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#84f800]/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="ratza-email"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    E-mail <span className="text-[#84f800]">*</span>
                  </label>
                  <input
                    id="ratza-email"
                    type="email"
                    required
                    placeholder="seuemail@exemplo.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-3.5 text-sm text-white placeholder-zinc-500 backdrop-blur-sm transition-all focus:border-[#84f800] focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#84f800]/30"
                  />
                </div>
              </div>

              {/* Campo de texto com limite de caracteres */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ratza-message"
                    className="text-xs font-semibold uppercase tracking-wider text-zinc-300"
                  >
                    Mensagem{" "}
                    <span className="font-normal normal-case text-zinc-400">
                      (opcional)
                    </span>
                  </label>
                  <span
                    aria-live="polite"
                    className={`font-mono text-xs ${
                      formData.message.length >= MAX_MESSAGE_LENGTH
                        ? "text-amber-400"
                        : "text-zinc-400"
                    }`}
                  >
                    {formData.message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="ratza-message"
                  rows={3}
                  maxLength={MAX_MESSAGE_LENGTH}
                  placeholder={
                    formData.customerType === "atacado"
                      ? "Conte sobre sua loja, cidade ou quantidade estimada..."
                      : "Deixe sua dúvida ou conte como pretende usar sua Ratza..."
                  }
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value.slice(0, MAX_MESSAGE_LENGTH),
                    }))
                  }
                  className="w-full resize-none rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-3 text-sm text-white placeholder-zinc-500 backdrop-blur-sm transition-all focus:border-[#84f800] focus:bg-black focus:outline-none focus:ring-2 focus:ring-[#84f800]/30"
                />
              </div>

              {/* Consentimento (checkbox inicialmente desmarcado) */}
              <label
                htmlFor="ratza-consent"
                className="flex cursor-pointer items-start gap-3 rounded-2xl border border-zinc-800/80 bg-black/50 p-3.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
              >
                <input
                  id="ratza-consent"
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      consent: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-zinc-600 bg-black accent-[#84f800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800]"
                />
                <span>
                  Li e concordo com a{" "}
                  <Link
                    href="/privacidade"
                    className="font-semibold text-[#84f800] underline underline-offset-4 hover:text-[#97ff1e]"
                  >
                    Política de Privacidade
                  </Link>{" "}
                  e autorizo o contato da Ratza sobre a lista de espera.
                </span>
              </label>

              {status === "error" && (
                <p role="alert" className="text-xs text-rose-400">
                  {errorMessage}
                </p>
              )}

              {discountValue && (
                <p className="text-center text-xs font-semibold text-[#84f800]">
                  Desconto da lista de espera: {discountValue}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#84f800] py-4 text-sm font-bold text-black shadow-[0_0_25px_rgba(132,248,0,0.5)] transition-all duration-300 hover:scale-[1.01] hover:bg-[#97ff1e] hover:shadow-[0_0_35px_rgba(132,248,0,0.7)] active:scale-[0.99] disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] focus-visible:ring-offset-2 sm:text-base"
              >
                {status === "loading" ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 animate-spin text-black"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    <span>Enviando dados...</span>
                  </span>
                ) : (
                  <span>
                    {discountValue
                      ? "Quero meu desconto"
                      : "Entrar na lista de espera"}
                  </span>
                )}
              </button>
            </form>
          )}

          {/* Direct Contact Buttons Row (ícones corrigidos com fill-current) */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-8 sm:flex-row">
            <span className="text-xs font-medium text-zinc-300 sm:text-sm">
              Prefere falar direto com a Ratza?
            </span>

            <div className="flex w-full items-center gap-3 sm:w-auto">
              {/* WhatsApp Button */}
              <a
                href={RATZA_DATA.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#84f800]/80 bg-black/60 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#84f800]/15 hover:text-[#84f800] hover:shadow-[0_0_15px_rgba(132,248,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] sm:flex-initial"
                aria-label="Falar no WhatsApp com a Ratza"
              >
                <svg
                  className="h-4 w-4 shrink-0 fill-current text-[#84f800]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>WhatsApp</span>
              </a>

              {/* Instagram Button (@ratzamotos) */}
              <a
                href={RATZA_DATA.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-all hover:border-[#84f800]/70 hover:text-[#84f800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] sm:flex-initial"
                aria-label={`Seguir ${RATZA_DATA.contact.instagramHandle} no Instagram`}
              >
                <svg
                  className="h-4 w-4 shrink-0 fill-current text-zinc-200"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>{RATZA_DATA.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé com dados confirmados + Política de Privacidade (itens vazios ocultos) */}
        <footer className="mt-12 border-t border-zinc-900 pt-8 text-center text-xs text-zinc-400">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {RATZA_DATA.contact.cnpj && (
              <span>CNPJ: {RATZA_DATA.contact.cnpj}</span>
            )}
            {RATZA_DATA.contact.cityState && (
              <span>{RATZA_DATA.contact.cityState}</span>
            )}
            <a
              href={RATZA_DATA.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#84f800]"
            >
              WhatsApp: {RATZA_DATA.contact.whatsappDisplay}
            </a>
            {RATZA_DATA.contact.email && (
              <a
                href={`mailto:${RATZA_DATA.contact.email}`}
                className="transition-colors hover:text-[#84f800]"
              >
                {RATZA_DATA.contact.email}
              </a>
            )}
            <a
              href={RATZA_DATA.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#84f800]"
            >
              Instagram: {RATZA_DATA.contact.instagramHandle}
            </a>
            <Link
              href="/privacidade"
              className="font-medium text-zinc-300 underline decoration-[#84f800]/60 underline-offset-4 transition-colors hover:text-[#84f800]"
            >
              Política de Privacidade
            </Link>
          </div>
          <p className="mt-4 text-zinc-500">
            © 2026 Ratza Mobilidade Elétrica. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </section>
  );
}
