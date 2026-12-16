export const REPO_FULL_NAME = "network-awai/app-completer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-completer-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appcompleterontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppCompleter" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Completer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the network-awai app-completer pipeline, covering WASM artifact lifecycle, Kotoba registry governance, MCP component deployment, and compliance assessment." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "appCompleterOntologyToRepositoryAnchor",
    "fromObject": "CompleterArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "appCompleterOntologyToCanonicalParent",
    "fromObject": "CompleterArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/app-completer-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CompleterArtifact": "entityId",
  "ResolvePipeline": "entityId",
  "ScorePipeline": "entityId",
  "KotobaRegistry": "entityId",
  "McpComponent": "entityId",
  "ComplianceAssessment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-completer-artifact": {
    "objectType": "CompleterArtifact",
    "primaryKey": "entityId"
  },
  "rebuild-pipeline-wasm": {
    "objectType": "ResolvePipeline",
    "primaryKey": "entityId"
  },
  "deploy-mcp-component": {
    "objectType": "McpComponent",
    "primaryKey": "entityId"
  },
  "deactivate-kotoba-registry": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "run-compliance-assessment": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
