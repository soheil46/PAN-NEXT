PAN Next v4 — Clinical Decision Gates

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Workflow specification; clinical thresholds require source validation and approval.

1. Purpose

Clinical Decision Gates are structured checkpoints within the diagnostic workflow.

Their purpose is to prevent the system from progressing to an unsupported clinical conclusion when essential information is missing, conflicting, or requires surgeon review.

A gate is a workflow control, not an independent diagnosis or treatment recommendation.

2. Core principles

- Every gate must have a defined activation condition.
- Every activation must have an explicit explanation.
- Missing information must never be interpreted as a negative finding.
- Unknown, not assessed, negative, and not applicable must remain distinct.
- A gate must not silently convert uncertainty into a clinical conclusion.
- The surgeon retains final decision authority.
- No numerical thresholds or diagnostic criteria may be introduced without an approved evidence source.
- All gate activations and resolutions must be recorded.

3. Gate status model

Each gate must have one of the following statuses:

- NOT_TRIGGERED: No activation condition has been identified.
- ACTIVE: A defined condition requires attention.
- BLOCKED: Required information or review is unavailable.
- RESOLVED: The required assessment has been completed.
- DEFERRED: The surgeon has explicitly deferred the issue.
- NOT_APPLICABLE: The gate does not apply to this clinical episode.

A deferred gate must remain visible in the clinical record.

4. Standard gate structure

Every gate must contain:

1. Gate ID
2. Gate name
3. Applicable joint and procedure
4. Activation conditions
5. Triggering clinical observations
6. Missing or conflicting information
7. Required next action
8. Evidence references
9. Responsible reviewer
10. Current status
11. Resolution record
12. Timestamp and rule version

5. Gate categories

Gate 01 — Initial Data Sufficiency

Purpose: Determine whether sufficient information exists to begin structured diagnostic assessment.

Potential triggers:

- Joint or procedure not identified.
- Essential clinical timeline unavailable.
- Major symptom information missing.
- Relevant examination not documented.
- Available investigations not reviewed.

System behavior:

- Identify missing information explicitly.
- Continue with non-dependent assessments where safe.
- Prevent unsupported conclusions that depend on unavailable data.

Gate 02 — Urgent Clinical Concern

Purpose: Identify findings that may require prompt clinical assessment.

Potential triggers include documented concerns regarding:

- Possible acute infection.
- Suspected periprosthetic fracture.
- Acute dislocation or major instability.
- Neurovascular compromise.
- Other potentially urgent postoperative complications.

System behavior:

- Display the specific triggering observation.
- Explain why prompt assessment may be necessary.
- Do not delay urgent clinical review while collecting routine diagnostic data.
- Do not independently assign emergency status without approved clinical rules.

Gate 03 — Infection Assessment

Purpose: Ensure that possible periprosthetic joint infection is appropriately evaluated before an aseptic explanation is accepted.

Potential triggers:

- Clinical suspicion of infection.
- Relevant laboratory abnormalities.
- Wound-related concerns.
- Imaging or clinical findings raising suspicion.
- Conflicting evidence concerning infection.

System behavior:

- Activate the infection assessment pathway.
- Display supporting and opposing evidence separately.
- Identify missing infection-related information.
- Prevent an unsupported declaration that infection has been excluded.
- Keep infection assessment separate from mechanical diagnosis.

Gate 04 — Aspiration Decision

Purpose: Control the workflow before synovial fluid investigations are entered or interpreted.

Required sequence:

1. Establish whether aspiration has been considered.
2. Record the clinical rationale.
3. Record whether aspiration was performed.
4. If performed, document the procedure date and relevant details.
5. Record whether fluid was obtained.
6. Only then enable entry and interpretation of synovial fluid results.

Possible aspiration states:

- NOT_ASSESSED
- NOT_INDICATED
- INDICATED
- PERFORMED_FLUID_OBTAINED
- PERFORMED_DRY_TAP
- DEFERRED
- NOT_APPLICABLE

Important rules:

- Dry tap must never be treated as a negative infection test.
- No synovial fluid result may be inferred when no sample exists.
- A decision not to aspirate must have a documented rationale.
- The indication for aspiration must not be determined by an invented universal threshold.

Gate 05 — Mechanical Failure Assessment

Purpose: Ensure that potential mechanical causes are evaluated using joint-specific evidence.

Potential triggers:

- Suspected component loosening.
- Malposition or malalignment.
- Instability.
- Implant wear or failure.
- Periprosthetic fracture.
- Osteolysis.
- Joint-specific mechanical complications.

System behavior:

