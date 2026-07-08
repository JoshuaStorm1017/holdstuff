export const APP_CONFIG = {
  "slug": "holdstuff",
  "name": "HoldStuff",
  "description": "Self-hosted legal hold and eDiscovery preservation operations with matters, custodians, notices, collections, data sources, tasks, audit history, and open exports.",
  "port": 4190,
  "dataEnv": "HOLDSTUFF_DATA",
  "dataFile": "holdstuff.json",
  "primaryCollection": "matters",
  "primaryLabel": "Matter",
  "displayDateField": "preservationDeadline",
  "theme": {
    "accent": "#0f766e",
    "accentDark": "#0f766e",
    "highlight": "#4f46e5",
    "danger": "#dc2626"
  },
  "workspaceFields": [
    {
      "name": "organizationName",
      "label": "Organization",
      "type": "text",
      "required": true
    },
    {
      "name": "defaultHoldLanguage",
      "label": "Default hold language",
      "type": "textarea",
      "required": true
    },
    {
      "name": "escalationPolicy",
      "label": "Escalation policy",
      "type": "textarea",
      "required": true
    },
    {
      "name": "jurisdictions",
      "label": "Jurisdictions",
      "type": "tags",
      "required": true
    },
    {
      "name": "owners",
      "label": "Owners",
      "type": "tags",
      "required": true
    }
  ],
  "collections": [
    {
      "key": "matters",
      "label": "Matters",
      "navLabel": "Matters",
      "singular": "Matter",
      "prefix": "mat",
      "description": "Legal matters with preservation scope, deadline, owner, status, risk, counsel, and tags.",
      "displayField": "title",
      "defaultSort": "preservationDeadline:asc",
      "filters": [
        "status",
        "riskTier",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Matter",
          "type": "text",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "matterType",
          "label": "Hold type",
          "type": "select",
          "options": [
            "Litigation hold",
            "Regulatory inquiry",
            "Internal investigation",
            "Employment dispute",
            "Contract dispute"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Active",
            "Notice drafting",
            "Collecting",
            "Review",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "riskTier",
          "label": "Risk tier",
          "type": "select",
          "options": [
            "Low",
            "Medium",
            "High",
            "Critical"
          ],
          "required": true
        },
        {
          "name": "jurisdiction",
          "label": "Jurisdiction",
          "type": "select",
          "options": [
            "US Federal",
            "Michigan",
            "California",
            "New York",
            "EU"
          ],
          "required": true
        },
        {
          "name": "outsideCounsel",
          "label": "Outside counsel",
          "type": "text",
          "required": true
        },
        {
          "name": "preservationDeadline",
          "label": "Preservation deadline",
          "type": "date",
          "required": true
        },
        {
          "name": "scope",
          "label": "Scope",
          "type": "textarea",
          "required": true
        },
        {
          "name": "tags",
          "label": "Tags",
          "type": "tags"
        }
      ]
    },
    {
      "key": "custodians",
      "label": "Custodians",
      "navLabel": "Custodians",
      "singular": "Custodian",
      "prefix": "cus",
      "description": "People under hold with acknowledgement, escalation, department, manager, and notes.",
      "displayField": "title",
      "defaultSort": "escalationDate:asc",
      "filters": [
        "acknowledgementStatus",
        "department",
        "matterId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Custodian",
          "type": "text",
          "required": true
        },
        {
          "name": "matterId",
          "label": "Matter",
          "type": "relation",
          "collection": "matters",
          "required": true
        },
        {
          "name": "email",
          "label": "Email",
          "type": "email",
          "required": true
        },
        {
          "name": "department",
          "label": "Department",
          "type": "select",
          "options": [
            "Finance",
            "Sales",
            "Engineering",
            "People",
            "Operations"
          ],
          "required": true
        },
        {
          "name": "manager",
          "label": "Manager",
          "type": "text",
          "required": true
        },
        {
          "name": "acknowledgementStatus",
          "label": "Acknowledgement",
          "type": "select",
          "options": [
            "Not sent",
            "Sent",
            "Acknowledged",
            "Escalated",
            "Released"
          ],
          "required": true
        },
        {
          "name": "escalationDate",
          "label": "Escalation date",
          "type": "date",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "notices",
      "label": "Notices",
      "navLabel": "Notices",
      "singular": "Notice",
      "prefix": "not",
      "description": "Hold notices with version, audience, sent date, due date, delivery status, and language summary.",
      "displayField": "title",
      "defaultSort": "dueDate:asc",
      "filters": [
        "deliveryStatus",
        "audience",
        "matterId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Notice",
          "type": "text",
          "required": true
        },
        {
          "name": "matterId",
          "label": "Matter",
          "type": "relation",
          "collection": "matters",
          "required": true
        },
        {
          "name": "audience",
          "label": "Audience",
          "type": "select",
          "options": [
            "All custodians",
            "Executives",
            "Finance custodians",
            "Engineering custodians",
            "Third parties"
          ],
          "required": true
        },
        {
          "name": "version",
          "label": "Version",
          "type": "text",
          "required": true
        },
        {
          "name": "sentDate",
          "label": "Sent date",
          "type": "date",
          "required": true
        },
        {
          "name": "dueDate",
          "label": "Due date",
          "type": "date",
          "required": true
        },
        {
          "name": "deliveryStatus",
          "label": "Delivery status",
          "type": "select",
          "options": [
            "Draft",
            "Sent",
            "Partially acknowledged",
            "Escalated",
            "Closed"
          ],
          "required": true
        },
        {
          "name": "languageSummary",
          "label": "Language summary",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "collections",
      "label": "Collections",
      "navLabel": "Collections",
      "singular": "Collection",
      "prefix": "col",
      "description": "Collection work with source, custodian, date range, status, owner, chain-of-custody notes, and export path.",
      "displayField": "title",
      "defaultSort": "collectionDate:desc",
      "filters": [
        "status",
        "source",
        "matterId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Collection",
          "type": "text",
          "required": true
        },
        {
          "name": "matterId",
          "label": "Matter",
          "type": "relation",
          "collection": "matters",
          "required": true
        },
        {
          "name": "custodianId",
          "label": "Custodian",
          "type": "relation",
          "collection": "custodians",
          "required": true
        },
        {
          "name": "source",
          "label": "Source",
          "type": "select",
          "options": [
            "Microsoft 365",
            "Google Workspace",
            "Slack",
            "Endpoint",
            "Shared drive",
            "Database"
          ],
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Queued",
            "In progress",
            "QA review",
            "Complete",
            "Exception"
          ],
          "required": true
        },
        {
          "name": "collectionDate",
          "label": "Collection date",
          "type": "date",
          "required": true
        },
        {
          "name": "dateRange",
          "label": "Date range",
          "type": "text",
          "required": true
        },
        {
          "name": "collectionOwner",
          "label": "Collection owner",
          "type": "text",
          "required": true
        },
        {
          "name": "exportPath",
          "label": "Export path",
          "type": "url",
          "required": true
        },
        {
          "name": "chainOfCustody",
          "label": "Chain of custody",
          "type": "textarea",
          "required": true
        }
      ]
    },
    {
      "key": "dataSources",
      "label": "Data Sources",
      "navLabel": "Data Sources",
      "singular": "Data Source",
      "prefix": "src",
      "description": "Systems under hold with owners, connectors, retention overrides, and preservation status.",
      "displayField": "title",
      "defaultSort": "updatedAt:desc",
      "filters": [
        "preservationStatus",
        "systemOwner",
        "matterId"
      ],
      "fields": [
        {
          "name": "title",
          "label": "System",
          "type": "text",
          "required": true
        },
        {
          "name": "matterId",
          "label": "Matter",
          "type": "relation",
          "collection": "matters",
          "required": true
        },
        {
          "name": "systemOwner",
          "label": "System owner",
          "type": "text",
          "required": true
        },
        {
          "name": "connectorPath",
          "label": "Connector or path",
          "type": "url",
          "required": true
        },
        {
          "name": "preservationStatus",
          "label": "Preservation status",
          "type": "select",
          "options": [
            "Scoped",
            "Hold applied",
            "Exception",
            "Released"
          ],
          "required": true
        },
        {
          "name": "retentionOverride",
          "label": "Retention override",
          "type": "boolean"
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    },
    {
      "key": "tasks",
      "label": "Tasks",
      "navLabel": "Tasks",
      "singular": "Task",
      "prefix": "tsk",
      "description": "Preservation, review, and escalation tasks connected to legal matters.",
      "displayField": "title",
      "defaultSort": "dueDate:asc",
      "filters": [
        "status",
        "priority",
        "owner"
      ],
      "fields": [
        {
          "name": "title",
          "label": "Task",
          "type": "text",
          "required": true
        },
        {
          "name": "matterId",
          "label": "Matter",
          "type": "relation",
          "collection": "matters",
          "required": true
        },
        {
          "name": "owner",
          "label": "Owner",
          "type": "text",
          "required": true
        },
        {
          "name": "status",
          "label": "Status",
          "type": "select",
          "options": [
            "Open",
            "In progress",
            "Blocked",
            "Done"
          ],
          "required": true
        },
        {
          "name": "priority",
          "label": "Priority",
          "type": "select",
          "options": [
            "Low",
            "Medium",
            "High",
            "Critical"
          ],
          "required": true
        },
        {
          "name": "dueDate",
          "label": "Due date",
          "type": "date",
          "required": true
        },
        {
          "name": "notes",
          "label": "Notes",
          "type": "textarea"
        }
      ]
    }
  ],
  "metrics": [
    {
      "key": "activeMatters",
      "label": "Active matters",
      "type": "countWhere",
      "collection": "matters",
      "where": {
        "status": {
          "not": "Closed"
        }
      },
      "helper": "Matters currently under preservation"
    },
    {
      "key": "criticalMatters",
      "label": "Critical matters",
      "type": "countWhere",
      "collection": "matters",
      "where": {
        "riskTier": "Critical"
      },
      "helper": "Highest risk active holds"
    },
    {
      "key": "pendingAcknowledgements",
      "label": "Pending acknowledgements",
      "type": "countWhere",
      "collection": "custodians",
      "where": {
        "acknowledgementStatus": [
          "Sent",
          "Escalated"
        ]
      },
      "helper": "Custodians needing follow-up"
    },
    {
      "key": "noticeDeadlines",
      "label": "Notices due soon",
      "type": "dueSoon",
      "collection": "notices",
      "dateField": "dueDate",
      "days": 14,
      "helper": "Notice acknowledgement deadlines"
    },
    {
      "key": "collectionsComplete",
      "label": "Collections complete",
      "type": "countWhere",
      "collection": "collections",
      "where": {
        "status": "Complete"
      },
      "helper": "Completed defensible collections"
    },
    {
      "key": "openTasks",
      "label": "Open tasks",
      "type": "countWhere",
      "collection": "tasks",
      "where": {
        "status": [
          "Open",
          "In progress",
          "Blocked"
        ]
      },
      "helper": "Remaining hold operations work"
    }
  ],
  "actions": [
    {
      "key": "escalateMatter",
      "label": "Escalate matter",
      "collection": "matters",
      "type": "set",
      "field": "status",
      "activity": "escalated matter into collection workflow",
      "value": "Collecting"
    },
    {
      "key": "advanceNotice",
      "label": "Advance notice",
      "collection": "notices",
      "type": "nextOption",
      "field": "deliveryStatus",
      "activity": "advanced hold notice delivery status"
    },
    {
      "key": "completeCollection",
      "label": "Complete collection",
      "collection": "collections",
      "type": "set",
      "field": "status",
      "activity": "completed legal hold collection",
      "value": "Complete"
    },
    {
      "key": "acknowledgeCustodian",
      "label": "Mark acknowledged",
      "collection": "custodians",
      "type": "set",
      "field": "acknowledgementStatus",
      "activity": "recorded custodian acknowledgement",
      "value": "Acknowledged"
    }
  ],
  "seeds": {
    "workspace": {
      "id": "workspace_holdstuff",
      "organizationName": "Northstar Legal Operations",
      "defaultHoldLanguage": "Preserve email, collaboration data, files, source materials, and device records relevant to the scoped matter until release is issued.",
      "escalationPolicy": "Escalate unacknowledged custodians after seven days, notify matter owner, and document each follow-up in activity.",
      "jurisdictions": [
        "US Federal",
        "Michigan",
        "California",
        "EU"
      ],
      "owners": [
        "J. Smith",
        "R. Chen",
        "A. Patel"
      ],
      "updatedAt": "2026-07-01T13:00:00.000Z"
    },
    "session": {
      "userId": "usr_local",
      "userName": "Local Legal Admin",
      "role": "admin"
    },
    "matters": [
      {
        "id": "mat_acme",
        "title": "Acme securities litigation",
        "owner": "J. Smith",
        "matterType": "Litigation hold",
        "status": "Active",
        "riskTier": "Critical",
        "jurisdiction": "US Federal",
        "outsideCounsel": "Benton & Hale",
        "preservationDeadline": "2026-07-12",
        "scope": "Preserve executive communications, board materials, revenue forecasts, and investor relations files for Q4 disclosure claims.",
        "tags": [
          "securities",
          "board"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "mat_breach",
        "title": "Cloud access incident",
        "owner": "R. Chen",
        "matterType": "Internal investigation",
        "status": "Collecting",
        "riskTier": "High",
        "jurisdiction": "California",
        "outsideCounsel": "Internal",
        "preservationDeadline": "2026-07-18",
        "scope": "Preserve identity logs, endpoint images, security chats, incident notes, and customer notification drafts.",
        "tags": [
          "security",
          "incident"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "mat_vendor",
        "title": "Vendor termination dispute",
        "owner": "A. Patel",
        "matterType": "Contract dispute",
        "status": "Notice drafting",
        "riskTier": "Medium",
        "jurisdiction": "Michigan",
        "outsideCounsel": "Ward Legal",
        "preservationDeadline": "2026-07-28",
        "scope": "Preserve procurement records, renewal negotiations, service tickets, invoices, and termination correspondence.",
        "tags": [
          "vendor",
          "contract"
        ],
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "custodians": [
      {
        "id": "cus_maria",
        "title": "Maria Alvarez",
        "matterId": "mat_acme",
        "email": "maria.alvarez@example.org",
        "department": "Finance",
        "manager": "J. Smith",
        "acknowledgementStatus": "Sent",
        "escalationDate": "2026-07-10",
        "notes": "Owns forecast packet and board reporting source files.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "cus_eli",
        "title": "Eli Novak",
        "matterId": "mat_breach",
        "email": "eli.novak@example.org",
        "department": "Engineering",
        "manager": "R. Chen",
        "acknowledgementStatus": "Acknowledged",
        "escalationDate": "2026-07-14",
        "notes": "Incident commander for access investigation.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "cus_priya",
        "title": "Priya Shah",
        "matterId": "mat_vendor",
        "email": "priya.shah@example.org",
        "department": "Operations",
        "manager": "A. Patel",
        "acknowledgementStatus": "Not sent",
        "escalationDate": "2026-07-19",
        "notes": "Procurement lead for disputed vendor contract.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "notices": [
      {
        "id": "not_acme_exec",
        "title": "Acme executive preservation notice",
        "matterId": "mat_acme",
        "audience": "Executives",
        "version": "v2",
        "sentDate": "2026-07-02",
        "dueDate": "2026-07-09",
        "deliveryStatus": "Partially acknowledged",
        "languageSummary": "Preserve securities disclosure communications and financial reporting materials.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "not_breach_eng",
        "title": "Cloud access engineering hold",
        "matterId": "mat_breach",
        "audience": "Engineering custodians",
        "version": "v1",
        "sentDate": "2026-07-03",
        "dueDate": "2026-07-11",
        "deliveryStatus": "Sent",
        "languageSummary": "Preserve incident response notes, access logs, endpoint images, and security channel exports.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "not_vendor_ops",
        "title": "Vendor dispute operations hold",
        "matterId": "mat_vendor",
        "audience": "All custodians",
        "version": "draft",
        "sentDate": "2026-07-06",
        "dueDate": "2026-07-17",
        "deliveryStatus": "Draft",
        "languageSummary": "Preserve procurement, invoice, renewal, and termination correspondence.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "collections": [
      {
        "id": "col_acme_email",
        "title": "Acme finance mailbox collection",
        "matterId": "mat_acme",
        "custodianId": "cus_maria",
        "source": "Microsoft 365",
        "status": "QA review",
        "collectionDate": "2026-07-05",
        "dateRange": "2025-09-01 to 2026-06-30",
        "collectionOwner": "Discovery Ops",
        "exportPath": "./exports/acme-finance-mailbox",
        "chainOfCustody": "Collected by legal ops, checksum recorded, pending counsel QA.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "col_breach_slack",
        "title": "Incident channel export",
        "matterId": "mat_breach",
        "custodianId": "cus_eli",
        "source": "Slack",
        "status": "Complete",
        "collectionDate": "2026-07-04",
        "dateRange": "2026-05-01 to 2026-07-03",
        "collectionOwner": "Security Ops",
        "exportPath": "./exports/cloud-incident-slack",
        "chainOfCustody": "Exported from workspace admin console and sealed in local evidence folder.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "col_vendor_drive",
        "title": "Vendor shared drive preservation",
        "matterId": "mat_vendor",
        "custodianId": "cus_priya",
        "source": "Shared drive",
        "status": "Queued",
        "collectionDate": "2026-07-08",
        "dateRange": "2025-01-01 to 2026-07-01",
        "collectionOwner": "Legal Ops",
        "exportPath": "./exports/vendor-drive",
        "chainOfCustody": "Queued for weekend collection after notice release.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "dataSources": [
      {
        "id": "src_m365",
        "title": "Microsoft 365 tenant",
        "matterId": "mat_acme",
        "systemOwner": "IT Ops",
        "connectorPath": "./connectors/m365-export-plan.md",
        "preservationStatus": "Hold applied",
        "retentionOverride": true,
        "notes": "Retention labels extended for scoped custodians.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "src_slack",
        "title": "Slack Enterprise Grid",
        "matterId": "mat_breach",
        "systemOwner": "Security Ops",
        "connectorPath": "./connectors/slack-legal-export.md",
        "preservationStatus": "Hold applied",
        "retentionOverride": true,
        "notes": "Incident channels locked for export.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "src_procure",
        "title": "Procurement archive",
        "matterId": "mat_vendor",
        "systemOwner": "Operations",
        "connectorPath": "./archives/procurement",
        "preservationStatus": "Scoped",
        "retentionOverride": false,
        "notes": "Shared drive and contract archive identified.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "tasks": [
      {
        "id": "tsk_acme_ack",
        "title": "Escalate Acme acknowledgement gap",
        "matterId": "mat_acme",
        "owner": "J. Smith",
        "status": "Open",
        "priority": "Critical",
        "dueDate": "2026-07-08",
        "notes": "Two executives have not acknowledged v2 notice.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "tsk_breach_qa",
        "title": "QA incident export hashes",
        "matterId": "mat_breach",
        "owner": "R. Chen",
        "status": "In progress",
        "priority": "High",
        "dueDate": "2026-07-12",
        "notes": "Confirm chain-of-custody packet before counsel transfer.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      },
      {
        "id": "tsk_vendor_scope",
        "title": "Finalize vendor custodian scope",
        "matterId": "mat_vendor",
        "owner": "A. Patel",
        "status": "Open",
        "priority": "Medium",
        "dueDate": "2026-07-15",
        "notes": "Add AP owner if invoice correspondence is in scope.",
        "archivedAt": null,
        "createdAt": "2026-07-01T13:00:00.000Z",
        "updatedAt": "2026-07-06T07:00:00.000Z"
      }
    ],
    "activity": [
      {
        "id": "act_holdstuff_1",
        "actor": "J. Smith",
        "action": "created matter",
        "entityType": "matters",
        "entityId": "mat_acme",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-03T10:00:00.000Z"
      },
      {
        "id": "act_holdstuff_2",
        "actor": "R. Chen",
        "action": "completed legal hold collection",
        "entityType": "collections",
        "entityId": "col_breach_slack",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-04T11:00:00.000Z"
      },
      {
        "id": "act_holdstuff_3",
        "actor": "A. Patel",
        "action": "updated hold notice draft",
        "entityType": "notices",
        "entityId": "not_vendor_ops",
        "metadata": {
          "seeded": true
        },
        "createdAt": "2026-07-05T12:00:00.000Z"
      }
    ]
  }
};
