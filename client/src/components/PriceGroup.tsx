import type { LucideIcon } from "lucide-react";

type PriceItem = { title: string; price: string; desc: string; type: string };

export default function PriceGroup({ label, items, unit, onSelect, Arrow }: {
  label: string;
  items: readonly PriceItem[];
  unit: string;
  onSelect: (title: string) => void;
  Arrow: LucideIcon;
}) {
  return <div className="price-group">
    <div className="price-group-title"><span>{label}</span><i/>{String(items.length).padStart(2, "0")}</div>
    <div className="price-list">{items.map((item, index) => <button className="price-row" key={item.title} type="button" onClick={() => onSelect(item.title)}>
      <span className="price-row-index">0{index + 1}</span>
      <span className="price-row-copy"><strong>{item.title}</strong><small>{item.desc}</small></span>
      <span className="price-value"><small>{unit}</small>{item.price}</span>
      <span className="price-arrow"><Arrow size={15}/></span>
    </button>)}</div>
  </div>;
}
