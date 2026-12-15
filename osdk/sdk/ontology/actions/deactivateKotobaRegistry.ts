import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateKotobaRegistry {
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registryVersion: {
      displayName: 'RegistryVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleCount: {
      displayName: 'RuleCount';
      multiplicity: false;
      nullable: false;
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
   * Sets isActive to false on a KotobaRegistry, preventing new compliance assessments from referencing it.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated: ActionParam.PrimitiveType<'timestamp'>;

    readonly registryVersion: ActionParam.PrimitiveType<'string'>;

    readonly ruleCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a KotobaRegistry, preventing new compliance assessments from referencing it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateKotobaRegistry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateKotobaRegistry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a KotobaRegistry, preventing new compliance assessments from referencing it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastUpdated
 * @param {ActionParam.PrimitiveType<"string">} registryVersion
 * @param {ActionParam.PrimitiveType<"integer">} ruleCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateKotobaRegistry extends ActionDefinition<deactivateKotobaRegistry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateKotobaRegistry';
    description: 'Sets isActive to false on a KotobaRegistry, preventing new compliance assessments from referencing it.';
    displayName: 'Deactivate Kotoba Registry';
    modifiedEntities: {
      KotobaRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateKotobaRegistry.ParamsDefinition;
    rid: 'ri.action.deactivate-kotoba-registry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-kotoba-registry';

    signatures: deactivateKotobaRegistry.Signatures;
  };
  apiName: 'deactivateKotobaRegistry';
  type: 'action';
  unsanitizedApiName: 'deactivate-kotoba-registry';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateKotobaRegistry: deactivateKotobaRegistry = {
  apiName: 'deactivateKotobaRegistry',
  type: 'action',
  unsanitizedApiName: 'deactivate-kotoba-registry',
  osdkMetadata: $osdkMetadata,
};
