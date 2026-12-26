PAN Next v4 — Joint-Specific Diagnostic Engine

Version: 4.0.0
Design: AI-assisted design by Dr. Soheil Mehdipoor
Status: Workflow specification, not a validated diagnostic algorithm

1. Purpose

The Joint-Specific Diagnostic Engine generates a structured differential diagnosis for painful arthroplasty.

The engine must use the operated joint, prosthesis type, clinical presentation, examination, imaging, and laboratory findings.

It must not use a single generic diagnostic checklist for all arthroplasties.

2. Diagnostic workflow

Every assessment follows these stages:

1. Identify the joint and prosthesis.
2. Establish the clinical timeline.
3. Characterize pain and functional symptoms.
4. Collect relevant examination findings.
5. Review available imaging.
6. Review relevant laboratory investigations.
7. Identify urgent or high-priority clinical concerns.
8. Generate joint-specific diagnostic candidates.
9. Link each candidate to supporting, opposing, and missing evidence.
10. Identify unresolved diagnostic questions.
11. Present the differential for surgeon review.

The engine must not force a definitive diagnosis when information is insufficient.

3. Shared diagnostic domains

The following domains may be considered across arthroplasty types, but their clinical interpretation must remain joint-specific:

- Periprosthetic joint infection
- Aseptic loosening
- Component malposition
- Instability
- Periprosthetic fracture
- Implant wear or failure
- Osteolysis
- Soft-tissue pathology
- Arthrofibrosis or stiffness
- Referred or extra-articular pain
- Other procedure-specific complications

A shared diagnostic label does not imply shared criteria or identical investigation pathways.

4. TKA diagnostic pathway

The TKA pathway should consider:

Infection

- Acute or chronic periprosthetic infection
- Low-grade infection
- Organism-related or culture-negative infection

Mechanical and implant-related

- Aseptic loosening
- Component malalignment
- Component malrotation
- Flexion or extension gap imbalance
- Instability
- Polyethylene wear
- Patellofemoral complications
- Component failure
- Periprosthetic fracture

Soft tissue and local causes

- Arthrofibrosis
- Extensor mechanism pathology
- Patellar maltracking
- Patellar clunk or impingement
- Tendinopathy
- Pes anserine or other periarticular pain

Extra-articular causes

- Lumbar referred pain
- Hip pathology
- Peripheral nerve pathology
- Vascular causes

5. THA diagnostic pathway

The THA pathway should consider:

Infection

- Acute or chronic periprosthetic infection
- Low-grade infection
- Culture-negative infection

Mechanical and implant-related

- Aseptic loosening
- Acetabular component failure
- Femoral component failure
- Instability or recurrent dislocation
- Component malposition
- Impingement
- Polyethylene wear
- Osteolysis
- Periprosthetic fracture
- Implant-related adverse tissue reaction

Soft tissue and local causes

- Abductor mechanism insufficiency
- Gluteal tendon pathology
- Iliopsoas impingement
- Trochanteric pain
- Leg-length discrepancy
- Heterotopic ossification

Extra-articular causes

- Lumbar spine pathology
- Sacroiliac pathology
- Peripheral nerve pathology
- Vascular causes

6. TSA diagnostic pathway

The anatomic TSA pathway must remain separate from RSA.

Potential diagnostic domains include:

Infection

- Acute or chronic periprosthetic infection
- Low-grade infection

Mechanical and implant-related

- Glenoid component loosening
- Humeral component loosening
- Component malposition
- Instability or subluxation
- Polyethylene wear
- Component failure
- Periprosthetic fracture
- Glenoid bone loss

Soft tissue and local causes

- Rotator cuff failure
- Subscapularis insufficiency
- Biceps-related pain
- Stiffness
- Scapular or periarticular dysfunction

Extra-articular causes

- Cervical referred pain
- Peripheral nerve pathology
- Acromioclavicular pathology

7. RSA diagnostic pathway

The RSA pathway must account for its distinct biomechanics and implant-related complications.

Potential diagnostic domains include:

Infection

- Acute or chronic periprosthetic infection
- Low-grade infection

Mechanical and implant-related

- Glenoid baseplate loosening
- Humeral component loosening
- Instability or dislocation
- Scapular notching
- Polyethylene wear
- Component failure
- Periprosthetic fracture
- Acromial or scapular spine fracture
- Glenoid baseplate failure

Soft tissue and local causes

- Deltoid dysfunction
- Axillary nerve dysfunction
- Acromial stress reaction
- Stiffness
- Impingement
- Humeral or glenoid-sided mechanical problems

Extra-articular causes

- Cervical referred pain
- Peripheral nerve pathology
- Adjacent joint pathology

8. Candidate diagnosis generation

Each candidate must have:

- Unique diagnosis ID
- Joint and procedure applicability
- Clinical domain
- Relevant observations
- Supporting evidence
- Opposing evidence
- Missing information
- Applicable rules
- Current evaluation status

The engine must generate candidates from the recorded clinical data and the approved diagnostic catalogue.

The surgeon must not be required to manually select the diagnosis before the engine can begin its assessment.

The surgeon may review, correct, or add a documented clinical impression separately.

9. Ranking and prioritization

The engine must distinguish:

- Diagnostic support
- Clinical urgency
- Need for further investigation
- Missing critical information

These are different concepts and must not be merged into one numerical score.

Until a clinically validated ranking model is available, the engine must not display quantitative diagnostic probabilities or unsupported confidence percentages.

10. Joint-specific investigation mapping

Each candidate diagnosis may be linked to relevant investigations.

Investigation mapping must specify:

- Why the investigation may be useful
- Which diagnostic question it addresses
- Whether it is already available
- Whether its result is interpretable
- What limitations apply

No investigation should be recommended merely because it appears in a generic checklist.

11. Clinical Decision Gates

The diagnostic workflow must include gates for:

- Insufficient initial information
- Possible infection
- Need for aspiration assessment
- Possible mechanical failure
- Possible extra-articular source
- Unresolved or conflicting findings
- Need for additional investigation before treatment planning

The system must explain why a gate is activated and what information is required to resolve it.

12. Validation

Each joint pathway requires independent validation using representative clinical scenarios.

Testing must include:

- Typical presentations
- Atypical presentations
- Multiple simultaneous diagnoses
- Conflicting findings
- Missing data
- Negative findings
- Postoperative time-dependent presentations
- Revision arthroplasty scenarios

The catalogue is a starting framework. It is not a complete or validated diagnostic algorithm.

13. Safety boundary

The engine supports clinical reasoning and differential diagnosis.

It must not independently exclude infection, confirm loosening, recommend revision, or prescribe treatment without appropriate evidence and surgeon review.
