PAN Next v4 — Joint-Specific Sampling and Aspiration Specification

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Source-derived workflow specification; pending clinical review.

1. Purpose

Define the diagnostic sampling and aspiration workflow for suspected periprosthetic joint infection (PJI).

Supported pathways:

- Total knee arthroplasty (TKA)
- Total hip arthroplasty (THA)
- Anatomic total shoulder arthroplasty (TSA)
- Reverse shoulder arthroplasty (RSA)

The system must distinguish joint-specific evidence, specimen type, sampling stage, laboratory processing and interpretation.

This document does not establish new diagnostic thresholds.

2. Core safety rules

1. A dry tap is not a negative result.
2. A negative preoperative synovial culture does not exclude chronic PJI.
3. A positive culture must be interpreted in the context of organism identity, contamination risk and other findings.
4. Prior antimicrobial exposure must be recorded because it may reduce culture yield.
5. Routine perioperative antibiotic prophylaxis must not be confused with therapeutic antibiotic exposure.
6. Preoperative aspiration results and intraoperative tissue results must remain separate.
7. No synovial result may be entered unless the corresponding specimen was actually obtained.
8. Joint-specific diagnostic frameworks must not be mixed.
9. The surgeon retains final authority over the diagnostic interpretation.

3. Initial sampling decision

Before initiating aspiration, the system must establish:

- Joint and implant type.
- Date of primary arthroplasty.
- Date of current symptoms.
- Acute versus chronic clinical presentation.
- Wound status and presence of drainage.
- Previous antibiotics and last administration date.
- Previous aspiration or tissue sampling.
- Whether revision surgery is already planned.
- Whether aspiration results are expected to change management.
- Whether an alternative diagnosis is plausible.

3.1 Antibiotic exposure

For medically stable patients, consider withholding therapeutic antimicrobial treatment for approximately two weeks before diagnostic sampling when clinically safe.

This must never delay treatment in an unstable patient or a patient requiring urgent intervention.

Record:

- Drug name.
- Dose, if known.
- Start and stop dates.
- Last dose.
- Whether exposure was therapeutic or prophylactic.

Routine perioperative prophylaxis should not automatically be withheld solely to improve culture yield.

4. THA and TKA aspiration pathway

4.1 Indications

Consider diagnostic arthrocentesis when:

- PJI remains clinically suspected.
- Serum inflammatory markers are abnormal without an adequate alternative explanation.
- A painful prosthesis has unexplained clinical or radiographic findings.
- Synovial information is likely to change the diagnostic or treatment plan.

Aspiration may be unnecessary when the diagnosis is already clinically evident or surgery is planned and the result will not change management.

4.2 Synovial fluid investigations

When sufficient fluid is obtained, consider:

- Synovial total WBC count.
- Synovial PMN percentage.
- Aerobic culture.
- Anaerobic culture.
- Leukocyte esterase, where appropriate.
- Alpha-defensin, where appropriate.
- Synovial CRP, where appropriate.
- Crystal analysis when clinically indicated.

The system must not automatically require every test in every patient.

4.3 Specimen handling

For synovial cell count and differential:

- Record the actual specimen volume.
- Record whether the specimen was clear, bloody or otherwise abnormal.
- Record whether lavage was performed.
- Record the collection tube and anticoagulant.
- Record time from collection to laboratory analysis.

The EBJIS guidance describes clear, non-lavaged fluid, with more than 250 μL and ideally approximately 1 mL for cytological analysis, using an EDTA-containing tube and prompt analysis, preferably within one hour.

If a bloody specimen is used for cell-count interpretation, the appropriate blood-contamination correction may be necessary.

The software must not apply standard synovial thresholds to specimens obtained after lavage.

4.4 Interpretation

Use the selected diagnostic framework:

- 2018 ICM for THA/TKA.
- EBJIS 2021 for THA/TKA.

Do not combine their scores or categories.

Synovial WBC and PMN values must be interpreted with the timing of surgery and potential inflammatory confounders in mind.

A negative synovial culture is not sufficient to exclude PJI.

5. TSA and RSA aspiration pathway

5.1 General principle

Shoulder aspiration is an adjunctive investigation, not a mandatory screening test in every suspected case.

The 2025 ICM shoulder diagnostic recommendations support selective ultrasound-guided aspiration or synovial biopsy, as well as arthroscopic tissue biopsy in appropriate cases.

The system must not assume that a negative shoulder aspiration excludes infection.

5.2 Synovial investigations

When fluid is obtained, record the availability and results of:

- Synovial neutrophil percentage.
- Aerobic culture.
- Anaerobic culture.
- Additional tests ordered by the treating surgeon or microbiology laboratory.

The 2025 ICM shoulder definition includes synovial neutrophils ≥70% as a weighted minor criterion.

Do not automatically import THA/TKA synovial WBC thresholds into TSA or RSA.

Do not assign 2025 ICM shoulder points to synovial WBC, alpha-defensin or cloudy fluid.

These may be recorded as supplementary observations where appropriate, but must remain outside the 2025 score unless a separately approved framework explicitly supports their use.

5.3 Shoulder microbiology

The shoulder pathway must account for indolent organisms, particularly Cutibacterium acnes.

Requirements:

- Request aerobic and anaerobic cultures.
- Inform the laboratory that shoulder PJI is suspected.
- Use prolonged incubation according to the validated laboratory protocol.
- Record the actual incubation duration.
- Record organism identity and susceptibility results.
- Avoid treating a single positive low-virulence organism as definitive without contextual interpretation.

A negative culture after short incubation must not be treated as equivalent to a completed prolonged culture protocol.

5.4 Dry tap

If aspiration produces no fluid:

