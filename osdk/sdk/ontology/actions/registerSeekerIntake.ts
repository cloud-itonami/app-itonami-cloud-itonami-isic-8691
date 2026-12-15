import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSeekerIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentGranted: {
      displayName: 'ConsentGranted';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    primaryNeedCategory: {
      displayName: 'PrimaryNeedCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seekerAlias: {
      displayName: 'SeekerAlias';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new SeekerIntake record when a health-service seeker first contacts the navigation system, capturing primary need and consent status.
   */
  export interface Params {
    readonly consentGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly primaryNeedCategory: ActionParam.PrimitiveType<'string'>;

    readonly seekerAlias: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new SeekerIntake record when a health-service seeker first contacts the navigation system, capturing primary need and consent status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSeekerIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSeekerIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new SeekerIntake record when a health-service seeker first contacts the navigation system, capturing primary need and consent status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [consentGranted]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} primaryNeedCategory
 * @param {ActionParam.PrimitiveType<"string">} seekerAlias
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSeekerIntake extends ActionDefinition<registerSeekerIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSeekerIntake';
    description: 'Creates a new SeekerIntake record when a health-service seeker first contacts the navigation system, capturing primary need and consent status.';
    displayName: 'Register Seeker Intake';
    modifiedEntities: {
      SeekerIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSeekerIntake.ParamsDefinition;
    rid: 'ri.action.register-seeker-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-seeker-intake';

    signatures: registerSeekerIntake.Signatures;
  };
  apiName: 'registerSeekerIntake';
  type: 'action';
  unsanitizedApiName: 'register-seeker-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSeekerIntake: registerSeekerIntake = {
  apiName: 'registerSeekerIntake',
  type: 'action',
  unsanitizedApiName: 'register-seeker-intake',
  osdkMetadata: $osdkMetadata,
};
