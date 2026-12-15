import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateUrgentHealthRisk {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    escalationTriggered: {
      displayName: 'EscalationTriggered';
      multiplicity: false;
      nullable: true;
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
    riskFactorCode: {
      displayName: 'RiskFactorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskSeverity: {
      displayName: 'RiskSeverity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    screeningMethod: {
      displayName: 'ScreeningMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Flags an urgent health risk screening record for immediate escalation when severity reaches critical threshold, bypassing standard referral timelines.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationTriggered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly riskFactorCode: ActionParam.PrimitiveType<'string'>;

    readonly riskSeverity: ActionParam.PrimitiveType<'integer'>;

    readonly screeningMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an urgent health risk screening record for immediate escalation when severity reaches critical threshold, bypassing standard referral timelines.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateUrgentHealthRisk.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateUrgentHealthRisk.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an urgent health risk screening record for immediate escalation when severity reaches critical threshold, bypassing standard referral timelines.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalationTriggered]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} riskFactorCode
 * @param {ActionParam.PrimitiveType<"integer">} riskSeverity
 * @param {ActionParam.PrimitiveType<"string">} [screeningMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateUrgentHealthRisk extends ActionDefinition<escalateUrgentHealthRisk.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateUrgentHealthRisk';
    description: 'Flags an urgent health risk screening record for immediate escalation when severity reaches critical threshold, bypassing standard referral timelines.';
    displayName: 'Escalate Urgent Health Risk';
    modifiedEntities: {
      UrgentHealthRiskScreen: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateUrgentHealthRisk.ParamsDefinition;
    rid: 'ri.action.escalate-urgent-health-risk';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-urgent-health-risk';

    signatures: escalateUrgentHealthRisk.Signatures;
  };
  apiName: 'escalateUrgentHealthRisk';
  type: 'action';
  unsanitizedApiName: 'escalate-urgent-health-risk';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateUrgentHealthRisk: escalateUrgentHealthRisk = {
  apiName: 'escalateUrgentHealthRisk',
  type: 'action',
  unsanitizedApiName: 'escalate-urgent-health-risk',
  osdkMetadata: $osdkMetadata,
};
