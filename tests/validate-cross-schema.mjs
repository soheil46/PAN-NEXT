
function collectConditionEvidenceIds(condition, result = []) {
  if (!condition || typeof condition !== "object") return result;

  if (condition.evidence_id) {
    result.push(condition.evidence_id);
  }

  for (const key of ["all", "any"]) {
    if (Array.isArray(condition[key])) {
      for (const child of condition[key]) {
        collectConditionEvidenceIds(child, result);
      }
    }
  }

  if (condition.not) {
    collectConditionEvidenceIds(condition.not, result);
  }

  return result;
}

function collectClassificationEvidenceIds(classification) {
  const ids = [];

  for (const diagnosis of classification.candidate_diagnoses ?? []) {
    ids.push(...(diagnosis.evidence_for ?? []));
    ids.push(...(diagnosis.evidence_against ?? []));
  }

  for (const item of classification.missing_data ?? []) {
    if (item.evidence_id) {
      ids.push(item.evidence_id);
    }
  }

  for (const conflict of classification.conflicts ?? []) {
    ids.push(...(conflict.evidence_ids ?? []));
  }

  for (const recommendation of classification.investigation_recommendations ?? []) {
    ids.push(...(recommendation.related_evidence_ids ?? []));
  }

  return [...new Set(ids)];
}

