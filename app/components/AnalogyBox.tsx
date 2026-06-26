import { Zap } from "lucide-react";

interface AnalogyBoxProps {
  analogy: string;
}

export default function AnalogyBox({ analogy }: AnalogyBoxProps) {
  return (
    <div className="relative overflow-hidden bg-zinc-900/90 border border-zinc-800 rounded-lg p-4 pl-6 shadow-md transition-all duration-300 hover:border-brand-orange/40 group">
      {/* Heavy Machinery Style Warning Stripes Accent */}
      <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-zinc-800 flex flex-col justify-around overflow-hidden">
        <div className="h-4 w-full bg-brand-orange -skew-y-12 transform origin-top-left group-hover:bg-brand-orange-hover transition-colors" />
        <div className="h-4 w-full bg-zinc-950" />
        <div className="h-4 w-full bg-brand-orange -skew-y-12 transform origin-top-left group-hover:bg-brand-orange-hover transition-colors" />
        <div className="h-4 w-full bg-zinc-950" />
        <div className="h-4 w-full bg-brand-orange -skew-y-12 transform origin-top-left group-hover:bg-brand-orange-hover transition-colors" />
        <div className="h-4 w-full bg-zinc-950" />
        <div className="h-4 w-full bg-brand-orange -skew-y-12 transform origin-top-left group-hover:bg-brand-orange-hover transition-colors" />
      </div>

      <div className="flex items-start gap-3">
        <div className="bg-brand-orange/10 p-2 rounded border border-brand-orange/20 text-brand-orange shrink-0">
          <Zap className="w-4 h-4" />
        </div>
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mb-1 font-orbitron">
            HUMAN-SCALE ANALOGY
          </h4>
          <p className="text-sm font-medium text-zinc-300 leading-relaxed group-hover:text-zinc-100 transition-colors">
            {analogy}
          </p>
        </div>
      </div>
    </div>
  );
}
