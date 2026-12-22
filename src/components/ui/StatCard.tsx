import React from "react";
import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color?: "primary" | "danger" | "brand" | "teal" | "amber" | "rose" | "blue" | "purple" | string;
  badge?: string;
  onClick?: () => void;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = "primary",
  badge,
  onClick,
}: StatCardProps) {
  const colorStyles: Record<string, { iconBg: string; accent: string }> = {
    primary: {
      iconBg: "bg-mint-50 text-forest-800 border-mint-100",
      accent: "hover:border-mint-300",
    },
    brand: {
      iconBg: "bg-mint-50 text-forest-800 border-mint-100",
      accent: "hover:border-mint-300",
    },
    teal: {
      iconBg: "bg-teal-50 text-teal-800 border-teal-100",
      accent: "hover:border-teal-300",
    },
    amber: {
      iconBg: "bg-amber-50 text-amber-800 border-amber-100",
      accent: "hover:border-amber-300",
    },
    blue: {
      iconBg: "bg-sky-50 text-sky-800 border-sky-100",
      accent: "hover:border-sky-300",
    },
    purple: {
      iconBg: "bg-purple-50 text-purple-800 border-purple-100",
      accent: "hover:border-purple-300",
    },
    danger: {
      iconBg: "bg-rose-50 text-rose-700 border-rose-100",
      accent: "hover:border-rose-300",
    },
    rose: {
      iconBg: "bg-rose-50 text-rose-700 border-rose-100",
      accent: "hover:border-rose-300",
    },
  };

  const currentStyle = colorStyles[color] || colorStyles.primary;

  return (
    <div
      onClick={onClick}
      className={cn(
        "glass-card rounded-2xl p-3.5 transition-all duration-200",
        onClick && "cursor-pointer glass-card-hover",
        currentStyle.accent
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2.5">
          <div className={cn("p-2 rounded-xl border shrink-0", currentStyle.iconBg)}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7f9f97]">{title}</p>
            <h4 className="text-base sm:text-lg font-extrabold text-forest-950 mt-0.5 tracking-tight">{value}</h4>
          </div>
        </div>

        {badge && (
          <span className="px-2 py-0.5 text-[9px] font-bold rounded-full bg-mint-100 text-forest-900 border border-mint-200">
            {badge}
          </span>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="mt-2 pt-2 border-t border-white/60 flex items-center justify-between text-[10px] text-[#668880]">
          <span>{subtitle}</span>
          {trend && (
            <span
              className={cn(
                "inline-flex items-center font-bold gap-0.5",
                trend.isPositive ? "text-forest-700" : "text-rose-600"
              )}
            >
              {trend.isPositive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {trend.value}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

