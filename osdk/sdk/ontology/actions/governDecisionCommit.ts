import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace governDecisionCommit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorRationale: {
      displayName: 'GovernorRationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    invariantCheckPassed: {
      displayName: 'InvariantCheckPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Commit a governance decision after all hard invariants pass, advancing the operation to the commit phase.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRationale: ActionParam.PrimitiveType<'string'>;

    readonly invariantCheckPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit a governance decision after all hard invariants pass, advancing the operation to the commit phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: governDecisionCommit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<governDecisionCommit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit a governance decision after all hard invariants pass, advancing the operation to the commit phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decidedAt]
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorRationale
 * @param {ActionParam.PrimitiveType<"boolean">} invariantCheckPassed
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanApproval]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface governDecisionCommit extends ActionDefinition<governDecisionCommit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'governDecisionCommit';
    description: 'Commit a governance decision after all hard invariants pass, advancing the operation to the commit phase.';
    displayName: 'Commit Governance Decision';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: governDecisionCommit.ParamsDefinition;
    rid: 'ri.action.govern-decision-commit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'govern-decision-commit';

    signatures: governDecisionCommit.Signatures;
  };
  apiName: 'governDecisionCommit';
  type: 'action';
  unsanitizedApiName: 'govern-decision-commit';
  osdkMetadata: typeof $osdkMetadata;
}

export const governDecisionCommit: governDecisionCommit = {
  apiName: 'governDecisionCommit',
  type: 'action',
  unsanitizedApiName: 'govern-decision-commit',
  osdkMetadata: $osdkMetadata,
};
