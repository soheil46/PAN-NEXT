PAN Next v4 — Rules Registry Schema

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Architecture specification; pending clinical review.

1. Purpose

Define a structured, machine-readable registry for all clinical diagnostic rules used by PAN Next.

The registry is the single source of truth for:

- Diagnostic criteria.
- Thresholds and units.
- Scoring and classification logic.
- Joint-specific routing.
- Evidence provenance.
- Data validity requirements.
- Missing-data behavior.
- Clinical-stage restrictions.
- Versioning and approval status.

This specification defines data architecture, not new clinical criteria.

2. Core design principles

1. Every rule must have a stable unique identifier.
2. Every rule must identify its diagnostic framework and version.
3. Every clinical threshold must have a traceable source.
4. Unknown must never be converted into negative.
5. Not assessed must never be interpreted as normal.
6. Preoperative and intraoperative evidence must remain isolated.
7. Joint-specific rules must not cross into another joint pathway without explicit validation.
8. Rules must be deterministic and reproducible.
9. Unapproved rules must not execute in production.
10. Clinical approval and software implementation approval are separate requirements.

3. Registry architecture

The registry consists of the following logical collections:

3.1 Framework Registry

Defines the diagnostic framework.

Required fields:

- "framework_id"
- "framework_name"
- "framework_version"
- "applicable_joints"
- "applicable_implant_types"
- "publication_reference"
- "publication_date"
- "effective_date"
- "status"
- "clinical_approval"
- "software_approval"

Examples:

- "ICM_2018_THK"
- "EBJIS_2021_THK"
- "ICM_2025_SHOULDER"

THK represents the hip and knee pathway.

3.2 Rule Registry

Defines individual diagnostic criteria.

Required fields:

- "rule_id"
- "framework_id"
- "rule_version"
- "rule_name"
- "rule_description"
- "applicable_joints"
- "applicable_implant_types"
- "clinical_stage"
- "evidence_domain"
- "input_type"
- "unit"
- "operator"
- "threshold"
- "weight"
- "result_mapping"
- "missing_data_policy"
- "source_reference"
- "approval_status"

Optional fields:

- "group_id"
- "exclusivity_group"
- "combined_rule_id"
- "validation_test_ids"
- "notes"

3.3 Evidence Registry

Stores observed clinical evidence independently from diagnostic rules.

Required fields:

- "evidence_id"
- "patient_id"
- "episode_id"
- "joint"
- "implant_type"
- "rule_id"
- "observed_value"
- "unit"
- "result_status"
- "clinical_stage"
- "observation_date"
- "source_type"
- "source_document"
- "recorded_by"

Evidence must not be overwritten when a rule changes version.

3.4 Classification Registry

Defines the interpretation of a set of evaluated rules.

Required fields:

- "classification_id"
- "framework_id"
- "classification_version"
- "applicable_joint"
- "evaluation_logic"
- "classification_categories"
- "override_conditions"
- "missing_data_behavior"
- "output_description"
- "approval_status"

Classification categories must be framework-specific.

3.5 Source Registry

Stores evidence provenance.

Required fields:

- "source_id"
- "citation"
- "doi"
- "pmid"
- "publication_date"
- "source_type"
- "source_location"
- "supporting_section"
- "verification_status"
- "reviewer"
- "review_date"

A rule without a verifiable source must not receive production approval.

4. Standard result-status model

All clinical observations must use a controlled status vocabulary.

Status| Meaning
"positive"| Finding is present
"negative"| Finding is absent based on an adequate assessment
"unknown"| Result cannot be established
"not_assessed"| Assessment has not been performed
"not_performed"| Planned test was not performed
"pending"| Result is awaited
"inadequate"| Specimen or assessment is inadequate
"not_applicable"| Criterion does not apply

The system must distinguish these states at both the evidence and rule-evaluation levels.

5. Rule evaluation model

Each rule evaluation must produce a structured result:

- "evaluation_id"
- "rule_id"
- "rule_version"
- "evidence_ids"
- "evaluation_status"
- "calculated_value"
- "assigned_weight"
- "explanation"
- "missing_information"
- "source_reference"
- "evaluation_timestamp"

Permitted evaluation statuses:

- "met"
- "not_met"
- "indeterminate"
- "not_evaluated"
- "not_applicable"
- "blocked"

A blocked rule must not contribute to classification.

The engine must preserve the reason for every blocked or indeterminate result.

