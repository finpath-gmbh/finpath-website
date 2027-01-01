import { Icon } from "@/components/ui/Icon";
import type { AppChat } from "@/content/customer-pages";
import { cn } from "@/lib/cn";

/** One sample question with the answer of the app and its source or next step. */
export function ChatCard({ chat }: { chat: AppChat }) {
  return (
    <div className="card-s flex h-full flex-col gap-3 p-5 text-sm leading-relaxed">
      <p className="ml-6 self-end rounded-2xl rounded-br-md bg-brand-purple px-4 py-3 text-white">{chat.question}</p>
      <p className="mr-6 self-start rounded-2xl rounded-bl-md bg-brand-mist px-4 py-3">{chat.answer}</p>
      <p
        className={cn(
          "mt-auto flex items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold",
          chat.highlight ? "bg-brand-gold-soft text-brand-ink" : "bg-brand-purple-soft text-brand-purple",
        )}
      >
        <Icon name={chat.footer.icon} className="h-4 w-4 shrink-0" />
        {chat.footer.text}
      </p>
    </div>
  );
}
