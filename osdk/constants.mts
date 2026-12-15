export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4311" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-431-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.demolitionoperationscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4311" as const;
export const ONTOLOGY_DISPLAY_NAME = "Demolition Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4311 demolition-project operations coordination, governing proposal-only workflows between a Demolition Advisor, a Demolition Governor, and site operators without equipment-con" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/demolition-operations-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DemolitionProject": "entityId",
  "DemolitionProposal": "entityId",
  "DemolitionGovernorDecision": "entityId",
  "HazmatSurvey": "entityId",
  "OperatorNotification": "entityId",
  "DemolitionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-demolition-proposal": {
    "objectType": "DemolitionProposal",
    "primaryKey": "entityId"
  },
  "review-governor-decision": {
    "objectType": "DemolitionGovernorDecision",
    "primaryKey": "entityId"
  },
  "complete-hazmat-survey": {
    "objectType": "HazmatSurvey",
    "primaryKey": "entityId"
  },
  "dispatch-operator-notification": {
    "objectType": "OperatorNotification",
    "primaryKey": "entityId"
  },
  "advance-demolition-phase": {
    "objectType": "DemolitionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
