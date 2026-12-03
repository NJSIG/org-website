# Repository Structure: Components & Payload Architecture

## Overview

This project uses a context-oriented directory structure to organize components and Payload CMS customizations.

The primary goal is to keep related functionality together while maintaining clear boundaries between:

Foundational UI components and design system primitives.
Public-facing CMS content rendering.
Custom application dashboard components.
Payload admin customizations.
Payload field and Global definitions.

Rather than organizing all React components into a single flat directory, components are grouped by their responsibility and the context in which they are used.

## Directory Structure
```text
src/
├── admin/
│   ├── views/              # Custom Payload admin views
│   └── components/         # Components used by custom admin views
│
├── components/
│   ├── primitives/         # Foundational UI components (Shadcn)
│   ├── shared/             # Components shared across application contexts
│   │
│   ├── cms/                # Public-facing CMS rendering components
│   │   ├── blocks/         # Payload content block renderers
│   │   ├── layout/         # CMS-related layout components
│   │   ├── media/          # Content media components
│   │   └── typography/     # Content typography components
│   │
│   └── dashboard/          # Custom application dashboard components
│       ├── layout/
│       └── ...
│
├── fields/                 # Payload field definitions and custom implementations
│
├── globals/                # Payload Global definitions
│
└── ...
```

## Directory Responsibilities

### `admin/`

Contains customizations to the Payload CMS admin interface.

This directory is specifically for components and views that extend or customize Payload's built-in administration experience.

```text
admin/
├── views/
│   ├── dashboard/
│   └── analytics/
│
└── components/
    ├── dashboard-stats/
    └── custom-navigation/
```

Keep Payload admin customizations separate from the application's own dashboard components. Although both may contain similar UI elements, they serve different interfaces and have different responsibilities.

### `components/primitives/`

Contains foundational UI components, primarily based on Shadcn.

These components provide the building blocks for the rest of the application's UI and should remain relatively independent of application-specific business logic.

Examples include:

- Buttons
- Inputs
- Dialogs
- Selects
- Dropdowns
- Tooltips
- Popovers

These components should be focused and reusable. Avoid placing application-specific components or business logic in this directory.

### `components/shared/`

Contains reusable components that are shared across different application contexts.

A component belongs here when it is genuinely used in multiple areas of the application, such as the CMS frontend and custom dashboard.

Examples include:

- Logo
- Container
- Loading states
- Empty states
- Generic reusable UI elements

Avoid moving components here simply because they might be reused in the future. Components should generally start in the context where they are used and be promoted to shared/ when actual reuse emerges.

### `components/cms/`

Contains components responsible for rendering public-facing CMS content.

This includes Payload block renderers, content layouts, typography, and media components.

```text
components/cms/
├── blocks/
│   ├── hero/
│   ├── content-grid/
│   └── call-to-action/
│
├── layout/
├── media/
└── typography/
```

#### Blocks

The `blocks/` directory contains React components responsible for rendering Payload content blocks.

Where practical, mirror the structure of Payload's block definitions so that each block has an obvious corresponding frontend implementation.

Individual blocks can colocate their implementation details:

```text
blocks/
└── hero/
    ├── component.tsx
    ├── types.ts
    └── components/
        ├── hero-image.tsx
        └── hero-content.tsx
```

This keeps block-specific components, types, and supporting logic together without unnecessarily expanding the global component hierarchy.

### `components/dashboard/`

Contains components used exclusively by the custom application dashboard.

These are separate from Payload's own admin interface and are intended for application-specific functionality.

Initially, components can be grouped by responsibility:

```text
dashboard/
├── layout/
├── tables/
├── forms/
└── widgets/
```

As the dashboard space grows, feature-based organization can be introduced:

```text
dashboard/
├── users/
│   ├── user-table.tsx
│   ├── user-form.tsx
│   └── user-filters.tsx
│
├── products/
│   ├── product-table.tsx
│   └── product-form.tsx
│
└── analytics/
    └── revenue-chart.tsx
```

Responsibility-based and feature-based organization can coexist where appropriate.

### `fields/`

Contains Payload field definitions and their associated custom implementations.

Payload fields are more than React components. They can include configuration, validation, hooks, custom admin components, and supporting utilities.

Keeping them outside `components/` reflects their role in defining the CMS schema rather than rendering application UI.

Example:

```text
fields/
├── color/
│   ├── config.ts
│   ├── component.tsx
│   └── index.ts
│
├── icon/
│   ├── config.ts
│   ├── component.tsx
│   └── index.ts
│
└── link/
    ├── config.ts
    └── index.ts
```

### `globals/`

Contains Payload Global definitions.

Globals are schema-level constructs that define site-wide content and configuration managed through Payload.

Examples include:

- Header
- Footer
- Site settings
- Navigation
- Global SEO settings

Example:

```text
globals/
├── header/
│   ├── config.ts
│   └── index.ts
│
├── footer/
│   ├── config.ts
│   └── index.ts
│
└── settings/
    ├── config.ts
    └── index.ts
```

Keep Global definitions separate from their frontend rendering components.

For example:

`globals/header/` defines the Payload Header Global, including its fields, access control, and hooks.
`components/cms/layout/header.tsx` renders the actual public-facing website header.

Although these implementations are related, they have distinct responsibilities.

### Organizational Conventions

The following conventions should guide where new components and functionality are added.

| Location | Responsibility |
|----------|----------------|
| `admin/` | 	Customizations to Payload's admin interface |
| `components/primitives/` | 	Foundational UI and Shadcn components |
| `components/shared/` | 	Components reused across application contexts |
| `components/cms/` | 	Public-facing CMS content rendering |
| `components/dashboard/` | 	Custom application dashboard |
| `fields/` | 	Payload field definitions and implementations |
| `globals/` | 	Payload Global definitions |

### General Principles

- Organize by context first. Keep CMS, dashboard, and Payload admin functionality separate.
- Keep primitives independent. Foundational UI components should not depend on Payload, dashboard features, or application-specific business logic.
- Colocate related functionality. Keep component-specific types, styles, utilities, and sub-components close to the components that use them.
- Prefer actual reuse over anticipated reuse. Don't introduce unnecessary abstractions or move components into shared/ prematurely.
- Keep Payload configuration separate from application UI. Field and Global definitions belong in their respective top-level directories.
- Allow organizational patterns to evolve. Larger areas of the application can adopt feature-based organization as complexity increases.

### Architectural Philosophy

The project follows a context-oriented structure at the top level, with responsibility-based and feature-based organization within individual contexts.

The intention is to provide clear boundaries without introducing unnecessary architectural complexity.

Not every component needs to be globally reusable, and similar-looking components do not necessarily need to share an implementation. Components should be organized according to their actual responsibilities and dependencies.

This structure should remain flexible as the application grows while preserving a predictable and discoverable codebase.
