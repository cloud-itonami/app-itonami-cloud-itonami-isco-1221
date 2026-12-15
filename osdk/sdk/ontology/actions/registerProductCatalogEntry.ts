import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProductCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityCeiling: {
      displayName: 'AuthorityCeiling';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    priceFloor: {
      displayName: 'PriceFloor';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    productId: {
      displayName: 'ProductId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productName: {
      displayName: 'ProductName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new product with its authority ceiling and price floor into the governed catalog.
   */
  export interface Params {
    readonly authorityCeiling: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly priceFloor: ActionParam.PrimitiveType<'double'>;

    readonly productId: ActionParam.PrimitiveType<'string'>;

    readonly productName: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new product with its authority ceiling and price floor into the governed catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProductCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProductCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new product with its authority ceiling and price floor into the governed catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} authorityCeiling
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"double">} priceFloor
 * @param {ActionParam.PrimitiveType<"string">} productId
 * @param {ActionParam.PrimitiveType<"string">} productName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProductCatalogEntry extends ActionDefinition<registerProductCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProductCatalogEntry';
    description: 'Register a new product with its authority ceiling and price floor into the governed catalog.';
    displayName: 'Register Product Catalog Entry';
    modifiedEntities: {
      ProductCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProductCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-product-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-product-catalog-entry';

    signatures: registerProductCatalogEntry.Signatures;
  };
  apiName: 'registerProductCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-product-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProductCatalogEntry: registerProductCatalogEntry = {
  apiName: 'registerProductCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-product-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
