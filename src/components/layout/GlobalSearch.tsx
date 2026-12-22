"use client";

import { useMemo, useState } from "react";
import { Building2, FileText, Pill, Search, UserRound, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useKiFarma } from "@/context/KiFarmaContext";

type SearchResult = {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: typeof Pill;
};

const includesTerm = (term: string, ...values: Array<string | number | undefined>) =>
  values.filter(Boolean).join(" ").toLocaleLowerCase().includes(term);

export function GlobalSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const { activePharmacy, medicines, pharmacies, prescriptions, reservations, invoices, users } = useKiFarma();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (term.length < 2) return [];

    const inActivePharmacy = (pharmacyId: string) => isAdmin || pharmacyId === activePharmacy?.id;
    const navigationResults: SearchResult[] = [
      { title: "Dashboard", subtitle: "Página · Visão geral e indicadores", href: isAdmin ? "/admin" : "/pharmacy", icon: Building2, keywords: "início inicio painel resumo métricas indicadores" },
      { title: "Medicamentos", subtitle: "Tabela · Catálogo e produtos", href: isAdmin ? "/admin/medicamentos" : "/pharmacy/medicamentos", icon: Pill, keywords: "catálogo catalogo produtos inventário inventario tabela" },
      { title: "Stock", subtitle: "Tabela · Inventário e movimentos", href: "/pharmacy/stock", icon: Pill, keywords: "inventário inventario reposição reposicao lote validade entradas saídas saidas" },
      { title: "Reservas", subtitle: "Tabela · Pedidos e levantamentos", href: isAdmin ? "/admin/reservas" : "/pharmacy/reservas", icon: FileText, keywords: "pedidos clientes levantamento confirmar" },
      { title: "Receitas Médicas", subtitle: "Tabela · Prescrições recebidas", href: "/pharmacy/receitas", icon: FileText, keywords: "prescrições prescricoes receita médica medica validar aprovação aprovacao" },
      { title: "Clientes", subtitle: "Tabela · Clientes da farmácia", href: "/pharmacy/clientes", icon: UserRound, keywords: "utentes pacientes contactos contatos" },
      { title: "Funcionários", subtitle: "Tabela · Equipa da farmácia", href: "/pharmacy/funcionarios", icon: UserRound, keywords: "equipa colaboradores staff farmacêuticos farmaceuticos atendentes" },
      { title: "Ponto de Venda", subtitle: "Página · Vendas no balcão", href: "/pharmacy/ponto-de-venda", icon: Pill, keywords: "pos venda balcão balcao caixa faturação faturacao" },
      { title: "Faturação", subtitle: "Página · Faturas, recibos e tesouraria", href: "/pharmacy/faturacao", icon: FileText, keywords: "fatura faturação faturacao recibo pró-forma proforma nota crédito credito iva nif série serie" },
      { title: "Relatórios", subtitle: "Página · Vendas e desempenho", href: "/pharmacy/relatorios", icon: FileText, keywords: "relatórios relatorios vendas desempenho estatísticas estatisticas" },
      { title: "Farmácias da Rede", subtitle: "Tabela · Unidades farmacêuticas", href: "/admin/farmacias", icon: Building2, keywords: "rede aprovação aprovacao licenças licencas unidades" },
      { title: "Utilizadores", subtitle: "Tabela · Contas e permissões", href: "/admin/utilizadores", icon: UserRound, keywords: "contas acessos permissões permissoes clientes administradores" },
      { title: "Auditoria & Logs", subtitle: "Tabela · Histórico de atividades", href: "/admin/auditoria", icon: FileText, keywords: "histórico historico atividades ações acoes registos registros" },
      { title: "Configurações", subtitle: "Página · Preferências e dados da unidade", href: isAdmin ? "/admin/configuracoes" : "/pharmacy/configuracoes", icon: Building2, keywords: "definições definicoes perfil sistema" },
    ]
      .filter((page) => includesTerm(term, page.title, page.subtitle, page.keywords))
      .map(({ title, subtitle, href, icon }, index) => ({ id: `page-${index}`, title, subtitle, href, icon }));

    const cardResults: SearchResult[] = [
      ...(isAdmin
        ? [
            { title: "Distribuição Regional", subtitle: "Card · Cobertura por província", href: "/admin", icon: Building2, keywords: "mapa províncias provincias cobertura regional" },
            { title: "Destaques da Rede", subtitle: "Card · Farmácias em destaque", href: "/admin", icon: Building2, keywords: "farmácias farmacias aprovadas pendentes homologação homologacao" },
            { title: "Vendas da Rede Nacional", subtitle: "Card · Volume de vendas", href: "/admin", icon: FileText, keywords: "faturação faturacao volume nacional receita" },
          ]
        : [
            { title: "Distribuição de Produtos", subtitle: "Card · Stock por categoria", href: "/pharmacy", icon: Pill, keywords: "categorias inventário inventario medicamentos" },
            { title: "Produtos Mais Vendidos", subtitle: "Card · Desempenho de vendas", href: "/pharmacy", icon: Pill, keywords: "top vendas procura demanda" },
            { title: "Vendas Totais", subtitle: "Card · Total de vendas", href: "/pharmacy", icon: FileText, keywords: "faturação faturacao receita volume" },
            { title: "Produtos com Stock Regular", subtitle: "Card · Stock acima do mínimo", href: "/pharmacy/stock", icon: Pill, keywords: "segurança seguranca disponíveis disponiveis" },
            { title: "Stock Baixo (Aviso)", subtitle: "Card · Reposição necessária", href: "/pharmacy/stock", icon: Pill, keywords: "alerta reposição reposicao mínimo minimo" },
            { title: "Medicamentos Esgotados", subtitle: "Card · Produtos indisponíveis", href: "/pharmacy/stock", icon: Pill, keywords: "sem stock indisponível indisponivel ruptura" },
            { title: "Faturação Total", subtitle: "Card · Valor liquidado no balcão", href: "/pharmacy/relatorios", icon: FileText, keywords: "vendas receita dinheiro kz" },
            { title: "Reservas Concluídas", subtitle: "Card · Levantamentos realizados", href: "/pharmacy/relatorios", icon: FileText, keywords: "clientes pedidos finalizados" },
            { title: "Ticket Médio", subtitle: "Card · Média por reserva", href: "/pharmacy/relatorios", icon: FileText, keywords: "valor médio medio vendas" },
            { title: "Taxa de Conversão", subtitle: "Card · Reservas finalizadas com sucesso", href: "/pharmacy/relatorios", icon: FileText, keywords: "conversao conversão desempenho" },
            { title: "Evolução Diária de Vendas", subtitle: "Card · Gráfico de faturação", href: "/pharmacy/relatorios", icon: FileText, keywords: "gráfico grafico diária diaria histórico historico" },
            { title: "Mais Vendidos", subtitle: "Card · Produtos com maior saída", href: "/pharmacy/relatorios", icon: Pill, keywords: "ranking top procura" },
          ]),
    ]
      .filter((card) => includesTerm(term, card.title, card.subtitle, card.keywords))
      .map(({ title, subtitle, href, icon }, index) => ({ id: `card-${index}`, title, subtitle, href, icon }));

    const medicineResults: SearchResult[] = medicines
      .filter((medicine) => includesTerm(term, medicine.name, medicine.activeIngredient, medicine.dosage, medicine.pharmaceuticalForm, medicine.manufacturer, medicine.category, medicine.description, medicine.warnings))
      .slice(0, 4)
      .map((medicine) => ({
        id: `medicine-${medicine.id}`,
        title: medicine.name,
        subtitle: `${medicine.activeIngredient} · ${medicine.dosage}`,
        href: isAdmin ? "/admin/medicamentos" : "/pharmacy/medicamentos",
        icon: Pill,
      }));
    const reservationResults: SearchResult[] = reservations
      .filter((reservation) => inActivePharmacy(reservation.pharmacyId) && includesTerm(term, reservation.code, reservation.customerName, reservation.customerPhone, reservation.customerEmail, reservation.pharmacyName, reservation.status, reservation.notes, ...reservation.items.flatMap((item) => [item.medicineName, item.dosage])))
      .slice(0, 3)
      .map((reservation) => ({
        id: `reservation-${reservation.id}`,
        title: reservation.code,
        subtitle: `Reserva · ${reservation.customerName}`,
        href: isAdmin ? "/admin/reservas" : "/pharmacy/reservas",
        icon: FileText,
      }));
    const prescriptionResults: SearchResult[] = prescriptions
      .filter((prescription) => inActivePharmacy(prescription.pharmacyId) && includesTerm(term, prescription.code, prescription.customerName, prescription.customerPhone, prescription.pharmacyName, prescription.status, prescription.fileName, prescription.patientNotes, prescription.pharmacistNotes, ...((prescription.approvedMedicines || []).flatMap((medicine) => [medicine.name, medicine.dosage]))))
      .slice(0, 3)
      .map((prescription) => ({
        id: `prescription-${prescription.id}`,
        title: prescription.code,
        subtitle: `Receita · ${prescription.customerName}`,
        href: "/pharmacy/receitas",
        icon: FileText,
      }));
    const invoiceResults: SearchResult[] = invoices
      .filter((invoice) => inActivePharmacy(invoice.pharmacyId) && includesTerm(term, invoice.code, invoice.customerName, invoice.customerNif, invoice.customerPhone, invoice.notes, invoice.type, invoice.status))
      .slice(0, 3)
      .map((invoice) => ({
        id: `invoice-${invoice.id}`,
        title: invoice.code,
        subtitle: `Faturação · ${invoice.customerName}`,
        href: "/pharmacy/faturacao",
        icon: FileText,
      }));
    const userResults: SearchResult[] = users
      .filter((user) => includesTerm(term, user.name, user.email, user.phone, user.role, user.status))
      .slice(0, 3)
      .map((user) => ({
        id: `user-${user.id}`,
        title: user.name,
        subtitle: user.role === "CLIENT" ? "Cliente" : "Utilizador",
        href: isAdmin ? "/admin/utilizadores" : "/pharmacy/clientes",
        icon: UserRound,
      }));
    const pharmacyResults: SearchResult[] = pharmacies
      .filter((pharmacy) => includesTerm(term, pharmacy.name, pharmacy.province, pharmacy.municipality, pharmacy.address, pharmacy.nif, pharmacy.phone, pharmacy.email, pharmacy.description, pharmacy.licenseNumber, pharmacy.status, pharmacy.openingHours))
      .slice(0, 3)
      .map((pharmacy) => ({
        id: `pharmacy-${pharmacy.id}`,
        title: pharmacy.name,
        subtitle: `${pharmacy.municipality}, ${pharmacy.province}`,
        href: isAdmin ? "/admin/farmacias" : "/pharmacy/configuracoes",
        icon: Building2,
      }));

    return [...navigationResults, ...cardResults, ...medicineResults, ...reservationResults, ...prescriptionResults, ...invoiceResults, ...userResults, ...pharmacyResults].slice(0, 10);
  }, [activePharmacy?.id, invoices, isAdmin, medicines, pharmacies, prescriptions, query, reservations, users]);

  const selectResult = (result: SearchResult) => {
    setQuery("");
    setIsOpen(false);
    router.push(result.href);
  };

  return (
    <div className="relative w-full max-w-xs sm:max-w-sm">
      <Search className="pointer-events-none absolute inset-y-0 left-0 my-auto ml-3.5 h-3.5 w-3.5 text-slate-400" />
      <input
        type="search"
        value={query}
        onFocus={() => setIsOpen(true)}
        onChange={(event) => {
          setQuery(event.target.value);
          setActiveIndex(0);
          setIsOpen(true);
        }}
        onKeyDown={(event) => {
          if (!results.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((index) => (index + 1) % results.length);
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((index) => (index - 1 + results.length) % results.length);
          }
          if (event.key === "Enter") selectResult(results[activeIndex]);
          if (event.key === "Escape") setIsOpen(false);
        }}
        placeholder="Pesquisar em todo o sistema..."
        className="glass-input w-full rounded-full py-2 pl-9 pr-8 text-xs text-forest-950 placeholder-[#799b92] shadow-xs transition-all focus:outline-none focus:ring-1 focus:ring-forest-900/20"
        aria-label="Pesquisa global"
      />
      {query && (
        <button type="button" onClick={() => setQuery("")} className="absolute inset-y-0 right-0 mr-2.5 flex items-center text-slate-400 hover:text-forest-900" aria-label="Limpar pesquisa">
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {isOpen && query.trim().length >= 2 && (
        <div className="glass-card absolute left-0 z-50 mt-2 w-full min-w-72 rounded-2xl border border-white/90 p-1.5 shadow-elevated animate-scale-up">
          {results.length ? (
            <>
              <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#86a79e]">Resultados</p>
              {results.map((result, index) => {
                const Icon = result.icon;
                return (
                  <button key={result.id} type="button" onMouseDown={() => selectResult(result)} className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${activeIndex === index ? "bg-[#edf5f2]" : "hover:bg-[#f6faf8]"}`}>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-mint-100 text-forest-900"><Icon className="h-3.5 w-3.5" /></span>
                    <span className="min-w-0"><span className="block truncate text-xs font-bold text-forest-950">{result.title}</span><span className="block truncate text-[10px] text-[#648880]">{result.subtitle}</span></span>
                  </button>
                );
              })}
            </>
          ) : (
            <p className="px-2.5 py-4 text-center text-xs text-[#648880]">Nenhum resultado encontrado.</p>
          )}
        </div>
      )}
    </div>
  );
}
