# PRD - AnglerHub Malang

## 1. Product Overview

### Product Name

AnglerHub Malang

### Product Type

Fishing Knowledge Base, Community Platform, Spot Directory, Event Directory, and Future SaaS Ecosystem for Anglers.

### Vision

Menjadi platform informasi memancing paling lengkap di Malang dan Jawa Timur yang menghubungkan pemancing, pemilik spot, penyelenggara event, dan toko alat pancing dalam satu ekosistem.

### Long-Term Vision

Platform akan berkembang menjadi:

* Fishing Encyclopedia
* Fishing Spot Directory
* Fishing Community
* Fishing Event Platform
* Fishing Equipment Directory
* Fishing Marketplace
* Fishing Spot Management SaaS

---

# 2. Technology Stack

## Frontend

* Next.js 16+
* TypeScript
* TailwindCSS
* Shadcn/UI
* TanStack Query
* Zustand

## Backend

* Golang
* Gin atau Echo Framework
* PostgreSQL
* Redis
* JWT Authentication

## Storage

* S3 Compatible Storage
* Cloudflare R2 (recommended)

## Search

* PostgreSQL Full Text Search
* Future: Meilisearch

## Maps

* Google Maps API
* OpenStreetMap (alternative)

---

# 3. User Roles

## Guest

Can:

* Browse fish
* Browse bait
* Browse spot
* Browse shop
* Browse event
* Read articles

Cannot:

* Review
* Comment
* Create discussion

---

## Member

Can:

* Review spot
* Review shop
* Review event
* Comment
* Create discussion
* Save favorite spot
* Save favorite fish

---

## Moderator

Can:

* Moderate comments
* Moderate reviews
* Moderate discussions

---

## Administrator

Full access.

---

# 4. Core Modules

## Fish Module

Fishing encyclopedia.

### Features

* Fish listing
* Fish detail
* Fish search
* Fish filtering
* Related bait
* Related spots

### Data

* Name
* Slug
* Scientific Name
* Description
* Habitat
* Water Type
* Activity Time
* Difficulty
* Size
* Weight
* Image
* Icon

### Relations

Fish ↔ Bait

Fish ↔ Spot

Fish ↔ Event

Fish ↔ Tags

---

## Bait Module

Fishing bait encyclopedia.

### Features

* Bait listing
* Bait detail
* Search
* Filter

### Data

* Name
* Slug
* Type
* Description
* Usage Method
* Image
* Icon

### Relations

Bait ↔ Fish

Bait ↔ Spot

Bait ↔ Event

Bait ↔ Tags

---

## Spot Module

Fishing location directory.

### Features

* Spot listing
* Spot detail
* Spot map
* Spot reviews
* Spot comments
* Fish population information
* Recommended bait information
* Related events

### Data

* Name
* Slug
* Description
* Address
* Latitude
* Longitude
* Entry Fee
* Operating Hours
* Contact
* WhatsApp
* Instagram
* Facebook
* Website

### Relations

Spot ↔ Fish

Spot ↔ Bait

Spot ↔ Event

Spot ↔ Reviews

Spot ↔ Comments

Spot ↔ Gallery

---

## Spot Fish Relation

Stores fish availability in a spot.

### Additional Metadata

* Percentage
* Average Weight
* Maximum Weight

Example:

Bandeng

* Population: 80%
* Average Weight: 1.5kg
* Max Weight: 4kg

---

## Spot Bait Relation

Stores bait effectiveness in a spot.

### Additional Metadata

* Effectiveness Score
* Notes

Example:

Lumut

* Effectiveness: 90%

---

## Shop Module

Fishing shop directory.

### Features

* Shop listing
* Shop detail
* Reviews
* Comments
* Maps

### Data

* Name
* Address
* Coordinates
* Contact
* WhatsApp
* Social Media
* Gallery

### Relations

Shop ↔ Reviews

Shop ↔ Comments

Shop ↔ Gallery

---

## Event Module

