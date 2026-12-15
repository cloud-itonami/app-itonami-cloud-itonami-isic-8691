import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeReferralHandoff {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedFollowUpDays: {
      displayName: 'ExpectedFollowUpDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    finalizationTimestamp: {
      displayName: 'FinalizationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffConfirmed: {
      displayName: 'HandoffConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    providerOrganizationId: {
      displayName: 'ProviderOrganizationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    referralChannel: {
      displayName: 'ReferralChannel';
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
   * Confirms and finalizes a referral to a qualified provider organization, recording the channel, handoff confirmation, and expected follow-up.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedFollowUpDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly finalizationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly providerOrganizationId: ActionParam.PrimitiveType<'string'>;

    readonly referralChannel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms and finalizes a referral to a qualified provider organization, recording the channel, handoff confirmation, and expected follow-up.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeReferralHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeReferralHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms and finalizes a referral to a qualified provider organization, recording the channel, handoff confirmation, and expected follow-up.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [expectedFollowUpDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [handoffConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} providerOrganizationId
 * @param {ActionParam.PrimitiveType<"string">} referralChannel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeReferralHandoff extends ActionDefinition<finalizeReferralHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeReferralHandoff';
    description: 'Confirms and finalizes a referral to a qualified provider organization, recording the channel, handoff confirmation, and expected follow-up.';
    displayName: 'Finalize Referral Handoff';
    modifiedEntities: {
      ReferralFinalization: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeReferralHandoff.ParamsDefinition;
    rid: 'ri.action.finalize-referral-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-referral-handoff';

    signatures: finalizeReferralHandoff.Signatures;
  };
  apiName: 'finalizeReferralHandoff';
  type: 'action';
  unsanitizedApiName: 'finalize-referral-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeReferralHandoff: finalizeReferralHandoff = {
  apiName: 'finalizeReferralHandoff',
  type: 'action',
  unsanitizedApiName: 'finalize-referral-handoff',
  osdkMetadata: $osdkMetadata,
};
