"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const EMAIL = "you@example.com";

const fieldClass =
  "flex-1 bg-transparent border-b border-cyan-900 py-1 font-mono text-sm text-cyan-300 crt-glow-cyan placeholder:text-cyan-800 outline-none focus:border-cyan-400 transition-colors";

type Status = "form" | "sending" | "done" | "error";

const outputLines = [
  "NAME .......... OK",
  "E-MAIL ........ OK",
  "MESSAGE ....... RECEIVED",
  "",
  "Your message has been securely transmitted.",
  "We'll be in touch.",
];

const processes = [
  { pid: 2413, cpu: "8.4", mem: "2.1", cmd: "/usr/bin/nginx" },
  { pid: 2837, cpu: "5.7", mem: "1.8", cmd: "/usr/bin/docker" },
  { pid: 3091, cpu: "3.2", mem: "1.3", cmd: "/usr/bin/kubelet" },
  { pid: 3175, cpu: "2.7", mem: "1.1", cmd: "/usr/bin/trivy" },
  { pid: 3720, cpu: "2.3", mem: "1.6", cmd: "/usr/bin/semgrep" },
  { pid: 4182, cpu: "1.9", mem: "0.8", cmd: "/usr/bin/gitleaks" },
  { pid: 4367, cpu: "1.4", mem: "0.6", cmd: "/usr/bin/terraform" },
  { pid: 4521, cpu: "1.1", mem: "0.9", cmd: "/usr/bin/vault" },
  { pid: 4786, cpu: "0.8", mem: "0.7", cmd: "/usr/sbin/sshd" },
  { pid: 5012, cpu: "0.6", mem: "0.8", cmd: "/usr/bin/sshd" },
];

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-cyan-900 bg-black px-3 py-1.5">
      <span className="font-mono text-xs text-cyan-400 crt-glow-cyan">
        {title}
      </span>
      <div className="flex gap-3 font-mono text-xs text-cyan-500">
        <span>_</span>
        <span>×</span>
      </div>
    </div>
  );
}

export default function TerminalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [entered, setEntered] = useState(false);
  const [status, setStatus] = useState<Status>("form");
  const [visibleLines, setVisibleLines] = useState(0);
  const [clock, setClock] = useState("");

  // Mount on client only (createPortal needs document to exist)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Drive the enter animation + body scroll lock + reset on close
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const t = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(t);
    } else {
      document.body.style.overflow = "";
      setEntered(false);
      setStatus("form");
      setVisibleLines(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (status !== "done") return;
    if (visibleLines >= outputLines.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 350);
    return () => clearTimeout(t);
  }, [status, visibleLines]);

  useEffect(() => {
    if (status !== "done") return;
    if (visibleLines < outputLines.length) return;
    const t = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(t);
  }, [status, visibleLines, onClose]);

  if (!mounted || !open) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("subject", "New message from portfolio terminal");

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("done");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 p-3">
      <div
        className={`crt-screen flex h-full w-full flex-col bg-black ${
          entered ? "terminal-enter-active" : "terminal-enter"
        }`}
      >
        <div className="flex items-center justify-between border-b border-cyan-900 px-4 py-2 font-mono text-sm text-cyan-300 crt-glow-cyan">
          <span>
            CPU&nbsp;&nbsp;12.6%&nbsp;&nbsp;|&nbsp;&nbsp;MEM&nbsp;&nbsp;34.2%&nbsp;&nbsp;|&nbsp;&nbsp;NET&nbsp;&nbsp;0.8/1.2G&nbsp;&nbsp;|&nbsp;&nbsp;DISK&nbsp;&nbsp;42.7%
          </span>
          <div className="flex items-center gap-4">
            <span>{clock}</span>
            <button
              onClick={onClose}
              aria-label="Close"
              className="text-cyan-400 hover:text-cyan-200"
            >
              ×
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-3 md:flex-row">
          <div className="flex-1 overflow-hidden rounded border border-cyan-900 md:max-w-[42%]">
            <WindowBar title="htop — processes" />
            <div className="overflow-x-auto p-2">
              <table className="w-full whitespace-nowrap font-mono text-[11px] text-cyan-400 crt-glow-cyan">
                <thead>
                  <tr className="text-cyan-300">
                    <th className="pr-3 text-left">PID</th>
                    <th className="pr-3 text-left">%CPU</th>
                    <th className="pr-3 text-left">%MEM</th>
                    <th className="pr-3 text-left">COMMAND</th>
                  </tr>
                </thead>
                <tbody>
                  {processes.map((p) => (
                    <tr key={p.pid}>
                      <td className="pr-3">{p.pid}</td>
                      <td className="pr-3">{p.cpu}</td>
                      <td className="pr-3">{p.mem}</td>
                      <td className="pr-3">{p.cmd}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <div className="rounded border border-cyan-900">
              <WindowBar title="contact.sh — bash — 80x24" />
              <div className="p-4">
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 font-mono text-sm text-cyan-500">
                      NAME:
                    </span>
                    <input name="name" required className={fieldClass} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 font-mono text-sm text-cyan-500">
                      E-MAIL:
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 font-mono text-sm text-cyan-500">
                      PHONE:
                    </span>
                    <input name="phone" className={fieldClass} />
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="shrink-0 font-mono text-sm text-cyan-500">
                      MESSAGE:
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={3}
                      className={fieldClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-1 self-start font-mono text-sm text-cyan-300 crt-glow-cyan hover:text-cyan-100 disabled:opacity-50"
                  >
                    {status === "sending"
                      ? "./transmitting..."
                      : "[ ./submit.sh ]"}
                  </button>

                  {status === "error" && (
                    <p className="font-mono text-xs text-red-500">
                      TRANSMISSION FAILED — email {EMAIL} directly.
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="flex-1 overflow-hidden rounded border border-cyan-900">
              <WindowBar title="tail -f transmission.log" />
              <div className="p-4">
                {status === "done" ? (
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-cyan-300 crt-glow-cyan">
                    {outputLines.slice(0, visibleLines).join("\n")}
                  </pre>
                ) : (
                  <p className="font-mono text-sm text-cyan-800">
                    awaiting transmission...
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
