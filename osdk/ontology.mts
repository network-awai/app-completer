import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/app-completer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCompleterArtifact = defineObject({
  apiName: "CompleterArtifact",
  displayName: "Completer Artifact",
  pluralDisplayName: "Completer Artifacts",
  description: "A generated or resolved content artifact produced by the app-completer pipeline, tracked through its lifecycle from creation to publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactUri: str(),
    contentHash: str(),
    generationTimestamp: ts(),
    publicationTimestamp: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResolvePipeline = defineObject({
  apiName: "ResolvePipeline",
  displayName: "Resolve Pipeline",
  pluralDisplayName: "Resolve Pipelines",
  description: "A WASM-compiled ClojureScript pipeline responsible for resolving AI-generated content against reference corpora.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    wasmBinaryPath: str(),
    sourceClojurePath: str(),
    buildTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScorePipeline = defineObject({
  apiName: "ScorePipeline",
  displayName: "Score Pipeline",
  pluralDisplayName: "Score Pipelines",
  description: "A WASM-compiled ClojureScript pipeline that scores artifacts for quality and compliance metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    wasmBinaryPath: str(),
    sourceClojurePath: str(),
    buildTimestamp: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "The Kotoba S-form registry that defines compliance rules, type schemas, and evaluation logic for artifact validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryVersion: str(),
    ruleCount: int(),
    lastUpdated: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "Compliance Assessment",
  pluralDisplayName: "Compliance Assessments",
  description: "An evaluation record produced by the BPMN compliance evaluation process, scoring an artifact against Kotoba S-form rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    complianceScore: dbl(),
    violationCount: int(),
    assessmentTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMcpComponent = defineObject({
  apiName: "McpComponent",
  displayName: "MCP Component",
  pluralDisplayName: "MCP Components",
  description: "A Model Context Protocol component that exposes the completer pipeline as an MCP tool for AI agent integration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    endpointUrl: str(),
    deploymentTimestamp: ts(),
    isDeployed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArtifactResolvedBy = defineLink({
  apiName: "artifactResolvedBy",
  one: {
    object: objCompleterArtifact,
    metadata: {
      apiName: "resolvedArtifacts",
      displayName: "resolvedArtifacts",
      pluralDisplayName: "resolvedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResolvePipeline,
    metadata: {
      apiName: "resolvePipeline",
      displayName: "resolvePipeline",
      pluralDisplayName: "resolvePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactScoredBy = defineLink({
  apiName: "artifactScoredBy",
  one: {
    object: objCompleterArtifact,
    metadata: {
      apiName: "scoredArtifacts",
      displayName: "scoredArtifacts",
      pluralDisplayName: "scoredArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScorePipeline,
    metadata: {
      apiName: "scorePipeline",
      displayName: "scorePipeline",
      pluralDisplayName: "scorePipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArtifactAssessedAgainst = defineLink({
  apiName: "artifactAssessedAgainst",
  one: {
    object: objCompleterArtifact,
    metadata: {
      apiName: "complianceAssessments",
      displayName: "complianceAssessments",
      pluralDisplayName: "complianceAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "assessedArtifact",
      displayName: "assessedArtifact",
      pluralDisplayName: "assessedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentValidatedBy = defineLink({
  apiName: "assessmentValidatedBy",
  one: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "validatingAssessments",
      displayName: "validatingAssessments",
      pluralDisplayName: "validatingAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "kotobaRegistry",
      displayName: "kotobaRegistry",
      pluralDisplayName: "kotobaRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComponentExposesPipeline = defineLink({
  apiName: "componentExposesPipeline",
  one: {
    object: objMcpComponent,
    metadata: {
      apiName: "exposedPipelines",
      displayName: "exposedPipelines",
      pluralDisplayName: "exposedPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResolvePipeline,
    metadata: {
      apiName: "mcpComponent",
      displayName: "mcpComponent",
      pluralDisplayName: "mcpComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishCompleterArtifact = defineCreateObjectAction({
  objectType: objCompleterArtifact,
  apiName: "publish-completer-artifact",
  displayName: "Publish Completer Artifact",
  description: "Marks a CompleterArtifact as published, setting the publicationTimestamp and isPublished flag to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactUri: reqStr(),
    contentHash: reqStr(),
    generationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildPipelineWasm = defineCreateObjectAction({
  objectType: objResolvePipeline,
  apiName: "rebuild-pipeline-wasm",
  displayName: "Rebuild Pipeline WASM",
  description: "Triggers a recompilation of the WASM binary for a ResolvePipeline, updating buildTimestamp and resetting isOperational to false until compilation succeeds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    wasmBinaryPath: reqStr(),
    sourceClojurePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceAssessment = defineCreateObjectAction({
  objectType: objComplianceAssessment,
  apiName: "run-compliance-assessment",
  displayName: "Run Compliance Assessment",
  description: "Initiates a new ComplianceAssessment for an artifact by evaluating it against the active KotobaRegistry rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    complianceScore: reqDbl(),
    violationCount: reqInt(),
    assessmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMcpComponent = defineCreateObjectAction({
  objectType: objMcpComponent,
  apiName: "deploy-mcp-component",
  displayName: "Deploy MCP Component",
  description: "Deploys an McpComponent to its configured endpoint, updating deploymentTimestamp and setting isDeployed to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    endpointUrl: reqStr(),
    deploymentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateKotobaRegistry = defineCreateObjectAction({
  objectType: objKotobaRegistry,
  apiName: "deactivate-kotoba-registry",
  displayName: "Deactivate Kotoba Registry",
  description: "Sets isActive to false on a KotobaRegistry, preventing new compliance assessments from referencing it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryVersion: reqStr(),
    ruleCount: reqInt(),
    lastUpdated: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
