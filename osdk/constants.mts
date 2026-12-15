export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-bhs" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bhsmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Bhs" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bahamas Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for The Bahamas public-sector market-entry, company registry, and procurement compliance workflows, including statute catalogs, culture catalogs, and market-entry phase governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bhs-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "StatuteCatalogEntry": "entryId",
  "CultureCatalogEntry": "entryId",
  "MarketEntryPhase": "phaseId",
  "ProcurementRegistryRecord": "recordId",
  "ComplianceAuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "register-procurement-vendor": {
    "objectType": "ProcurementRegistryRecord",
    "primaryKey": "recordId"
  },
  "verify-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entryId"
  },
  "record-compliance-audit": {
    "objectType": "ComplianceAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
