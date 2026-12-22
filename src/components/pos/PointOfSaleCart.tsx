"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CreditCard, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useKiFarma } from "@/context/KiFarmaContext";
import { formatKz } from "@/lib/utils";
import { vatRateForMedicine } from "@/lib/invoicing";

export type SaleProduct = {
  medicineId: string;
  pharmacyMedicineId: string;
  name: string;
  dosage: string;
  price: number;
  stock: number;
};
type CartItem = SaleProduct & { quantity: number };
type POSCartContextType = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addProduct: (product: SaleProduct) => void;
  updateQuantity: (medicineId: string, quantity: number) => void;
  removeProduct: (medicineId: string) => void;
  clearCart: () => void;
  checkout: (method: string) => boolean;
};
const POSCartContext = createContext<POSCartContextType | undefined>(undefined);

export function POSCartProvider({ children }: { children: React.ReactNode }) {
  const { activePharmacy, updateMedicineStock, addToast, createInvoice, medicines } = useKiFarma();
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => setItems([]), [activePharmacy?.id]);
  const updateQuantity = (medicineId: string, quantity: number) =>
    setItems((current) =>
      current.flatMap((item) =>
        item.medicineId !== medicineId
          ? [item]
          : quantity <= 0
            ? []
            : [{ ...item, quantity: Math.min(quantity, item.stock) }],
      ),
    );
  const addProduct = (product: SaleProduct) => {
    if (product.stock <= 0) {
      addToast(
        "Sem stock",
        `${product.name} não está disponível para venda.`,
        "warning",
      );
      return;
    }
    setItems((current) => {
      const existing = current.find(
        (item) => item.medicineId === product.medicineId,
      );
      if (!existing) return [...current, { ...product, quantity: 1 }];
      return current.map((item) =>
        item.medicineId === product.medicineId
          ? {
              ...item,
              stock: product.stock,
              price: product.price,
              quantity: Math.min(item.quantity + 1, product.stock),
            }
          : item,
      );
    });
  };
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  );
  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );
  const checkout = (method: string) => {
    if (!activePharmacy || !items.length) return false;
    items.forEach((item) =>
      updateMedicineStock(
        activePharmacy.id,
        item.medicineId,
        "EXIT",
        item.quantity,
        `Venda no balcão — pagamento ${method}`,
      ),
    );
    const invoice = createInvoice({
      type: "FATURA",
      source: "POS",
      status: "PAID",
      customerName: "Consumidor final",
      items: items.map((item) => ({
        medicineId: item.medicineId,
        description: `${item.name} ${item.dosage}`,
        quantity: item.quantity,
        unitPrice: item.price,
        vatRate: vatRateForMedicine(
          medicines.find((medicine) => medicine.id === item.medicineId),
        ),
      })),
      paymentMethod: method as "Multicaixa" | "Dinheiro" | "Transferência" | "Express" | "Unitel",
      notes: `Venda de balcão — ${method}.`,
      amountPaid: subtotal,
    });
    addToast(
      "Venda faturada",
      invoice
        ? `${invoice.code} · ${itemCount} item(ns) por ${formatKz(subtotal)}.`
        : `${itemCount} item(ns) vendidos por ${formatKz(subtotal)}.`,
      "success",
    );
    setItems([]);
    return true;
  };
  return (
    <POSCartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addProduct,
        updateQuantity,
        removeProduct: (id) => updateQuantity(id, 0),
        clearCart: () => setItems([]),
        checkout,
      }}
    >
      {children}
    </POSCartContext.Provider>
  );
}
export function usePOSCart() {
  const context = useContext(POSCartContext);
  if (!context)
    throw new Error("usePOSCart deve ser usado dentro de POSCartProvider");
  return context;
}

