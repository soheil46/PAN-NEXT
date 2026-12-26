PAN Next – System Architecture

Project: Painful Arthroplasty Navigator
Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Architecture and clinical workflow specification

---

1. Purpose

PAN Next is an independent clinical decision-support platform designed to assist orthopaedic surgeons in the systematic evaluation of painful total joint arthroplasty.

The platform must support structured clinical reasoning, evidence integration, differential diagnosis, investigation planning, and treatment recommendations.

It is not an autonomous diagnostic system and must never replace the treating surgeon's judgment.

PAN Next is a new development project. The existing PAN repository and deployed application must remain unchanged.

2. Supported Arthroplasty Types

The diagnostic workflow must be specific to the operated joint and prosthesis:

- Total Knee Arthroplasty (TKA)
- Total Hip Arthroplasty (THA)
- Total Shoulder Arthroplasty (TSA)
- Reverse Shoulder Arthroplasty (RSA)

Each joint requires its own differential diagnosis, relevant examination findings, investigation pathways, and decision logic.

Shared modules may be used only when clinically appropriate.

3. Core Architecture

The system consists of the following independent but interconnected modules:

3.1 Patient and Arthroplasty Profile

Collect and organize:

- Patient demographics
- Operated joint and arthroplasty type
- Date of primary arthroplasty
- Revision history
- Implant information, when available
- Symptom onset and progression
- Previous investigations and treatments

Unknown information must remain explicitly unknown.

3.2 Clinical Assessment Engine

Collect structured clinical information:

- Pain characteristics and location
- Onset and duration
- Mechanical symptoms
- Instability
- Stiffness and range of motion
- Functional limitations
- Wound and infection-related history
- Relevant systemic symptoms
- Physical examination findings

Preoperative assessment and intraoperative findings must be stored separately.

3.3 Joint-Specific Differential Diagnosis Engine

Generate a ranked differential diagnosis based on the operated joint, clinical presentation, examination, imaging, and laboratory findings.

The system must:

- Generate diagnoses automatically.
- Not require the surgeon to manually select diagnoses from a predefined list.
- Display supporting and opposing evidence for each diagnosis.
- Identify missing information.
- Explain why a diagnosis is ranked higher or lower.
- Avoid presenting an unvalidated score as a diagnostic probability.

Potential diagnostic categories include:

Infection

- Periprosthetic joint infection
- Acute or chronic infection
- Low-grade or atypical infection

Mechanical

- Aseptic loosening
- Instability
- Malalignment or malrotation
- Polyethylene wear
- Component failure
- Periprosthetic fracture
- Impingement or other implant-related mechanical problems

Biological and local

- Osteolysis
- Tendon or ligament pathology
- Soft-tissue problems
- Heterotopic ossification
- Arthrofibrosis

Extra-articular and referred

- Neurological causes
- Spinal pathology
- Adjacent joint pathology
- Vascular or other relevant causes

The differential must be adapted to each joint and prosthesis. This list is a framework, not a universal checklist.

3.4 Evidence Engine

Every relevant finding must be classified as:

- Supports diagnosis
- Opposes diagnosis
- Indeterminate
- Not assessed
- Unknown or unavailable

The system must distinguish between absent findings and findings that were never assessed.

Missing data must never be interpreted as negative evidence.

Each diagnostic conclusion must be traceable to the findings and criteria that support it.

3.5 Clinical Decision Gates

The application must guide the surgeon through sequential decision points.

Examples:

1. Is the available information sufficient for initial assessment?
2. Is infection suspected or insufficiently excluded?
3. Is aspiration indicated?
4. Are additional imaging or laboratory investigations required?
5. Is a mechanical diagnosis adequately supported?
6. Is further investigation needed before treatment planning?

The surgeon must be able to review the reasoning and override recommendations with documentation.

A decision gate must not silently bypass an unresolved high-priority clinical issue.

3.6 Infection and Aspiration Pathway

Infection evaluation must be a dedicated module.

The workflow must distinguish:

- Clinical suspicion of infection
- Decision regarding aspiration
- Whether aspiration was performed
- Aspiration outcome
- Synovial fluid availability
- Synovial laboratory results
- Microbiology results
- Interpretation of available evidence

Aspiration status options must include:

- Not assessed
- Not indicated
- Indicated but not performed
- Performed – fluid obtained
- Performed – dry tap
- Not possible

Synovial WBC count, PMN percentage, and culture results must be displayed only when appropriate to the aspiration pathway.

A dry tap must not be interpreted as a negative infection result.

Diagnostic criteria must be evidence-based, version-controlled, and applicable to the relevant joint and clinical context.

3.7 Imaging and Laboratory Integration

The platform should support structured entry of:

