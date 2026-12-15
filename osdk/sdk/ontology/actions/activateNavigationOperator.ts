import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateNavigationOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activationTimestamp: {
      displayName: 'ActivationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    operationalScope: {
      displayName: 'OperationalScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorAlias: {
      displayName: 'OperatorAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Activates a navigation operator entity, assigning governance level and operational scope to enable them to process seeker navigations.
   */
  export interface Params {
    readonly activationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly activeStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationalScope: ActionParam.PrimitiveType<'string'>;

    readonly operatorAlias: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a navigation operator entity, assigning governance level and operational scope to enable them to process seeker navigations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateNavigationOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateNavigationOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a navigation operator entity, assigning governance level and operational scope to enable them to process seeker navigations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [activationTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [activeStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationalScope
 * @param {ActionParam.PrimitiveType<"string">} operatorAlias
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateNavigationOperator extends ActionDefinition<activateNavigationOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateNavigationOperator';
    description: 'Activates a navigation operator entity, assigning governance level and operational scope to enable them to process seeker navigations.';
    displayName: 'Activate Navigation Operator';
    modifiedEntities: {
      NavigationOperator: {
        created: true;
        modified: false;
      };
    };
    parameters: activateNavigationOperator.ParamsDefinition;
    rid: 'ri.action.activate-navigation-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-navigation-operator';

    signatures: activateNavigationOperator.Signatures;
  };
  apiName: 'activateNavigationOperator';
  type: 'action';
  unsanitizedApiName: 'activate-navigation-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateNavigationOperator: activateNavigationOperator = {
  apiName: 'activateNavigationOperator',
  type: 'action',
  unsanitizedApiName: 'activate-navigation-operator',
  osdkMetadata: $osdkMetadata,
};
