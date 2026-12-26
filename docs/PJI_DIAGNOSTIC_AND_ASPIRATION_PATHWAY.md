PAN Next v4 — PJI Diagnostic and Aspiration Pathway

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Clinical workflow specification; diagnostic thresholds and executable rules pending source verification and approval.

1. Purpose

Define the operational workflow for assessing possible periprosthetic joint infection (PJI) in:

- Total hip arthroplasty (THA)
- Total knee arthroplasty (TKA)
- Anatomic total shoulder arthroplasty (TSA)
- Reverse shoulder arthroplasty (RSA)

The system must maintain separate diagnostic pathways for:

1. Hip and knee arthroplasty.
2. Shoulder arthroplasty.

This document defines workflow and data requirements. It does not activate diagnostic thresholds or replace approved diagnostic definitions.

2. Workflow overview

The PJI pathway consists of the following stages:

1. Identify joint and prosthesis.
2. Establish postoperative timeline.
3. Identify clinical suspicion of infection.
4. Review relevant clinical observations.
5. Review available serum investigations.
6. Determine whether aspiration or another sampling procedure is indicated.
7. Record the sampling procedure and specimen status.
8. Enter and interpret available synovial or tissue investigations.
9. Review microbiology and culture results.
10. Assess unresolved, conflicting, or inconclusive evidence.
11. Apply the selected joint-specific diagnostic definition.
12. Present the diagnostic assessment for surgeon review.

The system must allow appropriate parallel assessment of other diagnostic candidates.

PJI assessment must not prevent the evaluation of mechanical or extra-articular causes of pain.

3. Patient and episode context

Every PJI assessment must be linked to a specific arthroplasty episode.

Required information:

- Patient ID
- Episode ID
- Operated joint
- Arthroplasty type
- Primary or revision procedure
- Index surgery date
- Current assessment date
- Time since index surgery
- Relevant previous revisions
- Previous PJI history, if documented
- Recent antimicrobial exposure
- Relevant wound and postoperative history

Unknown information must remain explicitly unknown.

The system must not infer the index surgery date or postoperative interval from unrelated records.

4. Stage A — Initial infection assessment

4.1 Clinical information

Collect and preserve:

- Pain onset and progression
- New or worsening pain
- Wound drainage
- Previous wound problems
- Erythema
- Local warmth
- Swelling or effusion
- Fever or systemic symptoms
- Previous antibiotic treatment
- Previous positive cultures
- Previous infection-related procedures
- Relevant immunological or medical risk factors

Each observation must have:

- Value
- Unit, where applicable
- Date and time
- Source
- Clinical stage
- Status: positive, negative, unknown, not assessed, or not applicable

4.2 Initial system response

The system must:

- Identify whether infection assessment is required.
- Activate the relevant decision gates.
- Display missing clinical information.
- Identify urgent concerns.
- Avoid excluding PJI based on absence of fever or other isolated findings.

No single clinical symptom may independently establish or exclude PJI unless an approved definition explicitly supports that interpretation.

5. Stage B — Serum investigations

The system must support structured entry of available serum investigations, including:

- CRP
- ESR
- Peripheral blood WBC count
- Other investigations when supported by an approved rule

Each result must retain:

- Numeric value
- Unit
- Laboratory reference range, if supplied
- Collection date
- Laboratory source
- Result status
- Relevant clinical context

Rules:

- Do not invent missing values.
- Do not silently convert units.
- Do not interpret a result without considering its collection date and postoperative context.
- Do not treat normal serum markers as automatic exclusion of low-grade infection.
- Do not use a threshold unless it is linked to an approved, joint-specific rule.

6. Stage C — Sampling decision

Sampling decisions must be recorded before specimen results are entered.

The system must distinguish between:

- Aspiration considered.
- Aspiration indicated.
- Aspiration not indicated.
- Aspiration deferred.
- Aspiration performed.
- Aspiration unsuccessful.
- Alternative sampling method selected.

6.1 Hip and knee pathway

The hip and knee pathway must evaluate aspiration according to the selected and approved diagnostic framework.

The decision must consider:

