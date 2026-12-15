import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHealthInformationDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosedDataCategory: {
      displayName: 'DisclosedDataCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosureBasis: {
      displayName: 'DisclosureBasis';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    disclosureTimestamp: {
      displayName: 'DisclosureTimestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientAuthority: {
      displayName: 'RecipientAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retentionPeriodDays: {
      displayName: 'RetentionPeriodDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Logs a health-information disclosure event with recipient authority, disclosure basis, and retention period for audit compliance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosedDataCategory: ActionParam.PrimitiveType<'string'>;

    readonly disclosureBasis?: ActionParam.PrimitiveType<'string'> | null;

    readonly disclosureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recipientAuthority: ActionParam.PrimitiveType<'string'>;

    readonly retentionPeriodDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a health-information disclosure event with recipient authority, disclosure basis, and retention period for audit compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHealthInformationDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHealthInformationDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a health-information disclosure event with recipient authority, disclosure basis, and retention period for audit compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosedDataCategory
 * @param {ActionParam.PrimitiveType<"string">} [disclosureBasis]
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosureTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recipientAuthority
 * @param {ActionParam.PrimitiveType<"integer">} [retentionPeriodDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHealthInformationDisclosure extends ActionDefinition<recordHealthInformationDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHealthInformationDisclosure';
    description: 'Logs a health-information disclosure event with recipient authority, disclosure basis, and retention period for audit compliance.';
    displayName: 'Record Health Information Disclosure';
    modifiedEntities: {
      HealthInformationDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHealthInformationDisclosure.ParamsDefinition;
    rid: 'ri.action.record-health-information-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-health-information-disclosure';

    signatures: recordHealthInformationDisclosure.Signatures;
  };
  apiName: 'recordHealthInformationDisclosure';
  type: 'action';
  unsanitizedApiName: 'record-health-information-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHealthInformationDisclosure: recordHealthInformationDisclosure = {
  apiName: 'recordHealthInformationDisclosure',
  type: 'action',
  unsanitizedApiName: 'record-health-information-disclosure',
  osdkMetadata: $osdkMetadata,
};
