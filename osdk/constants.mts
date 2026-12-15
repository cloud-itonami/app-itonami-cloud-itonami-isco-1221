export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-122-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitysalesmarketingmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Sales & Marketing Management" as const;
export const ONTOLOGY_SUMMARY = "ISCO-08 1221 ontology governing sales and marketing management operations with hard discount-ceiling and price-floor invariants enforced through a langgraph StateGraph pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-sales-marketing-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SalesOperation": "operationId",
  "ProductCatalogEntry": "productId",
  "GovernanceDecision": "decisionId",
  "SalesActor": "actorId",
  "PhaseTransition": "transitionId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "intake-sales-operation": {
    "objectType": "SalesOperation",
    "primaryKey": "operationId"
  },
  "validate-discount-ceiling": {
    "objectType": "SalesOperation",
    "primaryKey": "operationId"
  },
  "validate-price-floor": {
    "objectType": "SalesOperation",
    "primaryKey": "operationId"
  },
  "govern-decision-commit": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "govern-decision-hold": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "register-product-catalog-entry": {
    "objectType": "ProductCatalogEntry",
    "primaryKey": "productId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
