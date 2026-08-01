import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({
  quantity,
  onDecrease,
  onIncrease,
}) {
  return (
    <div className="inline-flex items-center rounded-lg border border-soft-beige bg-white">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 1}
        className="flex h-9 w-9 items-center justify-center text-maroon transition hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-30"
        aria-label="Decrease quantity"
      >
        <Minus size={15} />
      </button>

      <span className="min-w-9 text-center text-sm font-bold text-charcoal">
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        className="flex h-9 w-9 items-center justify-center text-maroon transition hover:bg-ivory"
        aria-label="Increase quantity"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}