PAN Next v4 — Foundation Data Model

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor

1. Data semantics

Every clinical field must distinguish:

- "known": explicitly recorded.
- "unknown": value is not known or available.
- "not_assessed": not evaluated.
- "not_applicable": does not apply.

Missing data must never be interpreted as normal or negative.

Negative findings must be explicitly recorded as negative.

2. Patient and episode model

A patient may have multiple arthroplasty episodes.

Each episode must identify:

- Patient ID
- Episode ID
- Joint
- Arthroplasty type
- Assessment date
- Workflow stage
- Revision history
- Implant information

Supported procedures:

- TKA
- THA
- TSA
- RSA

3. Clinical observation structure

Each observation should follow this conceptual structure:

{
  "status": "known | unknown | not_assessed | not_applicable",
  "value": null,
  "unit": null,
  "recordedAt": null,
  "source": "patient | surgeon | examination | laboratory | imaging | operative_record",
  "notes": ""
}

When status is not "known", value must be null.

4. Episode structure

{
  "schemaVersion": "1.0.0",
  "patient": {
    "patientId": "",
    "ageYears": {
      "status": "unknown",
      "value": null
    }
  },
  "arthroplastyEpisode": {
    "episodeId": "",
    "joint": "knee | hip | shoulder",
    "procedure": "TKA | THA | TSA | RSA",
    "primaryArthroplastyDate": {
      "status": "unknown",
      "value": null
    },
    "revisionHistory": [],
    "implantDetails": {
      "status": "unknown",
      "value": null
    }
  },
  "assessment": {
    "preoperative": {},
    "investigations": [],
    "differential": [],
    "decisionGates": [],
    "surgeonDecision": {
      "status": "not_assessed",
      "value": null
    }
  },
  "operativeAssessment": {
    "performed": {
      "status": "not_assessed",
      "value": null
    },
    "findings": []
  },
  "audit": {
    "clinicalRulesetVersion": ""
  }
}

This is a conceptual contract, not a production database schema.

5. Joint-specific routing

- Knee → TKA pathway.
- Hip → THA pathway.
- Shoulder → TSA or RSA pathway.
- Unknown shoulder prosthesis type must remain unresolved.

Shared observations may be reused only when clinically equivalent.

6. Preoperative and intraoperative separation

Preoperative and intraoperative data must be stored separately.

Intraoperative findings must not retrospectively alter the original preoperative assessment.

Corrections must be auditable.

7. Diagnostic evidence record

Each evidence item must include:

- Evidence ID
- Candidate diagnosis ID
- Direction: supports, opposes, indeterminate
- Observation reference
- Evidence source
- Date
- Ruleset version
- Explanation

No unvalidated diagnostic probability may be displayed.

8. Aspiration state model

Decision:

- not_assessed
- not_indicated
- indicated

Procedure status:

- not_performed
- fluid_obtained
- dry_tap
- not_possible

Synovial WBC, PMN percentage, and culture must remain unavailable until fluid is obtained and the corresponding test is performed.

A dry tap is not a negative infection test.

9. Validation requirements

- Validate field types and status combinations.
- Test unknown versus negative behavior.
- Test joint-specific routing.
- Prevent intraoperative data leakage into preoperative reasoning.
- Test aspiration state transitions.
- Record clinical ruleset version in reports.

10. Scope

This document defines the initial data contract only.

It does not establish diagnostic criteria, infection thresholds, treatment rules, or clinical recommendations. Those require separate evidence review and clinical approval.
