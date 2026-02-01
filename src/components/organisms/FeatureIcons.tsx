import { Truck, CreditCard, Headphones, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const features = [
  {
    icon: Truck,
    label: "Express Shipping",
  },
  {
    icon: CreditCard,
    label: "Online Payment",
  },
  {
    icon: Headphones,
    label: "24/7 Support",
  },
  {
    icon: ShieldCheck,
    label: "100% Safe",
  },
];

export default function FeatureIcons({ className }: { className?: string }) {
  return (
    <section className={cn("py-12 border-y border-neutral-200 bg-white", className)}>
      <div className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="flex items-center justify-center w-12 h-12 text-neutral-900">
                <Icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <span className="text-xs font-medium text-neutral-900 tracking-widest uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