- Current clinical suspicion.
- Available serum investigations.
- Previous microbiological findings.
- Previous antimicrobial exposure.
- Postoperative interval.
- Whether adequate synovial information is already available.
- Whether aspiration is technically feasible.
- Whether another diagnostic procedure is more appropriate.

The system must not automatically require aspiration in every patient.

The indication and rationale must be documented.

6.2 Shoulder pathway

The shoulder pathway must be separate from the hip and knee aspiration pathway.

It must account for:

- Shoulder-specific diagnostic definitions.
- Potential low-grade infection.
- Limitations of conventional serum and synovial investigations.
- Technical feasibility of aspiration.
- Possibility of dry tap.
- Selective image-guided aspiration.
- Possible synovial biopsy or tissue sampling when clinically appropriate.

The system must not assume that hip and knee aspiration thresholds have equivalent diagnostic performance in TSA or RSA.

The role of each sampling method must be linked to the approved shoulder-specific evidence.

7. Stage D — Aspiration record

Every aspiration record must include:

- Procedure date
- Joint and side
- Image guidance, if used
- Operator, if documented
- Aspiration site
- Fluid obtained: yes/no
- Fluid appearance, if documented
- Specimen volume, if available
- Number and type of specimens
- Technical limitations
- Complications, if any

7.1 Aspiration state model

Allowed states:

- NOT_ASSESSED
- NOT_INDICATED
- INDICATED
- DEFERRED
- PERFORMED_FLUID_OBTAINED
- PERFORMED_DRY_TAP
- UNSUCCESSFUL_OTHER
- ALTERNATIVE_SAMPLING_SELECTED
- NOT_APPLICABLE

State transitions must be recorded and auditable.

7.2 Dry tap handling

A dry tap must:

- Remain a distinct procedural outcome.
- Never be interpreted as a negative infection test.
- Never generate invented synovial results.
- Trigger appropriate documentation of the next diagnostic step.
- Preserve the original suspicion of infection.

A dry tap does not independently resolve the infection assessment gate.

8. Stage E — Synovial fluid investigations

This stage becomes available only when fluid has actually been obtained.

Potential investigations include:

- Synovial WBC count
- Synovial PMN percentage
- Leukocyte esterase
- Alpha-defensin
- Synovial CRP
- Aerobic culture
- Anaerobic culture
- Other approved tests

Each result must contain:

- Test name
- Result
- Unit
- Collection date
- Laboratory source
- Specimen adequacy
- Interpretation status
- Applicable source rule
- Relevant limitations

Rules:

- No result may be entered as negative simply because it was not performed.
- Missing results must remain missing.
- Inadequate specimens must be flagged.
- Thresholds must be joint-specific and source-linked.
- Tests without sufficient validation must be identified as adjunctive or investigational, as appropriate.
- The system must not assume that all available tests have equivalent diagnostic value.

9. Stage F — Microbiology

Microbiology records must support:

- Specimen type
- Collection date
- Aerobic culture
- Anaerobic culture
- Organism identification
- Number of positive specimens
- Number of negative specimens
- Time to positivity, if available
- Incubation duration
- Contamination assessment
- Susceptibility results, if available
- Laboratory comments

The system must distinguish:

- Positive culture
- Negative culture
- Pending culture
- Contaminated or potentially contaminated specimen
- Inadequate specimen
- Culture not performed

9.1 Antimicrobial exposure

Record:

- Antibiotic name
- Dose, if known
- Route
- Start and stop dates
- Timing relative to specimen collection
- Clinical indication

The system must display relevant limitations when antimicrobial exposure may affect culture interpretation.

It must not automatically invalidate a culture result or independently recommend stopping treatment.

9.2 Culture-negative cases

A negative culture must not automatically exclude PJI.

The system must identify:

- Number and type of specimens.
- Sampling method.
- Culture technique and incubation information.
- Previous antimicrobial exposure.
- Other supporting or opposing evidence.
- Missing microbiological information.

The final interpretation must follow the selected diagnostic framework and surgeon review.

10. Stage G — Intraoperative sampling

Intraoperative findings must be stored separately from preoperative information.

Potential data fields:

