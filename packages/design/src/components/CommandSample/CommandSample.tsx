import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "../../lib/cn.ts";
import { copyText, selectText } from "./clipboard.ts";

type CopyState = "idle" | "copied" | "selected";

const RESET_MS = 2000;

export interface CommandSampleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The command, without the prompt. Only this is copied. */
  command: string;
  /** The prompt shown before the command. Decoration; never copied. */
  prompt?: string;
  /** The copy button's text. */
  copyLabel?: string;
}

/**
 * One command on the code ground with a copy button: the `clusterctl init`
 * line in a getting-started page. When no clipboard is reachable the command
 * is selected instead and the button says so.
 */
export const CommandSample = React.forwardRef<HTMLDivElement, CommandSampleProps>(
  ({ command, prompt = "$", copyLabel = "Copy", className, ...props }, ref) => {
    const code = React.useRef<HTMLElement>(null);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const [state, setState] = React.useState<CopyState>("idle");

    React.useEffect(
      () => () => {
        if (timer.current) clearTimeout(timer.current);
      },
      [],
    );

    const copy = async () => {
      const next: CopyState = (await copyText(command)) ? "copied" : "selected";
      if (next === "selected") selectText(code.current);
      setState(next);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setState("idle"), RESET_MS);
    };

    const copied = state === "copied";
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-base bg-code py-1.5 pr-1.5 pl-4 font-mono text-mono text-code-ink",
          className,
        )}
        {...props}
      >
        {prompt ? (
          <span className="shrink-0 text-code-key select-none" aria-hidden="true">
            {prompt}
          </span>
        ) : null}
        <code ref={code} className="min-w-0 flex-1 overflow-x-auto py-1 whitespace-pre">
          {command}
        </code>
        <button
          type="button"
          onClick={copy}
          aria-label={`${copyLabel} command`}
          data-state={state}
          className={cn(
            "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-sm px-2.5 font-sans text-label transition-colors duration-(--duration-fast) ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line",
            copied ? "bg-status-ready text-status-ink" : "bg-code-bar text-code-ink hover:text-code-key",
          )}
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          {copied ? "Copied" : state === "selected" ? "Selected" : copyLabel}
        </button>
        <span role="status" className="sr-only">
          {copied ? "Command copied" : state === "selected" ? "Command selected; press Ctrl+C to copy it" : ""}
        </span>
      </div>
    );
  },
);
CommandSample.displayName = "CommandSample";