Fishing competition and gathering directory.

### Features

* Event listing
* Event detail
* Event calendar
* Related spot
* Related fish
* Related bait
* Reviews
* Comments

### Data

* Title
* Slug
* Description
* Poster
* Registration Fee
* Prize Information
* Start Date
* End Date
* Organizer
* Status

### Relations

Event ↔ Spot

Event ↔ Fish

Event ↔ Bait

Event ↔ Reviews

Event ↔ Comments

Event ↔ Gallery

---

## Article Module

SEO Content Module.

### Features

* Article listing
* Categories
* Tags
* Search

Examples:

* Best Fishing Spots in Malang
* Best Bait for Mujair
* Fishing Tips for Beginners

---

## Discussion Module

Community forum.

### Features

* Create discussion
* Reply discussion
* Like discussion
* Search discussion

Examples:

* Best Mujair Spot?
* Recommended Bait for Nila?

---

# 5. Shared Modules

## Reviews

Polymorphic Review System.

Supported Targets:

* Spot
* Shop
* Event

Fields:

* Rating
* Review Text
* User

---

## Comments

Polymorphic Comment System.

Supported Targets:

* Fish
* Bait
* Spot
* Shop
* Event
* Article
* Discussion

---

## Tags

Global tagging system.

Examples:

* air-tawar
* air-laut
* predator
* casting
* galatama

---

## Gallery

Global media system.

Supported Targets:

* Fish
* Bait
* Spot
* Shop
* Event
* Article

---

# 6. Search System

Global Search

Searchable:

* Fish
* Bait
* Spot
* Shop
* Event
* Article
* Discussion

Features:

* Full text search
* Filtering
* Sorting

---

# 7. Homepage Requirements

Homepage Sections

1. Hero Banner

2. Popular Spots

3. Popular Fish

4. Popular Baits

5. Upcoming Events

6. Latest Discussions

7. Latest Articles

8. Nearby Spots

---

# 8. SEO Requirements

Every public page must support:

* SEO Title
* SEO Description
* SEO Keywords
* OpenGraph
* Structured Data

Routes:

/fish/[slug]

/bait/[slug]

/spot/[slug]

/shop/[slug]

/event/[slug]

/article/[slug]

/discussion/[slug]

---

# 9. Database Requirements

Database Engine:

PostgreSQL

Expected Tables:

Approximately 35–50 tables.

Requirements:

* UUID primary key
* Soft delete support
* Created At
* Updated At
* Proper indexing
* Foreign key constraints

Future:

* PostGIS support

---

# 10. API Requirements

Architecture:

REST API First

Pattern:

/api/v1

Examples:

GET /api/v1/fish

GET /api/v1/fish/{slug}

GET /api/v1/spot

GET /api/v1/event

GET /api/v1/shop

---

# 11. Future Roadmap

## Phase 1

Knowledge Base

* Fish
* Bait
* Spot
* Shop
* Article

---

## Phase 2

Community

* User
* Review
* Comment
* Discussion

---

## Phase 3

Event Ecosystem

* Event
* Event Registration
* Event Leaderboard

---

## Phase 4

Marketplace

* Product Catalog
* Checkout
* Payment Gateway

---

## Phase 5

Fishing Spot SaaS

For Spot Owners:

* Spot Management
* Event Management
* Ticket Management
* Customer Management
* Analytics Dashboard

---

# 12. AI Agent Instructions

The AI agent must:

* Follow Domain Driven Design principles.
* Use Clean Architecture.
* Separate modules by business domain.
* Build backend as modular services.
* Use PostgreSQL relational modeling.
* Avoid storing relational data inside JSON columns unless necessary.
* Use UUID as primary keys.
* Generate migration files.
* Generate seeders.
* Generate OpenAPI documentation.
* Generate tests for critical modules.
* Design APIs to be extensible for future SaaS and Marketplace modules.

Success criteria:

The platform must be able to scale from a local fishing information website into a multi-tenant fishing ecosystem and SaaS platform without major database redesign.

