import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8691 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeekerIntake = defineObject({
  apiName: "SeekerIntake",
  displayName: "Seeker Intake Record",
  pluralDisplayName: "Seeker Intake Records",
  description: "Initial registration record capturing a health-service seeker's basic needs and contact information at the point of entry into the navigation system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seekerAlias: str(),
    intakeTimestamp: ts(),
    primaryNeedCategory: str(),
    urgencyLevel: int(),
    consentGranted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEligibilityAssessment = defineObject({
  apiName: "EligibilityAssessment",
  displayName: "Eligibility Determination",
  pluralDisplayName: "Eligibility Determinations",
  description: "Structured assessment evaluating whether a seeker qualifies for referral services based on insurance coverage, geographic constraints, and provider availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentTimestamp: ts(),
    coverageStatus: str(),
    geographicMatchScore: dbl(),
    determinationResult: str(),
    reviewerOperatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUrgentHealthRiskScreen = defineObject({
  apiName: "UrgentHealthRiskScreen",
  displayName: "Urgent Health Risk Screening",
  pluralDisplayName: "Urgent Health Risk Screenings",
  description: "Triage record identifying acute health risks that require immediate referral escalation beyond standard navigation timelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningTimestamp: ts(),
    riskFactorCode: str(),
    riskSeverity: int(),
    escalationTriggered: bool(),
    screeningMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReferralFinalization = defineObject({
  apiName: "ReferralFinalization",
  displayName: "Referral Finalization Record",
  pluralDisplayName: "Referral Finalization Records",
  description: "Terminal record documenting the completed referral from seeker to a qualified provider, including provider selection rationale and handoff confirmation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    finalizationTimestamp: ts(),
    providerOrganizationId: str(),
    referralChannel: str(),
    handoffConfirmed: bool(),
    expectedFollowUpDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHealthInformationDisclosure = defineObject({
  apiName: "HealthInformationDisclosure",
  displayName: "Health Information Disclosure",
  pluralDisplayName: "Health Information Disclosures",
  description: "Audit record tracking what health information was disclosed, to whom, under what authority, and when, ensuring transparency and data-governance compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureTimestamp: ts(),
    disclosedDataCategory: str(),
    recipientAuthority: str(),
    disclosureBasis: str(),
    retentionPeriodDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNavigationOperator = defineObject({
  apiName: "NavigationOperator",
  displayName: "Navigation Operator",
  pluralDisplayName: "Navigation Operators",
  description: "Entity representing a qualified operator or organization authorized to run the health-access-navigation actor, including their governance credentials and operational scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorAlias: str(),
    governanceLevel: str(),
    operationalScope: str(),
    activationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeekerIntakeToEligibilityAssessment = defineLink({
  apiName: "seekerIntakeToEligibilityAssessment",
  one: {
    object: objSeekerIntake,
    metadata: {
      apiName: "eligibilityAssessments",
      displayName: "eligibilityAssessments",
      pluralDisplayName: "eligibilityAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityAssessment,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEligibilityAssessmentToReferralFinalization = defineLink({
  apiName: "eligibilityAssessmentToReferralFinalization",
  one: {
    object: objEligibilityAssessment,
    metadata: {
      apiName: "referralFinalizations",
      displayName: "referralFinalizations",
      pluralDisplayName: "referralFinalizations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReferralFinalization,
    metadata: {
      apiName: "sourceAssessment",
      displayName: "sourceAssessment",
      pluralDisplayName: "sourceAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeekerIntakeToUrgentHealthRiskScreen = defineLink({
  apiName: "seekerIntakeToUrgentHealthRiskScreen",
  one: {
    object: objSeekerIntake,
    metadata: {
      apiName: "riskScreens",
      displayName: "riskScreens",
      pluralDisplayName: "riskScreens",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUrgentHealthRiskScreen,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferralFinalizationToHealthInformationDisclosur = defineLink({
  apiName: "referralFinalizationToHealthInformationDisclosur",
  one: {
    object: objReferralFinalization,
    metadata: {
      apiName: "disclosures",
      displayName: "disclosures",
      pluralDisplayName: "disclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHealthInformationDisclosure,
    metadata: {
      apiName: "sourceReferral",
      displayName: "sourceReferral",
      pluralDisplayName: "sourceReferral",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNavigationOperatorToEligibilityAssessment = defineLink({
  apiName: "navigationOperatorToEligibilityAssessment",
  one: {
    object: objNavigationOperator,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEligibilityAssessment,
    metadata: {
      apiName: "reviewingOperator",
      displayName: "reviewingOperator",
      pluralDisplayName: "reviewingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSeekerIntake = defineCreateObjectAction({
  objectType: objSeekerIntake,
  apiName: "register-seeker-intake",
  displayName: "Register Seeker Intake",
  description: "Creates a new SeekerIntake record when a health-service seeker first contacts the navigation system, capturing primary need and consent status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seekerAlias: reqStr(),
    intakeTimestamp: reqTs(),
    primaryNeedCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteEligibilityDetermination = defineCreateObjectAction({
  objectType: objEligibilityAssessment,
  apiName: "complete-eligibility-determination",
  displayName: "Complete Eligibility Determination",
  description: "Finalizes an eligibility assessment by evaluating coverage, geographic match, and provider availability, producing a determination result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentTimestamp: reqTs(),
    coverageStatus: reqStr(),
    geographicMatchScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateUrgentHealthRisk = defineCreateObjectAction({
  objectType: objUrgentHealthRiskScreen,
  apiName: "escalate-urgent-health-risk",
  displayName: "Escalate Urgent Health Risk",
  description: "Flags an urgent health risk screening record for immediate escalation when severity reaches critical threshold, bypassing standard referral timelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningTimestamp: reqTs(),
    riskFactorCode: reqStr(),
    riskSeverity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeReferralHandoff = defineCreateObjectAction({
  objectType: objReferralFinalization,
  apiName: "finalize-referral-handoff",
  displayName: "Finalize Referral Handoff",
  description: "Confirms and finalizes a referral to a qualified provider organization, recording the channel, handoff confirmation, and expected follow-up.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    finalizationTimestamp: reqTs(),
    providerOrganizationId: reqStr(),
    referralChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHealthInformationDisclosure = defineCreateObjectAction({
  objectType: objHealthInformationDisclosure,
  apiName: "record-health-information-disclosure",
  displayName: "Record Health Information Disclosure",
  description: "Logs a health-information disclosure event with recipient authority, disclosure basis, and retention period for audit compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureTimestamp: reqTs(),
    disclosedDataCategory: reqStr(),
    recipientAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateNavigationOperator = defineCreateObjectAction({
  objectType: objNavigationOperator,
  apiName: "activate-navigation-operator",
  displayName: "Activate Navigation Operator",
  description: "Activates a navigation operator entity, assigning governance level and operational scope to enable them to process seeker navigations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorAlias: reqStr(),
    governanceLevel: reqStr(),
    operationalScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