6. Combined and mutually exclusive rules

Some criteria must be evaluated as a single logical unit.

Examples:

- Elevated ESR OR elevated CRP in the 2025 shoulder framework.
- Synovial neutrophils OR positive frozen section in the 2025 shoulder framework.
- Multiple culture results requiring organism concordance.

The registry must support:

- "AND"
- "OR"
- "NOT"
- "AT_LEAST_N"
- "EXACTLY_N"
- "MUTUALLY_EXCLUSIVE"
- "CUSTOM_VALIDATED_FUNCTION"

A combined criterion must not be counted more than once.

Custom functions require independent test coverage and clinical approval.

7. Joint-specific routing

The routing layer must select the correct framework before evaluating criteria.

Supported routing:

Joint| Implant type| Framework
Knee| TKA| ICM 2018 / EBJIS 2021
Hip| THA| ICM 2018 / EBJIS 2021
Shoulder| Anatomic TSA| ICM 2025 shoulder
Shoulder| RSA| ICM 2025 shoulder

The engine must reject incompatible rule requests.

A shoulder rule must not be evaluated in a hip or knee episode.

A hip or knee threshold must not be silently applied to a shoulder episode.

8. Clinical-stage isolation

Each rule must declare its permitted clinical stage:

- "preoperative"
- "intraoperative"
- "postoperative"
- "any_stage"

Evidence collected intraoperatively must not be included in a preoperative classification.

If a combined framework permits both stages, the engine must preserve separate preoperative and combined outputs where required.

Historical outputs must not be silently recalculated using later evidence.

9. Versioning and approval lifecycle

Every framework and rule follows this lifecycle:

1. "draft"
2. "source_verified"
3. "clinical_review"
4. "clinically_approved"
5. "implementation_review"
6. "production_approved"
7. "deprecated"

Rules must never move to production solely because their software implementation passes tests.

Each approval must record:

- Reviewer identity.
- Approval date.
- Approved version.
- Source version.
- Change summary.
- Validation evidence.

Changes to thresholds, weights, logic or source references require a new version.

10. Execution safety

The production engine must:

- Load only production-approved frameworks.
- Reject incompatible joint/framework combinations.
- Reject invalid units.
- Preserve original observations.
- Prevent silent threshold conversion.
- Identify missing required evidence.
- Display the source and explanation for each evaluated rule.
- Maintain an audit trail.
- Produce deterministic results for identical inputs and registry versions.

The engine must never generate a diagnostic probability unless a separately validated and approved model explicitly supports it.

11. Registry validation

Required automated checks:

- Unique rule IDs.
- Valid framework references.
- Valid source references.
- Valid units and operators.
- Valid threshold types.
- No unsupported joint routing.
- No duplicate scoring of combined criteria.
- No cross-stage evidence leakage.
- No missing-to-negative conversion.
- No execution of unapproved rules.
- Reproducible evaluation.
- Correct version selection.
- Correct handling of pending and inadequate specimens.

12. Machine-readable implementation format

The initial implementation should use version-controlled JSON files.

Proposed structure:

rules/
├── frameworks/
│   ├── icm-2018-tha-tka.json
│   ├── ebjis-2021-tha-tka.json
│   └── icm-2025-shoulder.json
├── criteria/
│   ├── tha-tka/
│   └── tsa-rsa/
├── classifications/
│   ├── tha-tka/
│   └── tsa-rsa/
├── schemas/
│   ├── framework.schema.json
│   ├── rule.schema.json
│   ├── evidence.schema.json
│   └── classification.schema.json
└── tests/

JSON Schema must validate registry files before the diagnostic engine loads them.

Clinical rules must be stored as data, not duplicated as hard-coded conditions throughout the application.

13. Implementation boundaries

This document does not authorize:

- Automatic diagnosis.
- Automatic treatment selection.
- Creation of new diagnostic thresholds.
- Mixing diagnostic frameworks.
- Use of unverified publications.
- Production execution of clinically unapproved rules.

14. Current status

Architecture specification only.

Status: PENDING CLINICAL REVIEW

Next development stage:

1. Define JSON Schemas.
2. Create framework registry files.
3. Populate clinically reviewed rules.
4. Build the deterministic rule evaluator.
5. Implement automated validation tests.
6. Integrate with the user interface only after successful validation.

Final clinical interpretation remains with the treating surgeon.
