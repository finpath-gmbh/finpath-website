import { Icon } from "@/components/ui/Icon";
import { appSampleContracts } from "@/content/customer-pages";

/** Phone mockup: the contract overview of the app, with made-up sample data. */
export function PhoneContracts() {
  return (
    <div className="mx-auto w-full max-w-[21rem] rounded-[2.75rem] bg-brand-ink p-2.5 shadow-2xl">
      <div className="rounded-[2.2rem] bg-brand-paper px-4 pt-6 pb-5">
        <p className="text-sm text-brand-ink/65">Hallo Lea</p>
        <p className="text-xl font-bold tracking-tight">Deine Verträge</p>
        <ul className="mt-4 space-y-2.5">
          {appSampleContracts.map((contract) => (
            <li key={contract.name} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-purple-soft text-brand-purple">
                <Icon name={contract.icon} className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{contract.name}</span>
                <span className="block text-xs text-brand-ink/65">{contract.detail}</span>
              </span>
              <span className="shrink-0 text-xs font-semibold">{contract.price}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-2 rounded-full border border-brand-purple/20 bg-white px-4 py-3 text-sm text-brand-ink/65">
          <Icon name="Sparkles" className="h-4 w-4 text-brand-purple" />
          Frag etwas zu deinen Verträgen
        </div>
      </div>
    </div>
  );
}
