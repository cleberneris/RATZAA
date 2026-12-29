import type { Metadata } from "next";
import Link from "next/link";
import { RATZA_DATA } from "@/data/ratzaData";

export const metadata: Metadata = {
  title: "Política de Privacidade | Ratza",
  description:
    "Política de Privacidade da lista de espera da Ratza (versão inicial para revisão).",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-14 text-white selection:bg-[#84f800] selection:text-black md:px-12">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#84f800]/35 bg-zinc-950/80 p-7 backdrop-blur-xl sm:p-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#84f800] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84f800] rounded-sm"
        >
          ← Voltar para a página inicial
        </Link>

        <div className="mt-6 inline-block rounded-full border border-[#84f800]/40 bg-black px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#84f800]">
          Versão inicial para revisão
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Política de Privacidade — Ratza
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300">
          <p>
            Esta página descreve como os dados enviados no formulário da lista
            de espera da <strong className="text-white">Ratza</strong> são
            utilizados durante a etapa de pré-lançamento ({RATZA_DATA.launchYear}).
          </p>

          <section>
            <h2 className="text-base font-bold text-white">
              1. Dados coletados
            </h2>
            <p className="mt-1.5">
              Ao preencher o formulário de cadastro, coletamos seu nome completo,
              número de WhatsApp, endereço de e-mail, tipo de interesse (Varejo
              ou Atacado) e, se desejar, uma mensagem opcional.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              2. Finalidade do uso
            </h2>
            <p className="mt-1.5">
              As informações são usadas exclusivamente para entrar em contato
              sobre o lançamento previsto para {RATZA_DATA.launchYear}, novidades
              da scooter elétrica Ratza e atendimento às dúvidas enviadas por
              você.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-white">
              3. Consentimento e exclusão
            </h2>
            <p className="mt-1.5">
              O envio do formulário exige sua concordância expressa por meio da
              caixa de seleção. Você pode solicitar a atualização ou remoção dos
              seus dados a qualquer momento pelo nosso WhatsApp oficial:{" "}
              <a
                href={RATZA_DATA.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#84f800] underline underline-offset-4"
              >
                {RATZA_DATA.contact.whatsappDisplay}
              </a>
              .
            </p>
          </section>

          {(RATZA_DATA.contact.cnpj ||
            RATZA_DATA.contact.cityState ||
            RATZA_DATA.contact.email) && (
            <section>
              <h2 className="text-base font-bold text-white">
                4. Dados da controladora
              </h2>
              <ul className="mt-1.5 space-y-1">
                {RATZA_DATA.contact.cnpj && (
                  <li>CNPJ: {RATZA_DATA.contact.cnpj}</li>
                )}
                {RATZA_DATA.contact.cityState && (
                  <li>Localidade: {RATZA_DATA.contact.cityState}</li>
                )}
                {RATZA_DATA.contact.email && (
                  <li>E-mail: {RATZA_DATA.contact.email}</li>
                )}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