export function PointOfSaleCart() {
  const {
    items,
    itemCount,
    subtotal,
    updateQuantity,
    removeProduct,
    clearCart,
    checkout,
  } = usePOSCart();
  const [paymentMethod, setPaymentMethod] = useState("Multicaixa");
  const methods = [
    "Multicaixa",
    "Dinheiro",
    "Transferência",
    "Express",
    "Unitel",
  ];
  return (
    <aside
      className="fixed bottom-0 right-5 top-20 z-20 hidden w-[28vw] max-w-[400px] flex-col overflow-hidden rounded-t-[20px] border border-white/80 border-t-[7px] border-t-forest-900 bg-[rgba(240,251,250,0.82)] shadow-elevated backdrop-blur-xl xl:flex"
      aria-label="Carrinho de venda"
    >
      <div className="flex items-center justify-between border-b border-white/70 bg-white/55 px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e5f0ec] text-[#159b08]">
            <ShoppingCart className="h-5 w-5" />
          </span>
          <h2 className="text-[1.35rem] font-extrabold text-slate-900">
            Carrinho
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wide text-[#8da09a]">
            Itens
          </span>
          <span className="rounded-full bg-[#10233a] px-3 py-1 text-xs font-extrabold text-white">
            {String(itemCount).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
        {items.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <span className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-mint-100/75 text-mint-600">
              <ShoppingCart className="h-6 w-6" />
            </span>
            <p className="font-bold text-forest-950">Carrinho vazio</p>
            <p className="mt-1 max-w-[220px] text-xs text-[#698c84]">
              Adicione medicamentos para iniciar o atendimento.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.medicineId}
              className="rounded-2xl border border-white/80 bg-white/55 px-4 py-3 shadow-subtle backdrop-blur-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-forest-950">
                    {item.name}
                  </p>
                  <p className="mt-1 text-[11px] text-[#698c84]">
                    {formatKz(item.price)} por un. · {item.dosage}
                  </p>
                </div>
                <strong className="whitespace-nowrap font-mono text-sm font-extrabold text-forest-950">
                  {formatKz(item.price * item.quantity)}
                </strong>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center rounded-xl border border-white/80 bg-[#e8f4f0]/80 p-1">
                  <button
                    onClick={() =>
                      updateQuantity(item.medicineId, item.quantity - 1)
                    }
                    className="grid h-6 w-8 place-items-center text-[#698c84] hover:bg-white/80 hover:text-forest-900"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-extrabold text-forest-950">
                    {String(item.quantity).padStart(2, "0")}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.medicineId, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                    className="grid h-6 w-8 place-items-center text-forest-900 hover:bg-white/80 disabled:opacity-30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <button
                  onClick={() => removeProduct(item.medicineId)}
                  className="rounded-lg p-2 text-rose-300 hover:bg-rose-50/70 hover:text-rose-600"
                  aria-label={`Remover ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="space-y-4 border-t border-white/70 bg-white/55 p-4">
        <div className="rounded-[24px] border border-white/80 bg-white/55 px-4 py-3.5 backdrop-blur-sm">
          <div className="flex justify-between text-xs text-[#69758a]">
            <span>Subtotal:</span>
            <span className="font-mono text-[#10233a]">
              {formatKz(subtotal)}
            </span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-[#69758a]">
            <span>Desconto:</span>
            <span className="font-mono text-[#10233a]">Kz 0,00</span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-rose-500">
            <span>IVA (14%):</span>
            <span className="font-mono">Kz 0,00</span>
          </div>
          <div className="mt-4 flex items-end justify-between">
            <span className="text-lg font-extrabold text-[#10233a]">
              Total:
            </span>
            <strong className="font-mono text-2xl font-extrabold text-forest-900">
              {formatKz(subtotal)}
            </strong>
          </div>
        </div>
        <div>
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#4f947d]">
            Método de pagamento
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {methods.map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`flex min-h-[68px] flex-col items-center justify-center rounded-2xl border px-1 text-[8px] font-extrabold uppercase tracking-wide transition ${paymentMethod === method ? "border-forest-900 bg-mint-50/85 text-forest-900" : "border-white/80 bg-white/40 text-[#607088] hover:border-mint-300"}`}
              >
                <span
                  className={`mb-1 grid h-7 w-7 place-items-center rounded-full ${paymentMethod === method ? "bg-[#dcece6] text-forest-900" : "bg-[#eaf0ff]/80 text-[#91a3c0]"}`}
                >
                  <CreditCard className="h-3.5 w-3.5" />
                </span>
                {method === "Transferência" ? "Transf." : method}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={clearCart}
            disabled={!items.length}
            className="rounded-2xl border border-forest-900 bg-white px-3 py-3 text-xs font-extrabold text-forest-900 transition hover:bg-mint-50 disabled:opacity-40"
          >
            Limpar Carrinho
          </button>
          <button
            onClick={() => checkout(paymentMethod)}
            disabled={!items.length}
            className="flex items-center justify-center gap-1.5 rounded-2xl bg-forest-900 px-3 py-3 text-xs font-extrabold text-white shadow-pill transition hover:bg-forest-950 disabled:opacity-40"
          >
            <CreditCard className="h-4 w-4 text-mint-300" />
            Efetuar Compra
          </button>
        </div>
      </div>
    </aside>
  );
}
