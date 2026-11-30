import { useCallback } from "react";
import type { OrderItem } from "../types";
import { formatCurrency } from "../helpers";

type OrderTotalProps = {
  order: OrderItem[];
  tip: number;
  placeOrder: () => void
};

export default function OrderTotals({ order, tip, placeOrder }: OrderTotalProps) {
  const subTotalAmmount = useCallback(
    () => order.reduce((total, item) => total + item.quantity * item.price, 0),
    [order],
  );

  const tipAmount = useCallback(() => subTotalAmmount() * tip, [tip, order]);
  const totalAmount = useCallback(
    () => subTotalAmmount() + tipAmount(),
    [tip, order],
  );
  return (
    <>
      <div className="space-y-3">
        <h2 className="font-black text-2xl">Totales y Propina:</h2>
        <p>
          SubTotal a Pagar: {""}
          <span className="font-bold">{formatCurrency(subTotalAmmount())}</span>
        </p>
        <p>
          Propina: {""}
          <span className="font-bold">{formatCurrency(tipAmount())}</span>
        </p>
        <p>
          Total a Pagar: {""}
          <span className="font-bold">{formatCurrency(totalAmount())}</span>
        </p>
      </div>

      <button
        className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10 hover:cursor-pointer"
        disabled={totalAmount() === 0}
        onClick={placeOrder}
      >
        Guardar Total
      </button>
    </>
  );
}