# 13. Administration Dashboard

## Overview

The platform must provide a dedicated administration dashboard for managing all platform data.

Access:

/admin

Only:

* Administrator
* Moderator

can access the dashboard.

---

# Dashboard Overview

The dashboard homepage should display:

## Statistics

* Total Fish
* Total Bait
* Total Spots
* Total Shops
* Total Events
* Total Articles
* Total Discussions
* Total Reviews
* Total Comments
* Total Users

---

## Recent Activities

Display latest:

* New users
* New reviews
* New discussions
* New comments
* New events

---

## Content Health

Display:

* Spots without images
* Fish without bait relation
* Events without spot relation
* Shops without coordinates

This helps administrators maintain data quality.

---

# Fish Management

Features:

* Create Fish
* Edit Fish
* Delete Fish
* Search Fish
* Filter Fish

Manage:

* Information
* Images
* Icons
* Habitat
* Water Type
* Tags

Relations:

* Related Baits
* Related Spots
* Related Events

---

# Bait Management

Features:

* Create
* Update
* Delete
* Search

Manage:

* Information
* Icons
* Images
* Type
* Usage Instructions

Relations:

* Fish
* Spots
* Events

---

# Spot Management

Features:

* Create Spot
* Update Spot
* Delete Spot

Manage:

* Location
* Coordinates
* Ticket Price
* Gallery
* Contact Information
* Social Media

Relations:

* Fish Population
* Recommended Baits
* Events

Map Picker:

Admin must be able to select coordinates directly from an interactive map.

---

# Shop Management

Features:

* Create Shop
* Edit Shop
* Delete Shop

Manage:

* Address
* Contact
* Coordinates
* Gallery
* Social Media

---

# Event Management

Features:

* Create Event
* Edit Event
* Delete Event

Manage:

* Poster
* Schedule
* Registration Fee
* Prize Information
* Organizer

Relations:

* Spot
* Fish
* Bait

---

# Article Management

Features:

* Create Article
* Rich Text Editor
* SEO Settings
* Publish / Draft

Fields:

* Title
* Slug
* Content
* Featured Image
* Tags
* SEO Metadata

---

# Discussion Moderation

Features:

* View Discussions
* Lock Discussion
* Delete Discussion
* Pin Discussion

---

# Review Moderation

Features:

* View Reviews
* Approve Reviews
* Reject Reviews
* Delete Reviews

Filter by:

* Spot
* Shop
* Event

---

# Comment Moderation

Features:

* View Comments
* Delete Comments
* Hide Comments

---

# Media Library

Centralized media manager.

Supported:

* Images
* Icons
* Posters

Features:

* Upload
* Replace
* Delete
* Search

Storage:

* S3 Compatible Storage

---

# User Management

Features:

* User Listing
* User Profile
* Ban User
* Suspend User
* Reset User Status

Roles:

* User
* Moderator
* Administrator

---

# Tag Management

Features:

* Create Tag
* Update Tag
* Delete Tag

Examples:

* Air Tawar
* Air Laut
* Predator
* Casting
* Galatama

---

# SEO Management

Features:

* Global SEO Settings
* Sitemap Generation
* Robots.txt Configuration

---

# Audit Logs

Every administrative action must be recorded.

Track:

* User
* Action
* Entity
* Timestamp

Examples:

* Fish Created
* Spot Updated
* Review Deleted
* Event Published

---

# Permissions System

RBAC (Role Based Access Control)

Administrator:

* Full Access

Moderator:

* Content Moderation
* Discussion Moderation
* Review Moderation

Editor (Future):

* Article Management
* Fish Management
* Bait Management

Without access to system settings.

---

# Future SaaS Dashboard

Reserved for future implementation.

Additional modules:

* Spot Owner Dashboard
* Event Organizer Dashboard
* Shop Owner Dashboard
* Analytics Dashboard
* Revenue Dashboard
* Subscription Dashboard

# 14. Community Contribution System