- Identify the relevant joint-specific diagnostic candidates.
- Link each candidate to available supporting and opposing findings.
- Identify missing imaging or examination information.
- Avoid confirming mechanical failure based on an isolated nonspecific finding.

Gate 06 — Extra-articular Source Assessment

Purpose: Avoid attributing all pain to the prosthetic joint.

Potential triggers:

- Symptoms suggesting referred spinal pain.
- Adjacent joint pathology.
- Peripheral nerve symptoms.
- Vascular or other extra-articular concerns.
- Clinical findings inconsistent with an intra-articular explanation.

System behavior:

- Display relevant extra-articular candidates.
- Identify whether appropriate examination or investigation is missing.
- Keep these candidates separate from prosthesis-related diagnoses.

Gate 07 — Conflicting Evidence

Purpose: Identify incompatible or contradictory findings.

Examples:

- Clinical suspicion of infection with non-supportive available tests.
- Symptoms suggesting loosening without convincing imaging evidence.
- Different investigations suggesting different explanations.
- Inconsistent observations recorded at different times.

System behavior:

- Display the conflicting findings together.
- Preserve their original source and date.
- Do not automatically discard one finding.
- Request surgeon review where interpretation remains uncertain.

Gate 08 — Diagnostic Sufficiency

Purpose: Determine whether the available evidence is sufficient to produce a clinically useful differential diagnosis.

System behavior:

- Display unresolved diagnostic candidates.
- Display missing critical information.
- Distinguish adequately assessed candidates from insufficiently assessed candidates.
- Do not force a single final diagnosis.
- Allow the surgeon to document a provisional or final clinical impression.

Gate 09 — Treatment Planning Readiness

Purpose: Prevent premature treatment planning when important diagnostic questions remain unresolved.

Potential blockers:

- Infection not adequately assessed.
- Important mechanical diagnosis unresolved.
- Essential investigation unavailable.
- Significant conflicting findings.
- Urgent concern not reviewed.

System behavior:

- Display all unresolved blockers.
- Explain why each blocker matters.
- Allow the surgeon to document a justified decision to proceed despite an unresolved issue.
- Record the surgeon's rationale and decision.

This gate must not automatically prohibit clinical action or replace professional judgment.

6. Gate interaction and dependencies

Gates may activate independently or simultaneously.

The system must:

- Maintain separate status for each gate.
- Avoid hiding one active gate because another gate is active.
- Preserve the sequence of dependent workflows.
- Re-evaluate relevant gates when new clinical data are entered.
- Record status changes and the observations responsible for them.

Aspiration Decision must precede synovial fluid result entry and interpretation.

Infection Assessment must not be considered resolved solely because another diagnostic candidate appears more likely.

7. Preoperative and intraoperative isolation

Preoperative gates must use only information available before surgery.

Intraoperative findings must be stored in a separate clinical stage.

Intraoperative information may update subsequent assessment, but must never retrospectively alter the original preoperative evidence record.

Every observation must retain its clinical stage and timestamp.

8. Surgeon review and override

The surgeon must be able to:

- Review an activated gate.
- Add or correct clinical information.
- Mark a gate resolved when appropriate.
- Defer a gate with a documented reason.
- Record a decision to proceed despite unresolved issues.
- Add a clinical impression that differs from the system's suggested candidates.

The system must preserve the original gate state and the surgeon's subsequent action.

9. Audit and traceability

For every gate activation or status change, store:

- Patient and episode identifiers.
- Gate ID.
- Previous and new status.
- Triggering observations.
- Applicable rule and version.
- Evidence references.
- User action.
- Timestamp.
- Documented rationale where required.

No clinical record may be silently overwritten.

10. Validation requirements

Testing must include:

- Missing information.
- Unknown versus negative findings.
- Not assessed versus normal findings.
- Multiple simultaneously active gates.
- Dry tap scenarios.
- Conflicting laboratory and clinical findings.
- Urgent clinical concerns.
- New information entered after initial assessment.
- Surgeon override and documented deferral.
- Preoperative and intraoperative stage isolation.
- Reproducibility across repeated assessments.

11. Clinical governance

All clinical activation criteria, thresholds, and recommended actions must be linked to identifiable evidence sources.

Each rule must have:

- Source and citation.
- Version or publication date.
- Clinical applicability.
- Approval status.
- Named clinical reviewer or approving group.
- Effective date.
- Review date.

Unapproved rules must not be presented as validated clinical recommendations.

12. Safety boundary

Clinical Decision Gates are intended to improve completeness, transparency, and traceability of clinical reasoning.

They do not independently diagnose infection, confirm implant failure, determine the need for revision surgery, or prescribe treatment.

The final clinical decision remains with the treating surgeon.
