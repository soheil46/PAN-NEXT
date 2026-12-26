PAN Next v4 — Evidence Engine Specification

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor

1. Purpose

The Evidence Engine converts recorded clinical observations into traceable evidence items for candidate diagnoses.

It does not independently diagnose, assign unsupported probabilities, or replace surgeon judgment.

The engine must be deterministic for a fixed input dataset and fixed ruleset version.

2. Inputs

The engine may consume explicitly recorded observations from:

- Patient history
- Physical examination
- Laboratory investigations
- Imaging findings
- Operative records, only at the appropriate clinical stage

Every observation must retain:

- Stable observation ID
- Value and unit
- Status
- Source
- Recorded date
- Clinical stage
- Provenance

An observation with status other than known must not generate positive or negative evidence.

3. Evidence item schema

{
  "evidenceId": "EV-0001",
  "candidateDiagnosisId": "DIAG-0001",
  "observationId": "OBS-0001",
  "direction": "supports | opposes | indeterminate",
  "strength": "not_assigned | low | moderate | high",
  "rationale": "",
  "ruleId": "RULE-0001",
  "rulesetVersion": "0.1.0",
  "source": {
    "type": "history | examination | laboratory | imaging | operative",
    "reference": ""
  },
  "clinicalStage": "preoperative | intraoperative | postoperative"
}

Evidence strength must remain "not_assigned" until a clinically reviewed rule defines a defensible method.

4. Evidence direction

- supports: known observation is consistent with the diagnosis under a cited rule.
- opposes: known observation is inconsistent with the diagnosis under a cited rule.
- indeterminate: known observation cannot reliably support or oppose the diagnosis.

Unknown and not-assessed observations generate data gaps, not evidence.

5. Rules registry

Every executable rule must have:

- Unique rule ID
- Description
- Applicable joint and arthroplasty type
- Required input fields
- Input status requirements
- Testable logic
- Evidence direction
- Rationale
- Source citation
- Publication or guideline date
- Known limitations
- Clinical reviewer and approval status
- Version and effective date

Unapproved draft rules must not drive treatment recommendations.

6. Candidate diagnosis record

Each candidate diagnosis should contain:

- Stable diagnosis ID
- Display name
- Joint/procedure applicability
- Supporting evidence
- Opposing evidence
- Indeterminate evidence
- Missing information
- Ruleset version

Initial status labels:

- under_evaluation
- supported_by_available_evidence
- not_supported_by_available_evidence
- insufficient_information

These labels are not probabilities or definitive diagnoses.

7. Missing data and conflicts

- Missing values must not be imputed as normal.
- Conflicting observations must both be retained.
- Different dates must not be collapsed into one value.
- Later results must not silently overwrite earlier results.
- Malformed values must be rejected or flagged.
- Missing required inputs produce "not_evaluable", not negative.
- Explicit negative findings are distinct from unknown findings.

8. Clinical-stage isolation

Preoperative reasoning may use only information available at the preoperative decision time.

Intraoperative evidence must not rewrite the saved preoperative assessment.

Reports must identify which evidence was available at each decision point.

9. Ranking policy

The first implementation must not claim calibrated diagnostic probability.

Candidate ordering may be displayed only when a transparent, clinically reviewed ranking method exists.

No arbitrary score, count of findings, or unvalidated weighting scheme may be presented as diagnostic confidence.

10. Output contract

For each assessment, the engine returns:

- Candidate diagnoses
- Supporting evidence
- Opposing evidence
- Indeterminate evidence
- Missing data
- Rules not evaluable and reasons
- Conflicts requiring review
- Ruleset version
- Assessment timestamp
- Clinical stage

Every output must be reproducible from stored observations and the ruleset version.

11. Test requirements

Automated tests must verify:

1. Unknown never becomes negative evidence.
2. Not assessed never becomes negative evidence.
3. Explicit negative observations oppose a diagnosis only under a reviewed rule.
4. Missing required inputs produce not_evaluable.
5. Conflicting results remain visible.
6. Evidence provenance is preserved.
7. Intraoperative findings do not alter preoperative outputs.
8. Ruleset changes are visible.
9. No unsupported probability or score is generated.
10. Identical inputs and rulesets produce identical outputs.

12. Safety boundary

The Evidence Engine organizes and explains evidence. It does not autonomously confirm or exclude infection, determine the need for revision, or prescribe treatment.

Clinical criteria and thresholds require separate, sourced, versioned, and clinically approved rule packages.
