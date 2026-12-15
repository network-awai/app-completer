import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildPipelineWasm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pipelineName: {
      displayName: 'PipelineName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceClojurePath: {
      displayName: 'SourceClojurePath';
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
    wasmBinaryPath: {
      displayName: 'WasmBinaryPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a recompilation of the WASM binary for a ResolvePipeline, updating buildTimestamp and resetting isOperational to false until compilation succeeds.
   */
  export interface Params {
    readonly buildTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pipelineName: ActionParam.PrimitiveType<'string'>;

    readonly sourceClojurePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmBinaryPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a recompilation of the WASM binary for a ResolvePipeline, updating buildTimestamp and resetting isOperational to false until compilation succeeds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildPipelineWasm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildPipelineWasm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a recompilation of the WASM binary for a ResolvePipeline, updating buildTimestamp and resetting isOperational to false until compilation succeeds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [buildTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"string">} pipelineName
 * @param {ActionParam.PrimitiveType<"string">} sourceClojurePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmBinaryPath
 */
export interface rebuildPipelineWasm extends ActionDefinition<rebuildPipelineWasm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildPipelineWasm';
    description: 'Triggers a recompilation of the WASM binary for a ResolvePipeline, updating buildTimestamp and resetting isOperational to false until compilation succeeds.';
    displayName: 'Rebuild Pipeline WASM';
    modifiedEntities: {
      ResolvePipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildPipelineWasm.ParamsDefinition;
    rid: 'ri.action.rebuild-pipeline-wasm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-pipeline-wasm';

    signatures: rebuildPipelineWasm.Signatures;
  };
  apiName: 'rebuildPipelineWasm';
  type: 'action';
  unsanitizedApiName: 'rebuild-pipeline-wasm';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildPipelineWasm: rebuildPipelineWasm = {
  apiName: 'rebuildPipelineWasm',
  type: 'action',
  unsanitizedApiName: 'rebuild-pipeline-wasm',
  osdkMetadata: $osdkMetadata,
};
