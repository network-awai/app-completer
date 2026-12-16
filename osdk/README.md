<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-completer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-completer-v1`
- **Display Name**: App Completer Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appCompleterOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appCompleterOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CompleterArtifact` (PK: `entityId`) — A published WASM artifact (resolve or score) produced by the ClojureScript pipeline and registered in the AIUEOS dApp layer.
- `ResolvePipeline` (PK: `entityId`) — The ClojureScript pipeline definition and WASM compilation target for the completer-resolve dApp (aiueos/completer_resolve).
- `ScorePipeline` (PK: `entityId`) — The ClojureScript pipeline definition and WASM compilation target for the completer-score dApp (aiueos/completer_score).
- `KotobaRegistry` (PK: `entityId`) — The Kotoba S-form registry that governs ontology object types, link types, and action types for the app-completer domain.
- `McpComponent` (PK: `entityId`) — A Model Context Protocol component deployed via Cloudflare Workers (wrangler) to expose completer capabilities as MCP tools.
- `ComplianceAssessment` (PK: `entityId`) — A BPMN-driven compliance evaluation run against the app-completer pipeline artifacts and deployment posture.
