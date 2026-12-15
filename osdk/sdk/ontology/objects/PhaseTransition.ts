import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SalesOperation } from './SalesOperation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PhaseTransition {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fromPhase'
    | 'governanceStatus'
    | 'isInterrupt'
    | 'operationId'
    | 'toPhase'
    | 'transitionedAt'
    | 'transitionId'
    | 'triggeredBy'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly operation: $SingleLinkAccessor<SalesOperation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FromPhase'
     */
    readonly fromPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsInterrupt'
     */
    readonly isInterrupt: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToPhase'
     */
    readonly toPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransitionedAt'
     */
    readonly transitionedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransitionId'
     */
    readonly transitionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TriggeredBy'
     */
    readonly triggeredBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PhaseTransition, PhaseTransition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhaseTransition.Props = keyof PhaseTransition.Props,
  > = $Osdk.Instance<PhaseTransition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhaseTransition.Props = keyof PhaseTransition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhaseTransition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhaseTransition';
  primaryKeyApiName: 'transitionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhaseTransition.ObjectSet;
    props: PhaseTransition.Props;
    linksType: PhaseTransition.Links;
    strictProps: PhaseTransition.StrictProps;
    requiredProps: 'transitionId';
    apiName: 'PhaseTransition';
    description: 'A record of state transitions within the langgraph StateGraph pipeline for a sales operation.';
    displayName: 'Phase Transition';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      operation: $ObjectMetadata.Link<SalesOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transitionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FromPhase'
       */
      fromPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsInterrupt'
       */
      isInterrupt: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToPhase'
       */
      toPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransitionedAt'
       */
      transitionedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransitionId'
       */
      transitionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggeredBy'
       */
      triggeredBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PhaseTransition';
    status: 'ACTIVE';
    titleProperty: 'transitionId';
    type: 'object';
    visibility: undefined;
  };
}

export const PhaseTransition = {
  type: 'object',
  apiName: 'PhaseTransition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transitionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhaseTransition',
  },
} satisfies PhaseTransition & { internalDoNotUseMetadata: { rid: string } } as PhaseTransition;