- Operative date
- Intraoperative purulence
- Tissue sampling performed
- Number of tissue specimens
- Specimen locations
- Histopathology
- Frozen section
- Tissue cultures
- Implant and interface findings
- Surgeon observations

For shoulder arthroplasty, the system must support the relevant shoulder-specific recommendations for tissue sampling and prolonged culture incubation after full source review and clinical approval.

The system must not retrospectively modify the original preoperative diagnostic assessment.

11. Stage H — Joint-specific diagnostic classification

11.1 THA and TKA

The system must support separately selectable diagnostic frameworks, including:

- 2018 ICM / Parvizi definition.
- EBJIS definition.
- Other approved definitions when formally added.

Each framework must retain its original criteria, weighting, terminology, and interpretation.

The system must not combine the scoring systems into a new hybrid score.

11.2 TSA and RSA

The system must support the approved shoulder-specific diagnostic definition.

The updated 2025 ICM shoulder definition must be evaluated as the primary candidate framework, subject to complete source review and clinical approval.

The 2018 shoulder definition may remain available for historical comparison where appropriate.

The shoulder pathway must preserve its own:

- Criteria
- Weighting
- Diagnostic categories
- Culture interpretation
- Sampling considerations
- Evidence limitations

No hip or knee scoring rule may be reused as a shoulder scoring rule without independent validation.

12. Stage I — Diagnostic output

The PJI assessment report must contain:

1. Joint and prosthesis.
2. Index surgery date and postoperative interval.
3. Clinical suspicion summary.
4. Supporting evidence.
5. Opposing evidence.
6. Serum investigation results.
7. Aspiration decision and status.
8. Synovial fluid findings, if available.
9. Microbiology results.
10. Intraoperative findings, if available.
11. Missing critical information.
12. Conflicting findings.
13. Selected diagnostic definition and version.
14. Resulting classification.
15. Evidence limitations.
16. Surgeon interpretation and final decision.

The report must distinguish the system-generated assessment from the surgeon's documented conclusion.

13. Clinical decision safeguards

The pathway must activate or update the following gates:

- Initial Data Sufficiency
- Urgent Clinical Concern
- Infection Assessment
- Aspiration Decision
- Conflicting Evidence
- Diagnostic Sufficiency
- Treatment Planning Readiness

No treatment recommendation should be generated from an unresolved or incomplete PJI assessment without clearly displaying the limitations and requiring surgeon review.

14. Rule and evidence architecture

Each executable criterion must be stored as an independent, versioned rule.

Required rule fields:

- Rule ID
- Source ID
- Joint applicability
- Procedure applicability
- Diagnostic framework
- Criterion name
- Threshold and unit, where applicable
- Inclusion and exclusion conditions
- Interpretation
- Evidence limitations
- Version
- Approval status
- Effective date
- Review date

The workflow engine must be separate from the diagnostic rules registry.

Changing a rule must not silently change historical patient assessments.

15. Validation scenarios

Minimum test scenarios:

- Typical acute PJI.
- Chronic low-grade PJI.
- Culture-negative PJI.
- Normal serum markers with persistent clinical suspicion.
- Positive serum markers without sufficient evidence for PJI.
- Dry tap.
- Aspiration not indicated.
- Aspiration deferred.
- Prior antibiotic exposure.
- Inadequate specimen.
- Contaminated culture.
- Multiple positive tissue cultures.
- Conflicting preoperative and intraoperative evidence.
- Shoulder PJI with low-grade presentation.
- TSA and RSA with separate joint-specific rules.
- Missing postoperative timeline.
- Multiple simultaneous diagnostic candidates.
- Reassessment after new laboratory or culture results.

16. Safety and implementation boundary

This document defines a workflow specification only.

It does not authorize:

- Unapproved diagnostic thresholds.
- Automatic exclusion or confirmation of PJI.
- Automatic selection of revision surgery.
- Automatic antibiotic recommendations.
- Automatic interpretation of a dry tap as negative.
- Transfer of hip and knee criteria to shoulder arthroplasty.

All executable diagnostic rules require source verification, clinical approval, version control, and validation before release.

The treating surgeon retains final clinical authority.
