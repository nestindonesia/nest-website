import { CopyButton } from "@/components/product/copy-button";
import { contact } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * A "see the format" link that expands into the email template, for
 * visitors whose mailto: link does not open an email app.
 */
export function EmailFormat({
  label,
  subject,
  template,
  className,
}: {
  label: string;
  subject: string;
  template: string;
  className?: string;
}) {
  return (
    <details className={cn("group text-sm", className)}>
      <summary className="cursor-pointer list-none font-semibold text-terracotta-50 underline underline-offset-4 hover:text-white [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Lihat {label}</span>
        <span className="hidden group-open:inline">Tutup {label}</span>
      </summary>
      <div className="glass mt-4 overflow-hidden rounded-2xl text-left">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-5 py-3">
          <p className="text-white/75">
            Kirim ke{" "}
            <span className="font-semibold text-white">{contact.email}</span>{" "}
            dengan subjek &ldquo;{subject}&rdquo;.
          </p>
          <CopyButton
            text={template}
            className="bg-white/15 text-white hover:bg-white/25"
          />
        </div>
        <pre className="max-h-80 overflow-auto px-5 py-4 font-sans leading-relaxed whitespace-pre-wrap text-white/85">
          {template}
        </pre>
      </div>
    </details>
  );
}