function validateBundle(bundle) {
  const errors = [];

  const episodes = new Map(
    bundle.episodes.map(item => [item.episode_id, item])
  );

  const frameworks = new Map(
    bundle.frameworks.map(item => [item.framework_id, item])
  );

  const rules = new Map(
    bundle.rules.map(item => [item.rule_id, item])
  );

  const evidence = new Map(
    bundle.evidence.map(item => [item.evidence_id, item])
  );

  function checkDuplicates(items, key, label) {
    const seen = new Set();

    for (const item of items) {
      if (seen.has(item[key])) {
        errors.push(`Duplicate ${label}: ${item[key]}`);
      }

      seen.add(item[key]);
    }
  }

  checkDuplicates(bundle.episodes, "episode_id", "episode ID");
  checkDuplicates(bundle.frameworks, "framework_id", "framework ID");
  checkDuplicates(bundle.rules, "rule_id", "rule ID");
  checkDuplicates(bundle.evidence, "evidence_id", "evidence ID");
  checkDuplicates(
    bundle.classifications,
    "classification_id",
    "classification ID"
  );

  // Evidence state semantics.
  const knownStatuses = [
    "known_positive",
    "known_negative",
    "known_value"
  ];

  const emptyStatuses = [
    "unknown",
    "not_assessed",
    "not_applicable",
    "not_obtainable",
    "pending"
  ];

  for (const item of bundle.evidence) {
    const hasValue = Object.prototype.hasOwnProperty.call(item, "value");

    if (knownStatuses.includes(item.data_status) && !hasValue) {
      errors.push(
        `Evidence ${item.evidence_id}: known status requires a value`
      );
    }

    if (
      emptyStatuses.includes(item.data_status) &&
      hasValue &&
      item.value !== null
    ) {
      errors.push(
        `Evidence ${item.evidence_id}: ${item.data_status} must not contain a value`
      );
    }
  }

  // Every evidence item must match its parent episode.
  for (const item of bundle.evidence) {
    const episode = episodes.get(item.episode_id);

    if (!episode) {
      errors.push(
        `Evidence ${item.evidence_id}: episode ${item.episode_id} not found`
      );
      continue;
    }

    if (
      item.joint !== episode.joint ||
      item.implant_type !== episode.implant_type
    ) {
      errors.push(
        `Evidence ${item.evidence_id}: episode joint/implant mismatch`
      );
    }
  }

  // Rule-to-framework and rule-to-evidence relationships.
  for (const rule of bundle.rules) {
    const framework = frameworks.get(rule.framework_id);

    if (!framework) {
      errors.push(`Rule ${rule.rule_id}: framework not found`);
      continue;
    }

    if (framework.status === "deprecated") {
      errors.push(
        `Rule ${rule.rule_id}: deprecated framework referenced`
      );
    }

    // A rule must reference the exact framework version it was authored for.
    if (rule.framework_version !== framework.framework_version) {
      errors.push(
        `Rule ${rule.rule_id}: framework version mismatch`
      );
    }

    for (const joint of rule.applicable_joints) {
      if (!framework.applicable_joints.includes(joint)) {
        errors.push(
          `Rule ${rule.rule_id}: joint not covered by framework`
        );
      }
    }

    for (const implant of rule.applicable_implant_types) {
      if (!framework.applicable_implant_types.includes(implant)) {
        errors.push(
          `Rule ${rule.rule_id}: implant not covered by framework`
        );
      }
    }

    for (const evidenceId of collectConditionEvidenceIds(rule.condition)) {
      const item = evidence.get(evidenceId);

      if (!item) {
        errors.push(
          `Rule ${rule.rule_id}: evidence ${evidenceId} not found`
        );
        continue;
      }

      if (!rule.applicable_joints.includes(item.joint)) {
        errors.push(
          `Rule ${rule.rule_id}: evidence joint mismatch`
        );
      }

      if (!rule.applicable_implant_types.includes(item.implant_type)) {
        errors.push(
          `Rule ${rule.rule_id}: evidence implant mismatch`
        );
      }

      if (!rule.clinical_stage.includes(item.clinical_stage)) {
        errors.push(
          `Rule ${rule.rule_id}: evidence clinical stage mismatch`
        );
      }
    }
  }

  // Classification-to-episode and evidence relationships.
  for (const classification of bundle.classifications) {
    const episode = episodes.get(classification.episode_id);

    if (!episode) {
      errors.push(
        `Classification ${classification.classification_id}: episode not found`
      );
      continue;
    }

    if (
      classification.joint !== episode.joint ||
      classification.implant_type !== episode.implant_type
    ) {
      errors.push(
        `Classification ${classification.classification_id}: episode joint/implant mismatch`
      );
    }

    const framework = frameworks.get(classification.framework_id);

    if (!framework) {
      errors.push(
        `Classification ${classification.classification_id}: framework not found`
      );
    } else {
      if (
        classification.framework_version &&
        classification.framework_version !== framework.framework_version
      ) {
        errors.push(
          `Classification ${classification.classification_id}: framework version mismatch`
        );
      }

      if (
        !framework.applicable_joints.includes(classification.joint) ||
        !framework.applicable_implant_types.includes(
          classification.implant_type
        )
      ) {
        errors.push(
          `Classification ${classification.classification_id}: framework applicability mismatch`
        );
      }

      if (framework.status === "deprecated") {
        errors.push(
          `Classification ${classification.classification_id}: deprecated framework used`
        );
      }
    }

    for (const evidenceId of collectClassificationEvidenceIds(classification)) {
      const item = evidence.get(evidenceId);

      if (!item) {
        errors.push(
          `Classification ${classification.classification_id}: evidence ${evidenceId} not found`
        );
        continue;
      }

      if (item.episode_id !== classification.episode_id) {
        errors.push(
          `Classification ${classification.classification_id}: evidence belongs to another episode`
        );
      }

      if (
        item.joint !== classification.joint ||
        item.implant_type !== classification.implant_type
      ) {
        errors.push(
          `Classification ${classification.classification_id}: evidence joint/implant mismatch`
        );
      }

      if (
        classification.clinical_stage === "preoperative" &&
        item.clinical_stage === "intraoperative"
      ) {
        errors.push(
          `Classification ${classification.classification_id}: intraoperative evidence used preoperatively`
        );
      }
    }
  }

  // Audit snapshot: preserve exact framework and rule versions.
  for (const snapshot of bundle.audit_snapshots ?? []) {
    const framework = frameworks.get(snapshot.framework_id);

    if (!framework) {
      errors.push(
        `Audit snapshot: framework ${snapshot.framework_id} not found`
      );
    } else {
      if (snapshot.framework_version !== framework.framework_version) {
        errors.push("Audit snapshot: framework version mismatch");
      }

      if (framework.status === "deprecated") {
        errors.push("Audit snapshot: deprecated framework used");
      }
    }

    for (const reference of snapshot.rule_versions ?? []) {
      const rule = rules.get(reference.rule_id);

      if (!rule) {
        errors.push(
          `Audit snapshot: rule ${reference.rule_id} not found`
        );
        continue;
      }

      if (reference.rule_version !== rule.rule_version) {
        errors.push(
          `Audit snapshot: rule ${reference.rule_id} version mismatch`
        );
      }

      if (rule.status === "deprecated") {
        errors.push(
          `Audit snapshot: deprecated rule ${reference.rule_id} used`
        );
      }
    }
  }

  return errors;
}

