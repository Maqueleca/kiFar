export function CardShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[28px] bg-white/80 backdrop-blur-md shadow-[0_20px_50px_-24px_rgba(3,54,42,0.22)] border border-white/80 ${className}`}
    >
      {children}
    </div>
  );
}

export function NearbyPharmacyCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[250px] ${className}`}>
      <p className="text-[13px] font-medium text-forest-800/50">Farmácia próxima</p>
      <p className="text-[15px] font-semibold mt-3">Farmalife Luanda</p>
      <p className="text-[12px] text-forest-800/50 mt-0.5">Maianga · 1,2 km</p>
      <p className="text-[22px] font-semibold tracking-tight mt-3">2.500 Kz</p>
      <p className="text-[12px] text-mint-600 font-semibold mt-1">Paracetamol 500mg · Disponível</p>
      <button className="mt-5 w-full h-10 rounded-full bg-sage-100 text-[13px] font-medium">
        Reservar
      </button>
    </CardShell>
  );
}

export function CompareCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[260px] ${className}`}>
      <p className="text-[13px] font-medium text-forest-800/50">Comparar preços</p>
      <div className="mt-4 space-y-3 text-[14px]">
        <PriceRow name="Farmalife" value="2.500 Kz" best />
        <PriceRow name="Talatona" value="2.700 Kz" />
        <PriceRow name="Kilamba" value="2.850 Kz" />
      </div>
    </CardShell>
  );
}

function PriceRow({ name, value, best }: { name: string; value: string; best?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-forest-800/55">{name}</span>
      <span className={`font-semibold ${best ? "text-mint-600" : "text-forest-900"}`}>{value}</span>
    </div>
  );
}

export function RecipeCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[230px] ${className}`}>
      <p className="text-[13px] font-medium">Enviar receita médica</p>
      <p className="text-[12px] text-forest-800/50 mt-2">Fotografia ou galeria, de forma segura.</p>
      <button className="mt-6 h-10 px-4 rounded-full bg-forest-900 text-white text-[13px] font-medium">
        Enviar receita
      </button>
    </CardShell>
  );
}

export function HelloCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`px-5 py-4 w-[170px] ${className}`}>
      <p className="text-[13px] text-forest-800/45">Olá,</p>
      <p className="text-[20px] font-semibold tracking-tight">Manuel</p>
    </CardShell>
  );
}

export function ReservationCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[240px] ${className}`}>
      <p className="text-[13px] text-forest-800/50">Reserva</p>
      <p className="text-[18px] font-semibold tracking-tight mt-1 nova-mono">KF-2026-000145</p>
      <p className="text-[12px] text-mint-600 font-semibold mt-2">Pronta para levantamento</p>
      <p className="text-[12px] text-forest-800/45 mt-1">Farmalife · Maianga</p>
    </CardShell>
  );
}

export function SearchCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-4 w-[280px] ${className}`}>
      <div className="h-11 rounded-full bg-sage-50 border border-sage-200 px-4 flex items-center text-[13px] text-forest-800/40">
        Pesquisar medicamento…
      </div>
      <div className="mt-3 space-y-2 text-[13px]">
        <p className="font-medium">Paracetamol 500mg</p>
        <p className="text-forest-800/50">Paracetamol 750mg</p>
        <p className="text-forest-800/50">Paracetamol infantil</p>
      </div>
    </CardShell>
  );
}

