export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8691" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-869-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.healthaccessnavigation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8691" as const;
export const ONTOLOGY_DISPLAY_NAME = "Health Access Navigation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8691 intermediation activities covering seeker intake, eligibility determination, urgent-health-risk screening, referral finalization, and health-information disclosure." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/health-access-navigation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeekerIntake": "entityId",
  "EligibilityAssessment": "entityId",
  "UrgentHealthRiskScreen": "entityId",
  "ReferralFinalization": "entityId",
  "HealthInformationDisclosure": "entityId",
  "NavigationOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-seeker-intake": {
    "objectType": "SeekerIntake",
    "primaryKey": "entityId"
  },
  "complete-eligibility-determination": {
    "objectType": "EligibilityAssessment",
    "primaryKey": "entityId"
  },
  "escalate-urgent-health-risk": {
    "objectType": "UrgentHealthRiskScreen",
    "primaryKey": "entityId"
  },
  "finalize-referral-handoff": {
    "objectType": "ReferralFinalization",
    "primaryKey": "entityId"
  },
  "record-health-information-disclosure": {
    "objectType": "HealthInformationDisclosure",
    "primaryKey": "entityId"
  },
  "activate-navigation-operator": {
    "objectType": "NavigationOperator",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