// Synthetic test data.
// These values test software relationships, not clinical thresholds.
function createBundle() {
  return {
    episodes: [
      {
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA"
      },
      {
        episode_id: "EP-2",
        joint: "hip",
        implant_type: "THA"
      }
    ],

    frameworks: [
      {
        framework_id: "FW-KNEE",
        framework_version: "1.0.0",
        applicable_joints: ["knee"],
        applicable_implant_types: ["TKA"],
        status: "production_approved"
      }
    ],

    rules: [
      {
        rule_id: "RULE-1",
        rule_version: "1.2.0",
        framework_id: "FW-KNEE",
        framework_version: "1.0.0",
        applicable_joints: ["knee"],
        applicable_implant_types: ["TKA"],
        clinical_stage: ["preoperative"],
        condition: {
          all: [
            {
              evidence_id: "EV-1",
              operator: "exists"
            }
          ]
        },
        status: "production_approved"
      }
    ],

    evidence: [
      {
        evidence_id: "EV-1",
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA",
        clinical_stage: "preoperative",
        data_status: "known_positive",
        value: "test"
      },
      {
        evidence_id: "EV-UNKNOWN",
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA",
        clinical_stage: "preoperative",
        data_status: "unknown",
        value: null
      },
      {
        evidence_id: "EV-NOT-ASSESSED",
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA",
        clinical_stage: "preoperative",
        data_status: "not_assessed",
        value: null
      },
      {
        evidence_id: "EV-NEGATIVE",
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA",
        clinical_stage: "preoperative",
        data_status: "known_negative",
        value: "negative"
      }
    ],

    classifications: [
      {
        classification_id: "CL-1",
        episode_id: "EP-1",
        joint: "knee",
        implant_type: "TKA",
        clinical_stage: "preoperative",
        framework_id: "FW-KNEE",
        framework_version: "1.0.0",
        candidate_diagnoses: [
          {
            diagnosis_id: "TEST",
            evidence_for: ["EV-1"],
            evidence_against: []
          }
        ],
        missing_data: [],
        conflicts: [],
        investigation_recommendations: []
      }
    ],

    audit_snapshots: [
      {
        classification_id: "CL-1",
        framework_id: "FW-KNEE",
        framework_version: "1.0.0",
        rule_versions: [
          {
            rule_id: "RULE-1",
            rule_version: "1.2.0"
          }
        ]
      }
    ]
  };
}

let passed = 0;
let failed = 0;

function runTest(name, mutate, shouldPass = false) {
  const bundle = createBundle();

  if (mutate) {
    mutate(bundle);
  }

  const errors = validateBundle(bundle);
  const success = shouldPass
    ? errors.length === 0
    : errors.length > 0;

  if (success) {
    passed++;
    console.log(`PASS: ${name}`);
  } else {
    failed++;
    console.error(`FAIL: ${name}`);
    console.error(errors);
  }
}

console.log("\nPAN Next - Cross-Schema Validation\n");

runTest("Valid linked clinical bundle", null, true);

runTest("Reject evidence with missing episode", b => {
  b.evidence[0].episode_id = "MISSING-EPISODE";
});

runTest("Reject evidence with episode joint/implant mismatch", b => {
  b.evidence[1].joint = "hip";
  b.evidence[1].implant_type = "THA";
});

runTest("Reject rule with missing framework", b => {
  b.rules[0].framework_id = "MISSING";
});