export function StockCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[230px] ${className}`}>
      <p className="text-[13px] text-forest-800/50">Stock</p>
      <p className="text-[15px] font-semibold mt-2">Paracetamol 500mg</p>
      <p className="text-[28px] font-semibold tracking-tight mt-1">15 un.</p>
      <p className="text-[12px] text-[#d4611f] font-semibold mt-1">Mínimo: 10 · Stock baixo</p>
    </CardShell>
  );
}

export function PharmacyListCard({ className = "" }: { className?: string }) {
  const rows = [
    ["Farmalife Luanda", "1,2 km", "2.500 Kz"],
    ["Farmácia Talatona", "2,4 km", "2.700 Kz"],
    ["Higiene & Saúde", "3,1 km", "2.650 Kz"],
  ];
  return (
    <CardShell className={`p-4 w-[300px] ${className}`}>
      <p className="text-[12px] font-medium text-forest-800/45 px-1 mb-2">Disponibilidade</p>
      <div className="space-y-2.5">
        {rows.map(([n, d, p]) => (
          <div key={n} className="flex items-center justify-between px-1">
            <div>
              <p className="text-[13px] font-semibold">{n}</p>
              <p className="text-[11px] text-forest-800/45">{d} · Aberta agora</p>
            </div>
            <p className="text-[13px] font-semibold text-mint-600">{p}</p>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

export function DashboardMiniCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-5 w-[250px] ${className}`}>
      <p className="text-[13px] font-medium text-forest-800/50">Hoje na farmácia</p>
      <div className="mt-4 space-y-3 text-[14px]">
        <div className="flex justify-between">
          <span className="text-forest-800/55">Reservas pendentes</span>
          <span className="font-semibold">8</span>
        </div>
        <div className="flex justify-between">
          <span className="text-forest-800/55">Receitas</span>
          <span className="font-semibold">3</span>
        </div>
        <div className="flex justify-between">
          <span className="text-forest-800/55">Stock baixo</span>
          <span className="font-semibold text-[#d4611f]">5</span>
        </div>
      </div>
    </CardShell>
  );
}

export function PrescriptionStatusCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-4 w-[280px] ${className}`}>
      <p className="text-[13px] font-semibold">Receita · Manuel Domingos</p>
      <p className="text-[11px] text-forest-800/40 mt-1">Em análise · Dr. Carlos Kiala</p>
      <div className="mt-3 rounded-2xl bg-sage-50 p-3 text-[12px] leading-relaxed text-forest-800/70">
        A farmácia está a verificar disponibilidade dos medicamentos da receita.
      </div>
    </CardShell>
  );
}

export function ConnectPharmacyCard({ className = "" }: { className?: string }) {
  const items = [
    ["Farmalife Luanda", "Maianga"],
    ["Farmácia Central", "Talatona"],
    ["Higiene & Saúde", "Kilamba"],
    ["Nova Esperança", "Viana"],
  ];
  return (
    <CardShell className={`p-4 w-[280px] ${className}`}>
      <p className="text-[15px] font-semibold mb-3">Farmácias próximas</p>
      <div className="h-9 rounded-full bg-sage-50 px-3 flex items-center text-[12px] text-forest-800/40 mb-3">
        Pesquisar farmácia…
      </div>
      <div className="space-y-2.5">
        {items.map(([name, loc]) => (
          <div key={name}>
            <p className="text-[13px] font-medium">{name}</p>
            <p className="text-[11px] text-forest-800/40">{loc}</p>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

export function ReservationsFilterCard({ className = "" }: { className?: string }) {
  return (
    <CardShell className={`p-4 w-[300px] ${className}`}>
      <p className="text-[15px] font-semibold">Reservas</p>
      <div className="flex gap-2 mt-3 overflow-hidden">
        {["Pendentes", "Confirmadas", "Prontas"].map((t, i) => (
          <span
            key={t}
            className={`text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap ${
              i === 0 ? "bg-forest-900 text-white" : "bg-sage-100 text-forest-800/60"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 space-y-2.5 text-[13px]">
        {[
          ["KF-2026-000145", "Paracetamol", "Pendente"],
          ["KF-2026-000144", "Coartem", "Confirmada"],
          ["KF-2026-000141", "Amoxicilina", "Pronta"],
        ].map(([c, m, s]) => (
          <div key={c} className="flex items-center justify-between">
            <div>
              <p className="font-medium nova-mono text-[12px]">{c}</p>
              <p className="text-[11px] text-forest-800/40">{m}</p>
            </div>
            <p className="text-[11px] font-semibold">{s}</p>
          </div>
        ))}
      </div>
    </CardShell>
  );
}
