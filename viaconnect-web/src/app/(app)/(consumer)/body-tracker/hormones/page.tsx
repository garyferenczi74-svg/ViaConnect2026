/**
 * Prompt 221B: My Biology Hormones section (Male/Female Hormone Report).
 * Mobile-first, 44px targets, no em/en dashes. Education only.
 */

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FlaskConical, Loader2, Upload } from "lucide-react";
import { BackToHubLink } from "@/components/body-tracker/hub/BackToHubLink";
import { RythmHealthLabCard } from "@/components/labs/RythmHealthLabCard";
import type { HormoneReportPayload, HormoneReportResult } from "@/lib/kb/hormones/types";

type Phase =
  | { kind: "loading" }
  | { kind: "needsSex" }
  | { kind: "ready"; report: HormoneReportPayload; track: "male" | "female" }
  | { kind: "error"; message: string };

export default function HormonesPage() {
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [submittingSex, setSubmittingSex] = useState(false);

  const load = useCallback(async () => {
    setPhase({ kind: "loading" });
    try {
      const res = await fetch("/api/hormones/report", { method: "GET" });
      if (res.status === 401) {
        setPhase({ kind: "error", message: "Sign in to view your Hormone Report." });
        return;
      }
      const data = (await res.json()) as HormoneReportResult & { error?: string };
      if (!data.ok) {
        setPhase({
          kind: "error",
          message: data.error ?? "We could not load your Hormone Report.",
        });
        return;
      }
      if (data.needsSex) {
        setPhase({ kind: "needsSex" });
        return;
      }
      if (data.report && data.track) {
        setPhase({ kind: "ready", report: data.report, track: data.track });
        return;
      }
      setPhase({ kind: "error", message: "We could not load your Hormone Report." });
    } catch {
      setPhase({ kind: "error", message: "We could not load your Hormone Report." });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const chooseSex = useCallback(
    async (sex: "male" | "female") => {
      setSubmittingSex(true);
      try {
        const res = await fetch("/api/hormones/report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sex }),
        });
        const data = (await res.json()) as HormoneReportResult & { error?: string };
        if (data.ok && !data.needsSex && data.report && data.track) {
          setPhase({ kind: "ready", report: data.report, track: data.track });
        } else {
          setPhase({
            kind: "error",
            message: data.error ?? "We could not generate your Hormone Report.",
          });
        }
      } catch {
        setPhase({
          kind: "error",
          message: "We could not generate your Hormone Report.",
        });
      } finally {
        setSubmittingSex(false);
      }
    },
    []
  );

  return (
    <div className="relative w-full bg-gradient-to-b from-[#0D1520]/45 via-[#0D1520]/30 to-[#0D1520]/45 px-4 pb-24 pt-4 text-white md:max-w-none md:px-0">
      <BackToHubLink />
      <header className="mt-4 mb-6">
        <p className="text-xs font-medium uppercase tracking-wide text-[#2DA5A0]">
          My Biology
        </p>
        <h1 className="mt-1 flex items-center gap-2 text-2xl font-semibold">
          <FlaskConical className="h-6 w-6 text-[#2DA5A0]" strokeWidth={1.5} />
          Hormones
        </h1>
        <p className="mt-2 text-sm text-white/70">
          Educational Hormone Report mapped to your labs and genetics where available.
        </p>
      </header>

      <div className="mb-6">
        <RythmHealthLabCard />
      </div>

      {phase.kind === "loading" && (
        <div className="flex min-h-[120px] items-center justify-center gap-2 text-white/70">
          <Loader2 className="h-5 w-5 animate-spin" strokeWidth={1.5} />
          Loading report
        </div>
      )}

      {phase.kind === "error" && (
        <div className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
          <p className="text-sm">{phase.message}</p>
          <button
            type="button"
            onClick={() => void load()}
            className="mt-3 inline-flex min-h-[44px] items-center rounded-xl border border-white/20 px-4 text-sm"
          >
            Retry
          </button>
        </div>
      )}

      {phase.kind === "needsSex" && (
        <div className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
          <h2 className="text-lg font-medium">Choose your report track</h2>
          <p className="mt-2 text-sm text-white/80">
            Hormone reports are sex-specific for physiology and reference context.
            We do not guess. Pick the track that matches your biological sex for this
            report.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              disabled={submittingSex}
              onClick={() => void chooseSex("male")}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#2DA5A0] px-4 text-sm font-medium text-[#0B1220] disabled:opacity-50"
            >
              Male Hormone Report
            </button>
            <button
              type="button"
              disabled={submittingSex}
              onClick={() => void chooseSex("female")}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-white/20 px-4 text-sm font-medium disabled:opacity-50"
            >
              Female Hormone Report
            </button>
          </div>
        </div>
      )}

      {phase.kind === "ready" && <ReportView report={phase.report} track={phase.track} />}
    </div>
  );
}

function ReportView({
  report,
  track,
}: {
  report: HormoneReportPayload;
  track: "male" | "female";
}) {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h2 className="text-lg font-medium">
          {track === "male" ? "Male" : "Female"} Hormone Report
        </h2>
        <p className="mt-1 text-xs text-white/80">
          Generated {new Date(report.overview.generated_at).toLocaleString()}
        </p>
        <p className="mt-3 text-sm text-white/80">{report.overview.what_this_is}</p>
        <p className="mt-2 text-sm text-white/80">{report.overview.what_this_is_not}</p>
        <p className="mt-3 text-xs leading-relaxed text-white/80">
          {report.overview.disclaimer}
        </p>
      </section>

      {report.cycle_phase_note && (
        <section className="rounded-2xl border border-[#B75E18]/40 bg-[#1E3054]/25 backdrop-blur-md p-4 text-sm text-white/80">
          {report.cycle_phase_note}
        </section>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:items-start">
      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h3 className="font-medium">Your labs, mapped</h3>
        {report.your_labs_mapped.length === 0 ? (
          <p className="mt-2 text-sm text-white/80">
            No matched hormone markers in your labs yet.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {report.your_labs_mapped.map((m) => (
              <li
                key={`${m.hormone_slug}-${m.lab.biomarker}`}
                className="rounded-lg border border-white/10 p-3 text-sm"
              >
                <div className="font-medium">{m.display_name}</div>
                <div className="mt-1 text-white/80">
                  Value: {m.lab.value ?? "UNKNOWN"} {m.lab.unit ?? ""}
                </div>
                {m.lab_reference ? (
                  <div className="mt-1 text-xs text-white/80">
                    Lab reference range: {m.lab_reference.low ?? "UNKNOWN"} to{" "}
                    {m.lab_reference.high ?? "UNKNOWN"} (from your upload)
                  </div>
                ) : (
                  <div className="mt-1 text-xs text-white/80">
                    Lab reference range not present on this upload.
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {report.labs_not_present.length > 0 && (
          <div className="mt-4">
            <p className="text-sm text-white/80">Not in your labs yet</p>
            <ul className="mt-2 space-y-1 text-sm text-white/80">
              {report.labs_not_present.slice(0, 12).map((n) => (
                <li key={n.hormone_slug}>{n.display_name}</li>
              ))}
            </ul>
            <Link
              href="/lab-results"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 px-4 text-sm"
            >
              <Upload className="h-4 w-4" strokeWidth={1.5} />
              Upload Labs
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-medium">HormoneIQ results</h3>
          <Link
            href={report.hormoneiq_crossref.genetics_href}
            className="inline-flex min-h-[44px] items-center text-sm text-[#2DA5A0]"
          >
            Open My Genetics
          </Link>
        </div>
        <p className="mt-1 text-xs text-white/80">
          GeneX360 HormoneIQ panel cross-referenced with your labs. Educational
          only.
        </p>
        <p className="mt-2 text-sm text-white/80">
          SNPs {report.hormoneiq_crossref.summary.snp_count} of{" "}
          {report.hormoneiq_crossref.summary.snp_total}
          {" · "}
          Lab analytes matched {report.hormoneiq_crossref.summary.lab_matched_count}{" "}
          of {report.hormoneiq_crossref.summary.lab_total}
        </p>

        {!report.hormoneiq_crossref.summary.has_any_data ? (
          <p className="mt-3 text-sm text-white/80">
            No HormoneIQ results or matched hormone lab analytes yet. Upload a
            HormoneIQ or DNA file in My Genetics, and hormone labs via Upload Labs.
          </p>
        ) : (
          <>
            {report.hormoneiq_crossref.snp_results.length > 0 && (
              <ul className="mt-3 space-y-3">
                {report.hormoneiq_crossref.snp_results.map((snp) => (
                  <li
                    key={`${snp.gene}-${snp.rsid}`}
                    className="rounded-lg border border-white/10 p-3 text-sm"
                  >
                    <div className="font-medium">
                      {snp.gene}{" "}
                      <span className="text-white/80">{snp.rsid}</span>
                      {snp.is_sample ? (
                        <span className="ml-2 text-xs text-[#B75E18]">sample</span>
                      ) : null}
                    </div>
                    <div className="mt-1 text-white/80">
                      Genotype: {snp.genotype ?? "UNKNOWN"}
                      {snp.genotype_label ? ` (${snp.genotype_label})` : ""}
                      {snp.severity ? ` · severity ${snp.severity}` : ""}
                    </div>
                    {snp.pathway ? (
                      <div className="mt-1 text-xs text-white/80">
                        Pathway: {snp.pathway}
                      </div>
                    ) : null}
                    {snp.genotype_interpretation ? (
                      <p className="mt-2 text-white/80">{snp.genotype_interpretation}</p>
                    ) : null}
                    {snp.related_labs_found.length > 0 ? (
                      <div className="mt-2 text-xs text-white/80">
                        Related labs found:{" "}
                        {snp.related_labs_found
                          .map(
                            (l) =>
                              `${l.biomarker}${l.value != null ? ` ${l.value}${l.unit ? ` ${l.unit}` : ""}` : ""}`,
                          )
                          .join("; ")}
                      </div>
                    ) : (
                      <div className="mt-2 text-xs text-white/80">
                        Related HormoneIQ analytes not in your labs yet:{" "}
                        {snp.related_lab_analytes.join(", ")}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {report.hormoneiq_crossref.snps_missing.length > 0 && (
              <p className="mt-3 text-xs text-white/80">
                HormoneIQ SNPs not in your results yet:{" "}
                {report.hormoneiq_crossref.snps_missing.join(", ")}
              </p>
            )}

            {report.hormoneiq_crossref.summary.lab_matched_count > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-white/80">
                  HormoneIQ lab analytes in your uploads
                </p>
                <ul className="mt-2 space-y-1 text-sm text-white/80">
                  {report.hormoneiq_crossref.lab_analyte_coverage
                    .filter((c) => c.status === "matched" && c.matched_lab)
                    .slice(0, 12)
                    .map((c) => (
                      <li key={c.analyte}>
                        {c.analyte}: {c.matched_lab!.value ?? "UNKNOWN"}{" "}
                        {c.matched_lab!.unit ?? ""}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </>
        )}
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h3 className="font-medium">Your genetics context</h3>
        {report.genetics_context.length === 0 ? (
          <p className="mt-2 text-sm text-white/80">
            No consumer-safe hormonal genetic associations available yet.
          </p>
        ) : (
          <ul className="mt-2 space-y-2 text-sm">
            {report.genetics_context.map((g) => (
              <li key={g.rsid}>
                <span className="font-medium">{g.rsid}</span>: {g.summary}
                {g.evidence_grade ? ` (grade ${g.evidence_grade})` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h3 className="font-medium">Education track</h3>
        {report.education_track.length === 0 ? (
          <p className="mt-2 text-sm text-white/80">
            Hormone education entries are awaiting Marshall consumer_safe review
            (flagship drafts remain blocked on consumer surfaces).
          </p>
        ) : (
          <ul className="mt-2 space-y-3 text-sm">
            {report.education_track.map((e) => (
              <li key={e.hormone_slug}>
                <div className="font-medium">{e.display_name}</div>
                <p className="mt-1 text-white/80">{e.sex_block}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h3 className="font-medium">Influences you control</h3>
        <ul className="mt-2 space-y-2 text-sm text-white/80">
          {report.influences_you_control.map((i) => (
            <li key={i.factor}>
              <span className="font-medium capitalize text-white">{i.factor}</span>
              {i.personalized ? " (from your data): " : ": "}
              {i.note}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-white/[0.08] bg-[#1E3054]/25 backdrop-blur-md p-4">
        <h3 className="font-medium">Talk to your practitioner</h3>
        <p className="mt-2 text-sm text-white/80">
          {report.talk_to_your_practitioner.pathway}
        </p>
        <p className="mt-2 text-sm text-white/80">
          {report.talk_to_your_practitioner.therapy_note}
        </p>
      </section>
      </div>
    </div>
  );
}
