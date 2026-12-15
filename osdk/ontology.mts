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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1221 under ADR-2608130100 and ADR-0093.",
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

export const objSalesOperation = defineObject({
  apiName: "SalesOperation",
  displayName: "Sales Operation",
  pluralDisplayName: "Sales Operations",
  description: "A single sales or marketing operation managed through the intake-advise-govern pipeline.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationName: str(),
    proposedDiscountRate: dbl(),
    finalPrice: dbl(),
    currentPhase: str(),
    isApproved: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductCatalogEntry = defineObject({
  apiName: "ProductCatalogEntry",
  displayName: "Product Catalog Entry",
  pluralDisplayName: "Product Catalog Entrys",
  description: "A registered product with authority ceilings and price floors used for discount validation.",
  primaryKeyPropertyApiName: "productId",
  titlePropertyApiName: "productId",
  implementsInterfaces: interfaceMapping,
  properties: {
    productId: str(),
    productName: str(),
    authorityCeiling: dbl(),
    priceFloor: dbl(),
    registeredAt: ts(),
    isActive: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A decision record produced by the SalesMarketingManagementGovernor during the govern-decide phase.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    governorRationale: str(),
    invariantCheckPassed: bool(),
    decidedAt: ts(),
    requiresHumanApproval: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalesActor = defineObject({
  apiName: "SalesActor",
  displayName: "Sales Actor",
  pluralDisplayName: "Sales Actors",
  description: "An actor entity in the sales management system that initiates and manages operations.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    actorRole: str(),
    identityHash: str(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhaseTransition = defineObject({
  apiName: "PhaseTransition",
  displayName: "Phase Transition",
  pluralDisplayName: "Phase Transitions",
  description: "A record of state transitions within the langgraph StateGraph pipeline for a sales operation.",
  primaryKeyPropertyApiName: "transitionId",
  titlePropertyApiName: "transitionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transitionId: str(),
    fromPhase: str(),
    toPhase: str(),
    triggeredBy: str(),
    transitionedAt: ts(),
    isInterrupt: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing governance events for compliance and traceability.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperationBelongsToProduct = defineLink({
  apiName: "operationBelongsToProduct",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "productEntries",
      displayName: "productEntries",
      pluralDisplayName: "productEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductCatalogEntry,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationHasDecision = defineLink({
  apiName: "operationHasDecision",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkActorInitiatesOperation = defineLink({
  apiName: "actorInitiatesOperation",
  one: {
    object: objSalesActor,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSalesOperation,
    metadata: {
      apiName: "initiatingActor",
      displayName: "initiatingActor",
      pluralDisplayName: "initiatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkOperationHasPhaseTransitions = defineLink({
  apiName: "operationHasPhaseTransitions",
  one: {
    object: objSalesOperation,
    metadata: {
      apiName: "phaseTransitions",
      displayName: "phaseTransitions",
      pluralDisplayName: "phaseTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhaseTransition,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionIntakeSalesOperation = defineCreateObjectAction({
  objectType: objSalesOperation,
  apiName: "intake-sales-operation",
  displayName: "Intake Sales Operation",
  description: "Create a new sales operation and transition it into the intake phase of the StateGraph pipeline.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationName: reqStr(),
    proposedDiscountRate: reqDbl(),
    finalPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateDiscountCeiling = defineCreateObjectAction({
  objectType: objSalesOperation,
  apiName: "validate-discount-ceiling",
  displayName: "Validate Discount Ceiling",
  description: "Check that the proposed discount rate does not exceed the product's registered authority ceiling. Arithmetic invariant, not negotiable.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationName: reqStr(),
    proposedDiscountRate: reqDbl(),
    finalPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidatePriceFloor = defineCreateObjectAction({
  objectType: objSalesOperation,
  apiName: "validate-price-floor",
  displayName: "Validate Price Floor",
  description: "Check that the final price does not fall below the registered price floor. Margin protection is arithmetic, not sentiment.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationName: reqStr(),
    proposedDiscountRate: reqDbl(),
    finalPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDecisionCommit = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-decision-commit",
  displayName: "Commit Governance Decision",
  description: "Commit a governance decision after all hard invariants pass, advancing the operation to the commit phase.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    invariantCheckPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDecisionHold = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "govern-decision-hold",
  displayName: "Hold Governance Decision",
  description: "Hold a governance decision when invariants fail or human-approval interrupt is triggered, pausing the operation.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    governorRationale: reqStr(),
    invariantCheckPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProductCatalogEntry = defineCreateObjectAction({
  objectType: objProductCatalogEntry,
  apiName: "register-product-catalog-entry",
  displayName: "Register Product Catalog Entry",
  description: "Register a new product with its authority ceiling and price floor into the governed catalog.",
  status: "active",
  parameterConfiguration: {
    productId: reqStr(),
    productName: reqStr(),
    authorityCeiling: reqDbl(),
    priceFloor: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
