PAN Next v4 — THA/TKA PJI Ruleset Review

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Source-derived rules for clinical review; not yet approved for production execution.

1. Scope

This document defines the source-derived diagnostic criteria to be reviewed for:

- Total hip arthroplasty (THA)
- Total knee arthroplasty (TKA)

Two diagnostic frameworks are maintained independently:

1. 2018 ICM / Parvizi definition.
2. 2021 EBJIS definition.

They must never be merged into a hybrid scoring system.

This document does not apply these thresholds to TSA or RSA.

2. Source A — 2018 ICM / Parvizi

Reference:

Parvizi J, Tan TL, Goswami K, et al.
The 2018 Definition of Periprosthetic Hip and Knee Infection: An Evidence-Based and Validated Criteria.
Journal of Arthroplasty. 2018;33(5):1309–1314.e2.
DOI: 10.1016/j.arth.2018.02.078

2.1 Major criteria

Either of the following establishes PJI under this definition:

- Two positive cultures yielding the same organism.
- Sinus tract communicating with the joint or visualization of the prosthesis.

2.2 Preoperative minor criteria

Criterion| Threshold| Points
Serum CRP| >10 mg/L| 2
D-dimer| >860 ng/mL| 2
ESR| >30 mm/h| 1
Synovial WBC| >3000 cells/µL| 3
Leukocyte esterase| ++| 3
Alpha-defensin| Signal-to-cutoff ratio >1| 3
Synovial PMN percentage| >80%| 2
Synovial CRP| >6.9 mg/L| 1

2.3 Preoperative interpretation

- Score ≥6: infected.
- Score 2–5: inconclusive; intraoperative findings are required for further classification.
- Score 0–1: not infected under the preoperative scoring component.

The system must preserve the distinction between preoperative score and final combined interpretation.

2.4 Intraoperative criteria

Criterion| Points
Positive histology| 3
Intraoperative purulence| 3
Single positive culture| 2

For cases requiring intraoperative assessment, the system must combine the available preoperative and intraoperative criteria according to the original definition.

Combined interpretation:

- ≥6: infected.
- 4–5: inconclusive.
- ≤3: not infected.

Major criteria remain independently diagnostic.

2.5 Important limitations

- The original criteria were developed for hip and knee PJI.
- Acute postoperative infection requires separate consideration; the chronic thresholds must not be blindly applied to acute presentations.
- The source itself notes that the criteria were not validated for acute infections.
- Serum and synovial results must retain their original units and collection dates.
- A missing test must not be entered as zero points without preserving its missing status.
- The system must not infer that a score of zero means every criterion was assessed and negative.

3. Source B — 2021 EBJIS definition

Reference:

McNally M, Sousa R, Wouthuyzen-Bakker M, et al.
The EBJIS definition of periprosthetic joint infection.
Bone & Joint Journal. 2021;103-B(1):18–25.
DOI: 10.1302/0301-620X.103B1.BJJ-2020-1381.R1

3.1 Diagnostic categories

EBJIS uses three categories:

- Infection Unlikely
- Infection Likely
- Infection Confirmed

These are categorical clinical classifications, not numerical probabilities.

3.2 Infection Unlikely

Requires the absence of findings meeting the criteria for infection likely or confirmed.

Relevant synovial findings include:

- WBC ≤1500 cells/µL.
- PMN ≤65%.

These findings must be interpreted in the clinical context and with the source-specific caveats.

3.3 Infection Likely

Suggestive findings include:

- Radiological loosening within five years of implantation.
- Previous wound-healing problems.
- Recent fever or bacteraemia.
- Purulence around the prosthesis.
- CRP >10 mg/L, in the absence of another explanation.
- Synovial WBC >1500 cells/µL.
- Synovial PMN >65%.
- Positive aspiration culture.
- A single positive intraoperative culture.
- Other source-defined suggestive findings.

The classification requires the appropriate combination of findings specified by the EBJIS definition.

A single suggestive finding must not automatically be classified as infection likely.

3.4 Infection Confirmed

Confirmatory findings include:

- Sinus tract communicating with the joint or visualization of the prosthesis.
- Synovial WBC >3000 cells/µL.
- Synovial PMN >80%.
- Positive alpha-defensin immunoassay or lateral-flow assay.
- At least two positive samples with the same microorganism.
- Source-defined confirmatory histological findings.
- Source-defined confirmatory microbiological or sonication findings.

The complete original EBJIS table and its explanatory notes must be consulted before implementing every individual criterion.

3.5 Important limitations

- CRP >10 mg/L is not independently confirmatory.
- Normal CRP does not exclude low-grade infection.
- Purulence must be distinguished from other causes of turbid fluid, including adverse local tissue reaction and crystal arthropathy.
- Synovial WBC and PMN thresholds may be affected by inflammatory conditions and postoperative timing.
- The EBJIS guide specifically cautions against assuming that hip and knee synovial thresholds apply to upper-limb arthroplasty.

4. Framework selection

The software must allow the surgeon or authorized clinical configuration to select:

- 2018 ICM / Parvizi.
- 2021 EBJIS.

The selected framework must be displayed prominently in the assessment report.

The software must not silently switch frameworks.

If both frameworks are assessed, their results must be displayed separately.

Any disagreement between their classifications must be explicitly identified.

5. Data requirements

Each criterion must retain:

- Criterion ID.
- Framework ID.
- Joint applicability.
- Original threshold.
- Original unit.
- Observed value.
- Collection date.
- Result status.
- Source reference.
- Interpretation.
- Missing-data status.
- Rule version.

The system must distinguish:

- Not performed.
- Pending.
- Unknown.
- Inadequate specimen.
- Negative.
- Positive.
- Not applicable.

6. Special clinical contexts

The following situations require explicit contextual review before applying the standard criteria:

- Acute postoperative presentation.
- Recent antimicrobial exposure.
- Inflammatory arthritis.
- Crystal arthropathy.
- Metallosis or adverse local tissue reaction.
- Periprosthetic fracture.
- Recent surgery or another source of systemic inflammation.
- Inadequate or contaminated specimen.
- Culture-negative suspected infection.

The system must not invent alternative thresholds for these situations.

7. Software implementation requirements

Each framework must be implemented as an independent ruleset.

The rules engine must:

1. Check whether each criterion is applicable.
2. Check whether the required observation exists.
3. Preserve missing and pending states.
4. Calculate only the score or category defined by the selected framework.
5. Apply the original interpretation rules.
6. Display supporting and opposing evidence.
7. Identify unresolved criteria.
8. Preserve the exact framework and version used.

No rule may be activated until it has been clinically reviewed and approved.

8. Required validation tests

- Major criterion present.
- Two matching positive cultures.
- Sinus tract communicating with the joint.
- Every individual ICM minor criterion.
- ICM preoperative score ≥6.
- ICM preoperative score 2–5 with intraoperative findings.
- ICM combined score in each interpretation category.
- EBJIS infection unlikely.
- EBJIS infection likely.
- EBJIS infection confirmed.
- Missing serum or synovial results.
- Pending cultures.
- Inadequate aspiration sample.
- Acute postoperative presentation.
- Recent antibiotic exposure.
- Inflammatory or crystal-related confounding.
- Disagreement between ICM and EBJIS.
- Reproducibility after reassessment.

9. Clinical approval status

Current status:

PENDING CLINICAL REVIEW

Before production use, the clinical reviewer must verify every criterion against the complete original publications, approve the selected framework configuration, and sign off the test scenarios.

The final clinical interpretation remains with the treating surgeon.