## Overview

The platform must support community-driven data contributions while maintaining data quality through a moderation workflow.

Registered users may submit new data or suggest edits to existing data.

All submissions require approval before being published.

---

## Goals

* Accelerate database growth
* Encourage community participation
* Reduce administrative workload
* Maintain data quality through moderation

---

## Supported Contribution Types

Users may submit:

* Fish
* Bait
* Spot
* Shop
* Event

Users may also suggest edits for existing records.

Examples:

* Update spot ticket prices
* Update contact information
* Add missing fish information
* Add new bait recommendations
* Correct map coordinates

---

## Submission Workflow

```text
Draft
    ↓
Pending Review
    ↓
Admin Review
    ↓
Approved / Rejected
    ↓
Published
```

---

## Submission Statuses

| Status   | Description                 |
| -------- | --------------------------- |
| draft    | User is still editing       |
| pending  | Waiting for review          |
| approved | Approved and published      |
| rejected | Rejected by moderator/admin |
| archived | Archived submission         |

---

## Submission Data

Each submission must store:

* Submission ID
* Entity Type
* Submitted By
* Submission Data
* Status
* Review Notes
* Reviewed By
* Reviewed At
* Created At
* Updated At

---

## Entity Types

Supported values:

```text
fish
bait
spot
shop
event
```

---

## Suggest Edit System

Users can propose updates to existing records.

Example:

Spot:
Pemancingan Pak Mul

Current Ticket Price:
Rp15.000

Suggested Ticket Price:
Rp20.000

Status:
Pending Review

The update will only be applied after approval.

---

# 15. Submission Management Dashboard

## Overview

Administrators and moderators must have access to a dedicated submission review panel.

Route:

```text
/admin/submissions
```

---

## Submission Queue

Display:

* Submission Type
* Submitted By
* Submission Date
* Status
* Review Priority

Filters:

* Fish
* Bait
* Spot
* Shop
* Event

---

## Submission Detail

Display:

* Original Data (if editing existing record)
* Submitted Changes
* Submission Notes
* Contributor Information

Actions:

* Approve
* Reject
* Request Revision

---

## Approval Process

When approved:

```text
Submission
    ↓
Validation
    ↓
Create / Update Main Record
    ↓
Mark Submission as Approved
```

---

## Rejection Process

When rejected:

* Submission remains stored
* Status becomes rejected
* Review notes are required

Example:

```text
Rejected Reason:

Map coordinates are inaccurate.
Please provide a valid location.
```

---

# 16. Contributor Profile

Each registered user has a contributor profile.

Display:

* Total Contributions
* Approved Contributions
* Rejected Contributions
* Contribution History

---

## Contribution Statistics

Track:

* Fish Submitted
* Bait Submitted
* Spots Submitted
* Shops Submitted
* Events Submitted

---

# 17. Future Contributor Reputation System

## Reputation Points

Users may earn points when submissions are approved.

Examples:

| Action         | Points |
| -------------- | ------ |
| Approved Fish  | 5      |
| Approved Bait  | 5      |
| Approved Spot  | 10     |
| Approved Shop  | 10     |
| Approved Event | 10     |
| Approved Edit  | 2      |

---

## Badges

Examples:

```text
New Contributor
Spot Hunter
Fish Expert
Bait Specialist
Event Reporter
Top Contributor
```

---

# 18. Audit Trail

All submission actions must be logged.

Track:

* Submission Created
* Submission Updated
* Submission Approved
* Submission Rejected
* Submission Published

Each log entry must store:

* User
* Action
* Entity Type
* Entity ID
* Timestamp

---

# 19. Permissions

## Guest

Can:

* Browse content

Cannot:

* Submit content
* Edit content

---

## Member

Can:

* Submit new content
* Suggest edits
* View own submissions

Cannot:

* Approve submissions

---

## Moderator

Can:

* Review submissions
* Approve submissions
* Reject submissions

---

## Administrator

Full access to all submission and moderation features.
