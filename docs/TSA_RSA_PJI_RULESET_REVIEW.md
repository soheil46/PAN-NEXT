PAN Next v4 — TSA/RSA PJI Ruleset Review

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Source-derived rules for clinical review; not approved for production execution.

1. Scope

This document defines the shoulder-specific diagnostic framework for:

- Total shoulder arthroplasty (TSA), including anatomic TSA.
- Reverse shoulder arthroplasty (RSA).

The 2025 ICM shoulder PJI definition is the primary framework.

The software must not apply THA/TKA ICM or EBJIS thresholds to shoulder arthroplasty.

The implant subtype must be recorded separately. The current source does not establish independently validated diagnostic scoring systems for anatomic TSA and RSA.

2. Primary source — 2025 ICM shoulder PJI definition

Namdari S, Zmistowski B, Hsu J, et al.; ICM Shoulder Group.

Proceedings from the 2025 International Consensus Meeting on Orthopedic Infections: the definition of shoulder periprosthetic joint infection.

Journal of Shoulder and Elbow Surgery. Published online October 6, 2026.

DOI: 10.1016/j.jse.2026.09.016
PMID: 42838219

This updated definition uses prospective multicenter data and a modified Delphi consensus process. It replaces the 2018 shoulder definition's expert-opinion-based weighting with statistically informed minor-criteria weights.

3. Definite PJI — Major criteria

Either criterion independently establishes Definite PJI:

1. Sinus tract communicating from the skin surface to the prosthesis.
2. Gross intra-articular purulence.

Organism virulence is not part of the major criteria.

Two positive cultures alone do not establish Definite PJI under the updated 2025 definition; culture findings are handled through the minor-criteria score.

4. Minor criteria and weights

The following criteria are used to classify non-definite PJI.

Minor criterion| Weight
Erythema| 10
Elevated ESR or CRP| 5
Unexpected wound drainage| 4
Radiographic humeral osteolysis| 3
Synovial neutrophils ≥70% OR positive frozen section (≥5 PMNs/HPF)| 4 if either positive
Intraoperative humeral loosening| 2
≥2 positive cultures with the same bacteria| 3

Maximum score: 31 points.

4.1 Synovial neutrophil / frozen-section scoring

This combined criterion requires special handling:

- 4 points if either synovial neutrophils ≥70% or frozen section is positive.
- 2 points if neither test was performed.
- 0 points if both tests are negative, or one is negative and the other was not tested.

The software must implement this as a single combined criterion, not as two independently additive criteria.

A missing test must not automatically be interpreted as a negative result.

4.2 ESR and CRP

Elevated ESR or elevated CRP contributes 5 points as one combined criterion.

If both are elevated, the criterion still contributes 5 points, not 10.

The source expects clinicians to use their laboratory's normal and abnormal values because of institutional variability.

5. Interpretation of non-definite PJI

Total minor-criteria score| Classification
≥13| High likelihood of PJI
7–12| Moderate likelihood of PJI
1–6| Unknown PJI
0| No PJI

These are source-defined diagnostic categories, not patient-specific numerical probabilities.

A score of zero must be distinguished from an incomplete assessment. The system must preserve the status of each criterion and identify missing information.

A major criterion overrides the minor-criteria classification and establishes Definite PJI.

6. Criteria removed from the 2018 definition

The following must not contribute to the 2025 ICM score:

- Organism virulence-based weighting.
- Synovial WBC count.
- Synovial alpha-defensin.
- Cloudy synovial fluid.

The source explains that cloudy fluid was subjective, alpha-defensin had limited supporting data for routine use, and synovial WBC count did not provide sufficient independent discriminatory value.

These findings may be recorded as supplementary clinical information where appropriate, but must not be assigned 2025 ICM points.

7. Historical comparison — 2018 ICM shoulder definition

The 2018 definition may be retained as a historical framework for research or retrospective comparison.

It must not be silently combined with the 2025 scoring system.

The 2018 definition included organism-virulence-based culture weighting, synovial WBC, alpha-defensin and cloudy fluid. These elements were revised or removed in the 2025 definition.

If historical comparison is supported, its results must be displayed separately and clearly labelled with the framework year.

8. Clinical interpretation and limitations

The 2025 definition has important limitations:

- Its predictive model used gross intra-articular purulence or a communicating sinus tract as the outcome.
- It may under-recognize less clinically apparent infections.
- The additive scoring model may not capture all possible interactions between criteria.
- External validation in independent cohorts remains necessary.
- A low score must not be treated as an absolute exclusion of infection when clinical suspicion remains.

The clinical context, wound findings, microbiology, imaging, operative findings and surgeon assessment remain essential.

The criteria are shoulder-specific and must not be extrapolated to hip or knee arthroplasty.

9. Data requirements

Each criterion must retain:

- Criterion ID.
- Framework ID and version.
- Implant subtype: anatomic TSA or RSA.
- Observed value or finding.
- Original unit, where applicable.
- Collection or observation date.
- Preoperative or intraoperative stage.
- Result status.
- Source reference.
- Assigned points, if applicable.
- Missing-data status.
- Surgeon interpretation.

The system must distinguish:

- Not assessed.
- Not performed.
- Pending.
- Unknown.
- Inadequate specimen.
- Negative.
- Positive.
- Not applicable.

Preoperative findings and intraoperative findings must remain separate.

Intraoperative findings must not retrospectively alter the record of what was known preoperatively.

10. Required validation tests

- Sinus tract communicating with prosthesis.
- Gross intra-articular purulence.
- Each individual minor criterion.
- Elevated ESR only.
- Elevated CRP only.
- Both ESR and CRP elevated, counted once.
- Synovial neutrophils ≥70%.
- Positive frozen section.
- Both neutrophil and frozen-section tests negative.
- One negative and the other untested.
- Neither test performed.
- Two or more positive cultures with the same organism.
- Single positive culture.
- Different organisms across positive cultures.
- Score boundaries: 0, 1, 6, 7, 12 and 13.
- Missing or pending data.
- Preoperative/intraoperative stage isolation.
- Anatomic TSA versus RSA routing.
- Historical 2018 comparison without score mixing.
- Reproducibility after reassessment.

11. Implementation status

This document is a source-derived clinical ruleset specification.

It is not yet approved for production execution.

Before implementation, the clinical reviewer must verify the criteria, thresholds, missing-data behavior and test scenarios against the full original publication.

Current status: PENDING CLINICAL REVIEW

The final diagnostic interpretation remains with the treating surgeon.