runTest("Reject rule referencing deprecated framework", b => {
  b.frameworks[0].status = "deprecated";
});

runTest("Reject rule with mismatched framework version", b => {
  b.rules[0].framework_version = "9.9.9";
});

runTest("Reject rule with undefined evidence", b => {
  b.rules[0].condition.all[0].evidence_id = "MISSING";
});

runTest("Reject rule with mismatched evidence joint", b => {
  b.evidence[0].joint = "hip";
  b.evidence[0].implant_type = "THA";
});

runTest("Reject rule with mismatched evidence stage", b => {
  b.evidence[0].clinical_stage = "intraoperative";
});

runTest("Reject classification evidence from another episode", b => {
  b.evidence[0].episode_id = "EP-2";
});

runTest("Reject classification evidence joint mismatch", b => {
  b.evidence[0].joint = "hip";
  b.evidence[0].implant_type = "THA";
});

runTest("Reject intraoperative evidence in preoperative classification", b => {
  b.evidence[0].clinical_stage = "intraoperative";
});

runTest("Reject missing_data with undefined evidence reference", b => {
  b.classifications[0].missing_data = [
    {
      evidence_id: "MISSING-EVIDENCE",
      description: "Test missing data",
      data_status: "unknown",
      clinical_relevance: "moderate"
    }
  ];
});

runTest("Reject investigation recommendation with undefined evidence reference", b => {
  b.classifications[0].investigation_recommendations = [
    {
      recommendation_id: "REC-1",
      description: "Test recommendation",
      reason: "Test reason",
      related_evidence_ids: ["MISSING-EVIDENCE"]
    }
  ];
});

runTest("Accept valid missing_data evidence reference", b => {
  b.classifications[0].missing_data = [
    {
      evidence_id: "EV-UNKNOWN",
      description: "Test missing data",
      data_status: "unknown",
      clinical_relevance: "moderate"
    }
  ];
}, true);

runTest("Accept valid investigation recommendation evidence reference", b => {
  b.classifications[0].investigation_recommendations = [
    {
      recommendation_id: "REC-1",
      description: "Test recommendation",
      reason: "Test reason",
      related_evidence_ids: ["EV-1"]
    }
  ];
}, true);

runTest("Reject deprecated framework in active classification", b => {
  b.frameworks[0].status = "deprecated";
});

runTest("Reject deprecated rule in audit snapshot", b => {
  b.rules[0].status = "deprecated";
});

runTest("Reject framework version mismatch", b => {
  b.audit_snapshots[0].framework_version = "9.9.9";
});

runTest("Reject rule version mismatch", b => {
  b.audit_snapshots[0].rule_versions[0].rule_version = "9.9.9";
});

runTest("Reject duplicate evidence identifiers", b => {
  b.evidence.push({ ...b.evidence[0] });
});

runTest("Reject unknown evidence with a non-null value", b => {
  b.evidence.find(x => x.evidence_id === "EV-UNKNOWN").value = "unexpected";
});

runTest("Reject not_assessed evidence with a non-null value", b => {
  b.evidence.find(x => x.evidence_id === "EV-NOT-ASSESSED").value = "unexpected";
});

runTest("Reject known_negative evidence without a value", b => {
  delete b.evidence.find(x => x.evidence_id === "EV-NEGATIVE").value;
});

// Verify that unknown, not_assessed and known_negative remain distinct.
runTest("Preserve unknown, not_assessed and known_negative states", b => {
  const states = b.evidence
    .filter(x => x.evidence_id.startsWith("EV-"))
    .map(x => x.data_status);

  if (
    !states.includes("unknown") ||
    !states.includes("not_assessed") ||
    !states.includes("known_negative") ||
    new Set(states).size !== states.length
  ) {
    throw new Error("Evidence states are not distinct");
  }
}, true);

console.log("\n--------------------------------");
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  console.error("\nCROSS-SCHEMA VALIDATION FAILED");
  process.exitCode = 1;
} else {
  console.log("\nALL CROSS-SCHEMA TESTS PASSED");
}