- Record aspiration as attempted.
- Set specimen status to Dry tap / No fluid obtained.
- Do not create synovial WBC, PMN or culture results.
- Do not assign negative findings.
- Preserve the diagnostic uncertainty.
- Consider further investigation based on clinical suspicion.

Possible next steps include image-guided repeat aspiration, synovial or periprosthetic tissue biopsy, or intraoperative sampling, depending on the clinical context.

6. Intraoperative sampling

6.1 THA and TKA

The system should support:

- Multiple periprosthetic tissue samples.
- Separate instruments for separate samples.
- Aerobic and anaerobic cultures.
- Histopathology when indicated.
- Synovial fluid culture when available.
- Implant sonication where available and validated.

EBJIS recommends at least five reliable tissue samples from representative sites, using separate instruments.

IDSA recommends at least three and optimally five or six periprosthetic tissue samples or the explanted prosthesis for microbiological examination.

6.2 TSA and RSA

The 2025 ICM shoulder diagnostic recommendations support obtaining five intraoperative tissue specimens and prolonged aerobic and anaerobic culture incubation.

The system should provide five separately documented tissue-sample entries.

Each sample must have:

- Sample number.
- Anatomical site.
- Tissue description.
- Collection stage.
- Collection time.
- Instrument separation confirmation.
- Culture status.
- Histology status, if applicable.
- Final organism identification.
- Incubation duration.

Synovial fluid and implant sonication fluid may be recorded as additional specimen types when available.

6.3 Histopathology

Record:

- Frozen section or permanent histology.
- Anatomical source.
- Number of examined high-power fields, if available.
- Neutrophil findings.
- Pathologist interpretation.
- Whether the result was available intraoperatively.

For shoulder scoring, apply the 2025 ICM definition's combined synovial neutrophil / frozen-section criterion only according to its specified logic.

Do not count frozen section twice.

6.4 Gram stain

Gram stain results may be stored as supplementary laboratory data.

A negative Gram stain must not be used to exclude PJI.

7. Aspiration state machine

The aspiration workflow must use explicit states:

1. Not indicated.
2. Recommended.
3. Planned.
4. Attempted.
5. Fluid obtained.
6. Dry tap.
7. Insufficient volume.
8. Specimen inadequate.
9. Laboratory processing.
10. Partial results available.
11. Final results available.
12. Cancelled or deferred.

Each transition must be auditable.

A Dry tap must never transition automatically to Negative.

An incomplete or pending culture must never be treated as a final negative culture.

8. Specimen status model

Every specimen must retain:

- Specimen ID.
- Patient ID.
- Episode ID.
- Joint and implant type.
- Specimen type.
- Anatomical source.
- Collection date and time.
- Collection method.
- Preoperative or intraoperative stage.
- Volume, where applicable.
- Appearance.
- Lavage status.
- Antibiotic exposure.
- Transport and processing details, when available.
- Laboratory status.
- Final result.
- Organism and susceptibility, where applicable.
- Source framework.
- Surgeon interpretation.

Supported result states:

- Not ordered.
- Ordered.
- Not collected.
- Dry tap.
- Insufficient volume.
- Inadequate specimen.
- Pending.
- Negative.
- Positive.
- Indeterminate.
- Cancelled.

These states must not be collapsed into a single Boolean result.

9. Missing-data and conflict handling

Examples:

- No aspiration performed: do not infer a negative result.
- Dry tap: do not infer sterile fluid.
- Culture pending: do not finalize culture interpretation.
- Negative culture after antibiotic exposure: preserve the exposure warning.
- Single positive culture: display organism and sampling context; do not automatically confirm infection.
- Discordant tissue cultures: flag the conflict for surgeon review.
- Inadequate specimen: do not apply thresholds to the result.
- Insufficient incubation: preserve the incomplete culture status.

The system must show missing or conflicting information before producing its final diagnostic summary.

10. Required validation tests

- Aspiration not indicated.
- Aspiration recommended but not performed.
- Dry tap.
- Insufficient fluid.
- Bloody specimen.
- Lavage performed.
- Synovial WBC unavailable.
- Synovial PMN unavailable.
- Culture pending.
- Negative culture after adequate incubation.
- Negative culture after prior antibiotics.
- Single positive culture.
- Multiple concordant positive cultures.
- Multiple discordant positive cultures.
- Shoulder culture with prolonged incubation.
- Intraoperative sample count below target.
- Separate instruments not confirmed.
- Preoperative and intraoperative results remain isolated.
- THA/TKA framework routing.
- TSA/RSA framework routing.
- No conversion of missing data to negative.
- Reproducibility after reassessment.

11. Primary references

1. 2025 ICM Shoulder Group. Proceedings from the 2025 International Consensus Meeting on Orthopedic Infections: Diagnosis of periprosthetic shoulder infection. Journal of Shoulder and Elbow Surgery. PMID: 42988206.

2. McNally M, Sousa R, Wouthuyzen-Bakker M, et al. The EBJIS definition of periprosthetic joint infection: a practical guide for clinicians. Bone & Joint Journal. 2021.

3. Osmon DR, et al. Diagnosis and Management of Prosthetic Joint Infection: IDSA Clinical Practice Guidelines. Clinical Infectious Diseases. 2013.

4. AAOS. Diagnosis and Prevention of Periprosthetic Joint Infections: Evidence-Based Clinical Practice Guideline. 2019.

5. 2025 ICM. Sample Collection and Agent Identification. Published online October 27, 2025. DOI: 10.1016/j.arth.2025.08.040.

12. Implementation status

This document defines workflow and data requirements only.

It does not authorize automatic clinical decisions or establish new diagnostic thresholds.

Joint-specific rules must be clinically reviewed before implementation.

Current status: PENDING CLINICAL REVIEW

Final diagnostic interpretation remains the responsibility of the treating surgeon.
