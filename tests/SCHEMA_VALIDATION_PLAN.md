PAN Next – Schema Validation Plan

Version: 1.0.0

1. Purpose

This document defines the validation requirements for the four foundational JSON Schemas used by PAN Next.

No diagnostic rules or clinical data may enter the production registry before passing the required structural and semantic validation tests.

2. Schemas Under Validation

1. "rules/schemas/framework.schema.json"
2. "rules/schemas/rule.schema.json"
3. "rules/schemas/evidence.schema.json"
4. "rules/schemas/classification.schema.json"

3. Validation Environment

- JSON Schema Draft 2020-12
- Ajv 2020-compatible validator
- Date and date-time format validation enabled
- Automated tests executed through GitHub Actions
- Validation must fail on schema errors or invalid test fixtures

4. Framework Schema Tests

Valid cases:

- Hip framework with THA.
- Knee framework with TKA.
- Shoulder framework with TSA or RSA.
- Draft framework with pending approvals.

Invalid cases:

- Hip framework containing RSA without shoulder applicability.
- Knee framework containing THA without hip applicability.
- Production-approved framework without clinical approval.
- Production-approved framework without software approval.
- Invalid version format.
- Invalid publication date.

5. Rule Schema Tests

Valid cases:

- Rule with a valid framework reference.
- Rule with a valid evidence condition.
- Rule using nested AND, OR and NOT conditions.
- Rule approved for its applicable clinical stage.

Invalid cases:

- Missing rule identifier.
- Missing evidence identifier.
- Comparison operator without an expected value.
- Invalid joint and implant combination.
- Production-approved rule without required approvals.
- Invalid clinical stage.
- Unsupported condition operator.

6. Evidence Schema Tests

Valid cases:

- Known positive laboratory finding.
- Known negative microbiology result.
- Known numerical value with unit.
- Unknown value with null value.
- Not-assessed finding with null value.
- Pending microbiology result.
- Intraoperative operative finding.

Invalid cases:

- Unknown finding with a non-null result.
- Known result without a value.
- Intraoperative clinical examination incorrectly classified as an operative finding.
- Microbiology result without specimen information.
- Missing source information.
- Invalid date-time.

7. Classification Schema Tests

Valid cases:

- Provisional classification with supporting evidence.
- Classification with missing data.
- Classification with conflicting evidence.
- Surgeon-confirmed classification with accepted decision.

Invalid cases:

- Hip classification with RSA.
- Surgeon-confirmed status without accepted surgeon decision.
- Conflict containing fewer than two evidence references.
- Missing episode identifier.
- Invalid implant type.
- Unsupported diagnostic status.

8. Cross-Schema Validation

The runtime validator must additionally verify:

- Every rule references an existing framework.
- Every rule evidence identifier references a defined evidence item.
- Every classification evidence reference exists in the same clinical episode.
- Evidence joint and implant type match the episode.
- Preoperative classification cannot consume intraoperative evidence.
- Unknown, not-assessed and negative findings remain distinct.
- Deprecated frameworks and rules cannot be silently used.
- Referenced framework and rule versions are preserved for audit.

These checks require application-level validation and cannot be guaranteed by isolated JSON Schema validation alone.

9. Release Criteria

A schema release is accepted only when:

- All four schemas compile successfully.
- All valid fixtures pass.
- All invalid fixtures fail.
- Cross-schema validation tests pass.
- No unresolved critical validation defect remains.
- Clinical approval is recorded separately from software approval.

10. Safety Boundary

Passing schema validation does not establish clinical validity.

No diagnostic threshold, weighting, probability or treatment recommendation may be introduced without source verification, clinical review and documented approval.