- Plain radiographs
- CT
- MRI, when appropriate
- Nuclear imaging, when appropriate
- ESR and CRP
- Synovial fluid analysis
- Microbiology
- Other relevant investigations

Each result must retain its date and availability status.

The platform must distinguish between normal, abnormal, inconclusive, and unavailable results.

3.8 Intraoperative Assessment Module

This must be a separate stage, activated only when surgery is being performed.

It may include:

- Component fixation
- Implant stability
- Interface findings
- Polyethylene condition
- Synovial appearance
- Tissue appearance
- Intraoperative cultures
- Histology, when available
- Bone loss
- Soft-tissue condition
- Other procedure-specific findings

Intraoperative findings must not be used retrospectively as if they were known during the preoperative assessment.

3.9 Treatment Recommendation Engine

Treatment recommendations must follow the integrated clinical assessment.

Possible pathways include:

- Further diagnostic investigation
- Observation and follow-up
- Nonoperative treatment
- Infection-directed management
- Revision arthroplasty
- Joint-specific mechanical correction
- Referral or additional specialist assessment

Recommendations must explain their supporting evidence, limitations, and unresolved uncertainties.

The final treatment decision always belongs to the treating surgeon.

3.10 Final Clinical Report

The report must contain:

1. Patient and arthroplasty profile
2. Presenting complaint
3. Relevant clinical findings
4. Investigation results
5. Ranked differential diagnoses
6. Supporting evidence
7. Opposing evidence
8. Missing or unavailable information
9. Infection assessment
10. Clinical decision-gate results
11. Surgeon decision
12. Recommended next steps
13. Important limitations and uncertainties

The report must remain internally consistent. It must not recommend treatment based on findings that were never recorded or verified.

4. Data Integrity Rules

These rules are mandatory:

- Unknown is not negative.
- Not assessed is not normal.
- Missing data must be visible.
- Intraoperative findings must remain separate from preoperative findings.
- Every recommendation must be traceable to available evidence.
- Manual overrides must be recorded.
- Diagnostic criteria must be versioned.
- No fabricated laboratory, imaging, or examination results.
- No unvalidated probability claims.

5. Clinical Evidence and Validation

Every clinical rule must have:

- A clearly identified source
- Publication or guideline date
- Applicable population and arthroplasty type
- Explicit limitations
- Version identifier

When sources disagree, the disagreement must be documented rather than hidden.

No new diagnostic cutoff, scoring system, or treatment threshold may be introduced without supporting evidence and explicit clinical review.

The platform must undergo clinical validation before use as a routine clinical decision-support tool.

6. User Interface Principles

The interface should be:

- Simple and fast
- Surgeon-oriented
- Structured around clinical workflow
- Compatible with desktop and mobile devices
- Bilingual: English and Persian
- Designed to minimize unnecessary typing
- Clear about missing information and unresolved decisions

The application should prioritize clinically meaningful information over decorative dashboards.

7. Technical Architecture Principles

The software should use modular components:

- Patient data module
- Assessment module
- Joint-specific diagnostic engines
- Evidence engine
- Clinical decision-gate engine
- Infection and aspiration module
- Imaging and laboratory module
- Intraoperative module
- Treatment recommendation module
- Report generation module

Clinical logic must be separated from presentation code.

The system should support automated testing of individual clinical rules and complete workflows.

Changes to clinical logic must be documented and version-controlled.

8. Development Roadmap

Phase 1 – Foundation

- Define data models
- Define joint-specific workflows
- Establish clinical terminology
- Establish missing-data rules

Phase 2 – Diagnostic Engine

- Implement TKA differential
- Implement THA differential
- Implement TSA differential
- Implement RSA differential
- Implement evidence ranking and explanation

Phase 3 – Decision Gates

- Implement sequential clinical decisions
- Integrate missing-data checks
- Implement surgeon override documentation

Phase 4 – Infection Pathway

- Implement aspiration decision
- Implement synovial fluid data handling
- Implement evidence-based infection criteria

Phase 5 – Intraoperative Module

- Implement separate operative findings
- Integrate operative evidence into final assessment

Phase 6 – Treatment and Reporting

- Implement treatment recommendation logic
- Generate structured clinical reports
- Verify consistency across all modules

Phase 7 – Testing and Validation

- Unit testing
- Clinical scenario testing
- Regression testing
- Clinical expert review
- Usability testing

9. Project Governance

The existing PAN application must not be modified during PAN Next development.

PAN Next must have its own repository, version history, development branch, and deployment configuration.

No clinical algorithm should be considered validated merely because it has been implemented in software.

Final principle:

PAN Next should function as a transparent clinical reasoning assistant, not a black-box diagnosis generator.
