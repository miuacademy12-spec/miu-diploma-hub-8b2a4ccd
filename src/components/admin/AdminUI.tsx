import type { ReactNode } from "react";

type StatCard = {
  label: string;
  value: string | number;
  icon: any;
  grad: string;
  glow: string;
  sub?: string;
};

export function StatCards({ items }: { items: StatCard[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
      {items.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className="relative bg-white rounded-2xl border border-slate-200 shadow-sm p-4 overflow-hidden hover:shadow-lg transition"
            style={{ boxShadow: `0 8px 24px -12px rgba(${s.glow},0.35)` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-slate-500">{s.label}</div>
                <div className="text-2xl md:text-3xl font-black mt-1" style={{ color: "oklch(0.36 0.18 268)" }}>{s.value}</div>
                {s.sub && <div className="text-[11px] text-slate-500 mt-1">{s.sub}</div>}
              </div>
              <span
                className={`w-11 h-11 rounded-xl grid place-items-center shrink-0 bg-gradient-to-br ${s.grad} shadow-md`}
                style={{ boxShadow: `0 8px 20px -6px rgba(${s.glow},0.7)` }}
              >
                <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
              </span>
            </div>
            <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-10" style={{ background: `rgb(${s.glow})` }} />
          </div>
        );
      })}
    </div>
  );
}

export type PillOption<T extends string | number> = { value: T; label: string; count?: number };

export function PillTabs<T extends string | number>({
  value, onChange, options, allowAll = true, allLabel = "সব",
}: {
  value: T | "";
  onChange: (v: T | "") => void;
  options: PillOption<T>[];
  allowAll?: boolean;
  allLabel?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {allowAll && (
        <button
          onClick={() => onChange("")}
          className={`h-9 px-4 rounded-xl text-sm font-semibold transition ${
            value === ""
              ? "text-white shadow-md"
              : "bg-white border border-slate-200 text-slate-700 hover:border-purple-300"
          }`}
          style={value === "" ? { background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" } : undefined}
        >
          {allLabel}
        </button>
      )}
      {options.map((o) => {
        const active = value === o.value;
        return (
          <button
            key={String(o.value)}
            onClick={() => onChange(o.value)}
            className={`h-9 px-4 rounded-xl text-sm font-semibold transition inline-flex items-center gap-2 ${
              active ? "text-white shadow-md" : "bg-white border border-slate-200 text-slate-700 hover:border-purple-300"
            }`}
            style={active ? { background: "linear-gradient(135deg, oklch(0.6 0.22 258), oklch(0.36 0.18 268))" } : undefined}
          >
            {o.label}
            {typeof o.count === "number" && (
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${active ? "bg-white/25" : "bg-slate-100 text-slate-500"}`}>{o.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SectionLabel({ children, icon: Icon }: { children: ReactNode; icon?: any }) {
  return (
    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {children}
    </div>
  );
}
