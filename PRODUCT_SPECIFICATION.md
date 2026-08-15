# SAFEPULSE — COMPLETE PRODUCT SPECIFICATION
### Connected Personal-Safety & Emergency-Response Platform

---

# DOCUMENT 01 — PRODUCT BRIEF

## 1.1 Product Interpretation

**What the product is**

SafePulse is a connected personal-safety and emergency-response platform that pairs a physical wearable/portable safety device with a digital monitoring and management system. The platform allows caregivers, family members, and emergency operators to monitor the safety status of a person carrying the device in real time, receive immediate alerts when an emergency is detected, track escalation through a defined contact chain, and review the complete history of incidents.

**What problem it solves**

Vulnerable individuals — elderly people living alone, people with medical conditions, children, workers in isolated environments — face a real risk that if something goes wrong, nobody will know quickly enough to help. Existing solutions are fragmented: phone calls that don't get answered, alarm systems with no location data, apps that require the person to actively press a button. SafePulse closes the gap between an emergency event and a real human response by automating detection, notification, and escalation while giving caregivers continuous visibility into the person's safety status.

**Who uses it**

- **Primary end user (wearer):** The person carrying the device. They interact with the physical device, not primarily the digital platform.
- **Caregiver / Family member:** The person responsible for monitoring. They use the platform daily, checking status and receiving alerts.
- **Emergency operator / ARC (Alarm Receiving Centre):** A trained professional who handles escalated alerts when family contacts cannot respond.
- **Administrator:** The company or operator managing the platform, assigning devices, managing customers, and handling billing.

**Why it exists**

Peace of mind is not a luxury — it is a necessity for families responsible for vulnerable people. The platform exists because the time between an emergency and a response directly determines outcomes. Every minute of delay matters. SafePulse compresses that window by removing manual steps from the detection-to-response chain.

**What makes the experience different**

Most monitoring platforms are built around data dashboards. SafePulse is built around a single question: *Is this person safe right now?* The entire interface is organized to answer that question at a glance in normal conditions, and to communicate everything critical in the first three seconds of an emergency. The experience is calm and reassuring in normal state, and immediately clear and actionable in emergency state — never alarming when it should be calm, never calm when it should be alarming.

**The most important normal-state question**

> "Is the person safe and is the device operational?"

**The most important emergency question**

> "What happened, where are they, and has someone responded?"

---

## 1.2 Product Positioning

| Dimension | Definition |
|---|---|
| **Product category** | Connected personal safety platform |
| **Product purpose** | Enable caregivers and emergency services to detect, respond to, and resolve safety emergencies affecting vulnerable individuals |
| **Core value proposition** | From emergency event to human response in the shortest possible time, with complete visibility at every step |
| **Primary user value** | Caregivers gain confidence that their person is safe, and certainty that they will be reached the moment something goes wrong |
| **Business value** | Recurring revenue from device subscription + platform access; differentiation through UX quality in a low-quality market |
| **Trust proposition** | A platform that behaves predictably, communicates clearly, and never cries wolf — so that when the alert sounds, it is taken seriously |
| **Differentiation** | Emergency-first UX design with complete escalation transparency; premium interface in a market historically dominated by utilitarian, aging software |

---

# DOCUMENT 02 — PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 2.1 Executive Summary

SafePulse is a web-based platform that connects to a physical personal-safety device. It enables real-time monitoring of device status, automatic alert creation and escalation on fall or SOS events, emergency contact management, incident history review, and administrative management of customers, devices, SIMs, and billing. The platform serves three distinct user types across two interface contexts: the caregiver-facing monitoring platform and the operator-facing administration panel.

## 2.2 Problem Statement

Families caring for vulnerable individuals have no reliable, transparent way to know whether an emergency is occurring and whether someone is responding. Existing solutions provide alerts but not visibility into the response chain. When a fall alert fires and goes to voicemail, the family does not know — until minutes later when they check themselves. SafePulse eliminates that ambiguity.

## 2.3 Opportunity

The personal safety monitoring market is underserved by quality software. Device hardware is increasingly capable. The opportunity is to build the premium software layer that hardware providers and monitoring companies need, distinguishing on experience rather than features.

## 2.4 Goals

- Allow caregivers to confirm device safety status with zero ambiguity
- Deliver fall and SOS alerts to the right person within seconds
- Communicate escalation state in real time
- Provide operators with a complete audit trail of every incident
- Allow administrators to onboard, manage, and monitor customers efficiently

## 2.5 Non-Goals

- This platform does not diagnose medical conditions
- This platform does not provide healthcare recommendations
- This platform does not replace emergency services (it supplements them)
- This platform does not include social features
- This platform does not include AI analysis or prediction
- This platform is not a consumer health app

## 2.6 Users

See Document 03 — Personas.

## 2.7 Functional Requirements

### FR-01: Device Status
- System must display device power state (on/off)
- System must display battery level (percentage and/or visual indicator)
- System must display connectivity status (connected/disconnected)
- System must display last heartbeat timestamp
- System must indicate when device status is stale

### FR-02: Location
- System must display last-known GPS coordinates on a map
- System must display last-known address (reverse geocoded)
- System must display timestamp of last location update
- During active alert, system must display live-updating location
- System must indicate when location data is unavailable or stale

### FR-03: Alerts
- System must detect and create alerts for fall events
- System must detect and create alerts for SOS activation
- System must notify emergency contacts per escalation order
- System must record all contact attempts within an alert
- System must allow contacts to acknowledge an alert
- System must allow alerts to be resolved
- System must maintain complete alert history

### FR-04: Emergency Contacts
- Users must be able to add emergency contacts
- Users must be able to edit contact details
- Users must be able to remove contacts
- Users must be able to reorder contacts to define escalation priority
- System must support a minimum of 5 emergency contacts

### FR-05: Escalation
- System must attempt Contact 1 first
- If no response within defined timeout, system escalates to Contact 2
- If no response from all contacts, system escalates to operator/ARC
- System must make escalation state visible in real time

### FR-06: Alert Logging
- Every alert must log: event type, timestamp, device location, contact attempts with outcome, acknowledgement, resolution, operator notes

### FR-07: Administration
- Admin must support customer list with search, filter, sort
- Admin must support customer detail view
- Admin must support device assignment to customer
- Admin must support SIM assignment to device
- Admin must support onboarding checklist per customer
- Admin must display billing status per customer
- Admin must support test alert functionality

## 2.8 Non-Functional Requirements

### NFR-01: Performance
- Dashboard must load in under 3 seconds on a standard connection
- Map must render in under 2 seconds
- Alert notifications must appear within 5 seconds of event

### NFR-02: Reliability
- The platform must handle device reconnection gracefully
- Alert flow must not lose events during network interruption
- System must not show false "device online" status

### NFR-03: Security
- All data must be transmitted over HTTPS
- Authentication must use industry-standard session management
- Location data must be visible only to authorized users

### NFR-04: Accessibility
- Platform must meet WCAG 2.1 AA minimum
- Emergency states must not rely on color alone

### NFR-05: Responsiveness
- Platform must be usable on mobile browsers (tablet and phone)
- Emergency notifications must function on mobile

## 2.9 Success Criteria

- A caregiver can determine device safety status within 3 seconds of opening the dashboard
- An emergency alert reaches the first contact within 5 seconds of detection
- An operator can see the complete escalation state without navigating away from the alert screen
- An administrator can onboard a new customer and reach "go live" status within one session

## 2.10 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Device API not available during prototype | High | Use simulated/mock device data |
| Location accuracy varies | Medium | Display timestamp; indicate accuracy level |
| Contact notification delivery failure | High | Log attempt; escalate; provide fallback |
| Regulatory requirements for medical devices | High | OPEN QUESTION — requires legal review |
| User trust broken by false alerts | High | Allow easy alert cancellation; track false alarm rate |

## 2.11 Assumptions

See Document 24 — Assumptions.

## 2.12 Open Questions

See Document 25 — Open Questions.

---

# DOCUMENT 03 — PERSONAS

## Persona 1: The Caregiver / Family Member

**Name:** Margaret Chen (representative)
**Role:** Adult daughter caring for an elderly parent who lives independently

**Demographics:**
- Age: 42–60
- Technical comfort: Moderate — comfortable with smartphones and basic web apps; not technical
- Location: May be geographically distant from the person being monitored

**Goals:**
- Know at a glance that her parent is safe and the device is working
- Be notified immediately if something goes wrong
- Understand what happened, where, and whether someone is responding
- Feel confident that the system is reliable

**Responsibilities:**
- Check device status regularly
- Respond to alert notifications
- Maintain emergency contact list
- Coordinate with other family members during incidents

**Pain Points:**
- Anxiety when she cannot quickly confirm her parent is safe
- Confusion when alerts fire without clear information about what happened
- Frustration when systems show errors with no explanation
- Fear of missing an alert because of notification failure

**Information Needs:**
- Device: on/connected/charged?
- Location: where are they now?
- Last seen: when was the last update?
- Alert: what happened, when, where, who was called, did anyone respond?

**Urgency Level:** High. Any uncertainty increases anxiety. Speed of information is paramount.

**Primary Tasks:**
- View dashboard safety status
- Check device status
- Review alert history
- Respond to active alert

**Secondary Tasks:**
- Manage emergency contacts
- Review location history
- Update profile/notification settings

**Emotional State (Normal Usage):**
- Moderately anxious; seeking reassurance
- Responsive to calm, clear confirmations
- Will notice if the UI feels broken or unclear

**Emotional State (Emergency Usage):**
- High anxiety; tunnel vision
- Needs maximum clarity in minimum time
- Will not read long text
- Will not tolerate ambiguity about whether someone has responded

**Risks:**
- Desensitization to alerts if false alarm rate is high
- Panic if escalation state is unclear
- Loss of trust if platform shows incorrect status

---

## Persona 2: Emergency Operator / ARC

**Name:** James Okoye (representative)
**Role:** Alarm Receiving Centre operator

**Demographics:**
- Age: 25–45
- Technical comfort: High — works with monitoring software professionally
- Location: ARC control room

**Goals:**
- Understand the state of every escalated alert immediately
- Take action quickly without navigating through complex UI
- Maintain complete records of every intervention
- Resolve incidents efficiently

**Responsibilities:**
- Monitor incoming escalated alerts
- Attempt contact with individuals and family members
- Dispatch emergency services when necessary
- Log all actions during an incident
- Close and document resolved alerts

**Pain Points:**
- Slow interfaces during emergencies cost critical seconds
- Incomplete alert information requires making calls to gather context
- Systems that don't show real-time escalation state
- Inability to log operator notes inline during an incident

**Information Needs:**
- What type of event (fall vs SOS)?
- Device location (map + address)
- Which contacts have been attempted?
- What was the outcome of each attempt?
- How long has the alert been active?
- Is the situation still unresolved?

**Urgency Level:** Very high. Operating in professional emergency context.

**Primary Tasks:**
- View active alert queue
- Open alert detail
- Attempt contact with individual/family
- Log operator actions
- Escalate to emergency services if necessary
- Resolve alert

**Secondary Tasks:**
- Review historical alerts
- Generate incident reports
- Communicate with admin team

**Emotional State (Normal Usage):**
- Alert and professional; monitoring state
- Prefers information density over whitespace
- Values speed and reliability above aesthetics

**Emotional State (Emergency Usage):**
- Focused and procedural
- Needs interface to not fight them
- Every second of confusion has real cost

---

## Persona 3: Administrator

**Name:** Diane Osei (representative)
**Role:** Operations manager at the safety device company

**Demographics:**
- Age: 30–50
- Technical comfort: Medium-high — comfortable with admin software, CRM-style tools
- Location: Company office

**Goals:**
- Maintain a clear picture of all customers and device status
- Onboard new customers efficiently
- Identify and resolve setup issues quickly
- Monitor billing health
- Ensure no device goes live without completing setup

**Responsibilities:**
- Create and manage customer records
- Assign devices and SIMs
- Supervise onboarding completion
- Monitor billing status
- Run test alerts and verify functionality

**Pain Points:**
- Customers who reach out with issues that should have been caught during onboarding
- Inability to see at a glance which customers are pending vs live
- Billing failures that aren't surfaced until too late
- Having to navigate deep into records to find basic information

**Information Needs:**
- How many customers are onboarded vs pending?
- Which devices are assigned vs unassigned?
- Which customers have billing issues?
- Which customers haven't completed setup?

**Urgency Level:** Medium — operational, not emergency-driven

**Primary Tasks:**
- Search and filter customer list
- Create new customer record
- Assign device and SIM
- Complete onboarding checklist
- Monitor billing status

**Secondary Tasks:**
- Run test alerts
- Review alert history for customers
- Update customer details

**Emotional State (Normal Usage):**
- Focused and task-oriented
- Prefers efficiency and batch actions
- Will use the platform for extended work sessions

---

# DOCUMENT 04 — USER STORIES

## Must Have

**Device Status**
- US-01: As a caregiver, I want to see whether the device is on so I know the person is protected.
- US-02: As a caregiver, I want to see the battery level so I know whether the device needs charging.
- US-03: As a caregiver, I want to see whether the device is connected so I know it can send alerts.
- US-04: As a caregiver, I want to see when the device last reported so I know whether the status is current.

**Location**
- US-05: As a caregiver, I want to see the last known location on a map so I know where the person was last detected.
- US-06: As a caregiver, I want to see the address of the last known location so I don't have to interpret coordinates.
- US-07: As a caregiver, I want to see the timestamp of the last location update so I know how recent it is.
- US-08: As a caregiver, I want to see live location during an active alert so I can follow the situation.

**Alerts**
- US-09: As a caregiver, I want to receive a notification when a fall is detected so I can respond.
- US-10: As a caregiver, I want to receive a notification when SOS is activated so I can respond.
- US-11: As a caregiver, I want to see what happened in an alert (type, time, location) so I understand the incident.
- US-12: As a caregiver, I want to see whether someone has acknowledged the alert so I know help is coming.
- US-13: As a caregiver, I want to acknowledge an alert myself so the system knows I'm responding.
- US-14: As a caregiver, I want to mark an alert as resolved so the system is updated.
- US-15: As a caregiver, I want to see the full history of alerts so I can review past incidents.

**Emergency Contacts**
- US-16: As a caregiver, I want to add an emergency contact so they are notified during an emergency.
- US-17: As a caregiver, I want to edit a contact's details so the information stays accurate.
- US-18: As a caregiver, I want to remove a contact who is no longer relevant.
- US-19: As a caregiver, I want to reorder contacts so the most reliable person is called first.

**Escalation**
- US-20: As a caregiver, I want to see which contact was called during an alert so I understand the escalation.
- US-21: As a caregiver, I want to see whether the contact answered so I know if help has been secured.
- US-22: As an operator, I want to see all contact attempt outcomes so I know whether I need to escalate further.

**Admin**
- US-23: As an admin, I want to see a list of all customers so I can manage them efficiently.
- US-24: As an admin, I want to assign a device to a customer so the device is linked to an account.
- US-25: As an admin, I want to assign a SIM to a device so the device can connect.
- US-26: As an admin, I want to track onboarding progress so I know which customers are ready to go live.
- US-27: As an admin, I want to see the billing status of each customer so I can identify payment issues.
- US-28: As an admin, I want to run a test alert so I can verify the system is working before go-live.

## Should Have

- US-29: As a caregiver, I want to cancel a false alarm so the system isn't in a state of unnecessary alert.
- US-30: As a caregiver, I want to add notes to a resolved alert so I can document what happened.
- US-31: As an operator, I want to log my actions during an incident so there is a complete audit trail.
- US-32: As an admin, I want to search customers by name or device ID so I can find records quickly.
- US-33: As an admin, I want to filter customers by onboarding status so I can see who needs attention.
- US-34: As an admin, I want to filter customers by billing status so I can identify payment issues.

## Could Have

- US-35: As a caregiver, I want to export alert history so I can share it with a doctor or care team.
- US-36: As a caregiver, I want to set quiet hours for non-emergency notifications.
- US-37: As an admin, I want to see a summary of all active alerts across all customers.
- US-38: As an admin, I want to see device health summaries across the fleet.

## Out of Scope

- US-OOS-01: As a user, I want AI to predict when a fall will occur. (Out of scope — medical AI)
- US-OOS-02: As a user, I want to message other family members within the app. (Out of scope — social)
- US-OOS-03: As a user, I want to see health metrics like heart rate. (Out of scope — health monitoring beyond device)
- US-OOS-04: As a user, I want a public profile for the person being monitored. (Out of scope)

---

# DOCUMENT 05 — USER JOURNEYS

## Journey 1: Normal Monitoring (Caregiver)

**Trigger:** Caregiver opens the platform to check on family member.

```
LOGIN
  ↓
DASHBOARD
  ↓ [Sees: device status = Connected, Battery = 78%, Last seen: 12 minutes ago]
  ↓
SAFETY STATUS — Green indicator: "All clear"
  ↓ [Optional: Click to expand]
LOCATION VIEW
  ↓ [Sees: map pin at home address, timestamp]
  ↓ [Satisfied, closes tab or navigates away]
SESSION END
```

**Success condition:** Caregiver sees "safe and connected" within 3 seconds of dashboard loading.
**Failure condition:** Status is loading, stale, or ambiguous — caregiver does not get reassurance.

---

## Journey 2: Emergency Response (Caregiver)

**Trigger:** Fall detected by device.

```
FALL DETECTED (device)
  ↓
ALERT CREATED (system)
  ↓
PUSH NOTIFICATION → Caregiver phone
  ↓
CAREGIVER OPENS APP
  ↓
ACTIVE EMERGENCY SCREEN
  [WHAT: Fall detected | WHEN: 14:32:07 | WHERE: Map + address]
  ↓
ESCALATION TIMELINE
  [14:32:09 — Contacting Sarah (Contact 1)]
  [14:32:31 — No answer]
  [14:32:34 — Contacting David (Contact 2)]
  [14:32:48 — Alert acknowledged by David]
  ↓
CAREGIVER: "David is responding — I'll call to coordinate"
  ↓
ALERT RESOLVED (by David or operator)
  ↓
RESOLUTION SCREEN
  [Resolved at 14:45:02 | By: David | Notes: "Visited, minor fall, no injury"]
```

**Edge cases:**
- Caregiver IS Contact 1 — they receive the call AND the push notification simultaneously
- Caregiver opens app before any contact has answered — show "Contacting..." state
- Caregiver acknowledges alert while operator is also on the call — system records both

---

## Journey 3: Emergency Response (Operator/ARC)

**Trigger:** All family contacts fail to respond; escalation reaches ARC.

```
CONTACTS 1 & 2 — NO ANSWER
  ↓
ESCALATED TO ARC
  ↓
OPERATOR ALERT — Dashboard highlights new escalated alert
  ↓
OPERATOR OPENS ALERT
  [WHAT: Fall | WHEN: 14:42:18 | WHERE: [address] + map]
  [ESCALATION LOG: Contact 1 — no answer | Contact 2 — no answer]
  ↓
OPERATOR ATTEMPTS CALL TO DEVICE/INDIVIDUAL
  ↓
[No answer / Unable to reach]
  ↓
OPERATOR DISPATCHES EMERGENCY SERVICES
  ↓
OPERATOR LOGS ACTION: "Dispatched ambulance, ETA 8 min"
  ↓
OPERATOR RESOLVES ALERT
  [Status: Resolved — Emergency services dispatched]
```

---

## Journey 4: Device Onboarding (Administrator)

```
NEW CUSTOMER CREATED
  ↓
CUSTOMER DETAIL — Onboarding checklist visible (all steps incomplete)
  ↓
STEP 1: Device assigned (select from unassigned device list)
  ↓
STEP 2: SIM assigned (select from unassigned SIM list)
  ↓
STEP 3: Emergency contacts added (minimum 1 required)
  ↓
STEP 4: Test alert sent and confirmed
  ↓
STEP 5: Setup verified by operator
  ↓
STEP 6: Go live — device marked as active
  ↓
CUSTOMER STATUS: Active / Live
```

**Edge cases:**
- No available devices — admin must register a new device first
- Test alert fails — step remains incomplete; error displayed with retry action
- Customer goes live without all contacts — ASSUMPTION: minimum 1 contact required

---

## Journey 5: Contact Management (Caregiver)

```
CONTACTS SCREEN
  ↓
[List of existing contacts in priority order]
  ↓
ADD CONTACT
  [Form: Name, Phone, Relationship, Notes]
  ↓
SAVE
  ↓
CONTACT APPEARS IN LIST (at bottom / lowest priority)
  ↓
REORDER (drag or up/down controls)
  ↓
PRIORITY UPDATED
  ↓
CONFIRMATION TOAST: "Contact order saved"
```

**Edge cases:**
- Duplicate phone number entered — system should warn (OPEN QUESTION: reject or allow with warning?)
- Contact removed who is the only contact — system should warn before allowing deletion

---

## Journey 6: Admin Billing (Administrator)

```
CUSTOMER LIST
  ↓
FILTER: "Billing — Failed"
  ↓
[List of customers with failed billing]
  ↓
CUSTOMER DETAIL — Billing section
  ↓
BILLING STATUS: Failed — Last charge attempt: [date]
  ↓
ADMIN ACTION OPTIONS:
  - Retry payment
  - Update billing details
  - Suspend account
  - Contact customer
```

---

# DOCUMENT 06 — INFORMATION ARCHITECTURE

## 6.1 Caregiver-Facing Navigation

**Primary navigation (top-level):**

| Item | Justification |
|---|---|
| Dashboard | Central safety status view — the primary daily destination |
| Alerts | Alert history and active alert management |
| Location | Map and location history |
| Contacts | Emergency contact management |
| Device | Device status and settings |
| Settings | Account, notifications, profile |

**Navigation type:** Sidebar (desktop) / Bottom navigation (mobile)

**Depth:** Maximum 2 levels deep for all critical paths

---

## 6.2 Operator-Facing Navigation

| Item | Justification |
|---|---|
| Alert Center | Primary work surface — active and escalated alerts |
| Alert History | Audit trail of resolved incidents |
| Customers | Read-only customer/device reference |

---

## 6.3 Admin-Facing Navigation

| Item | Justification |
|---|---|
| Customers | Customer list — primary admin work surface |
| Devices | Device inventory management |
| SIMs | SIM inventory management |
| Alerts | Cross-customer alert overview |
| Settings | Platform configuration |

---

## 6.4 Settings Structure (Caregiver)

```
Settings
├── Profile
│   ├── Name
│   ├── Email
│   └── Password
├── Notifications
│   ├── Push notifications (on/off)
│   ├── SMS alerts (on/off)
│   ├── Email alerts (on/off)
│   └── Alert types
└── Account
    ├── Billing (if self-service)
    └── Logout
```

---

## 6.5 Navigation Decision Log

- **No separate "Home" and "Dashboard"** — they are the same screen; duplication avoided
- **Location is a separate nav item** — location is a primary caregiver need, not buried under Device
- **Device is a separate nav item** — device status detail requires its own screen; it is more than a widget
- **No "Analytics" nav item** — analytics are operational metrics visible inline on admin screens, not a separate section

---

# DOCUMENT 07 — SCREEN INVENTORY

## Screen 01: Login

**Purpose:** Authenticate user and determine role-based redirect
**Primary user:** All roles
**Primary goal:** Secure sign-in
**Primary CTA:** "Sign in"
**Secondary actions:** Forgot password link
**Information shown:** Email field, password field, logo, product name
**States:** Default, loading, error (invalid credentials), error (account locked)
**Empty state:** N/A
**Loading state:** CTA becomes "Signing in..." with spinner
**Error state:** Inline error message below fields (not toast — must be persistent)
**Responsive:** Single centered card, full-screen mobile

---

## Screen 02: Dashboard (Caregiver)

**Purpose:** Primary daily destination — answer "Is the person safe?"
**Primary user:** Caregiver
**Primary goal:** Safety status confirmation at a glance
**Primary CTA:** None in normal state (information-first screen)
**Emergency CTA:** "View Alert" (when active alert exists)
**Information shown:**
- Safety status hero (large, unambiguous status indicator)
- Device status summary (power, battery, connectivity)
- Last known location summary (address + mini-map + timestamp)
- Recent alerts summary (last 3 events)
- Emergency contact quick view
**Components:** StatusHero, DeviceStatusCard, LocationSummaryCard, RecentAlertsCard, ContactSummaryCard
**States:** Normal (all clear), Warning (device issue), Active Emergency (overrides everything)
**Empty state:** No device assigned — prompt to contact administrator
**Loading state:** Skeleton screens for each card
**Error state:** Card-level error states with retry; never full-page error
**Responsive:** Single column stack on mobile; 2-column grid on tablet; 3-column grid on desktop

---

## Screen 03: Alert Center (Operator)

**Purpose:** Primary operator work surface — active and escalated alerts
**Primary user:** Emergency Operator / ARC
**Primary goal:** See all active alerts and take action
**Primary CTA:** "View Alert" per alert card
**Information shown:**
- List of active/escalated alerts (sorted by urgency, then time)
- Per alert: type, customer name, time, escalation status, last contact attempt
- Filter controls: All / Active / Escalated / Resolved
**Components:** AlertListCard, AlertStatusBadge, EscalationIndicator, FilterTabs
**States:** Empty (no active alerts — positive state), loading, error
**Empty state:** "No active alerts" — calm, positive treatment
**Loading state:** Skeleton list
**Error state:** Banner with retry

---

## Screen 04: Alert Detail

**Purpose:** Complete view of a single alert — all information, all actions
**Primary user:** Caregiver, Operator
**Primary goal:** Understand what happened and take action
**Primary CTA:** "Acknowledge" (if unacknowledged), "Resolve" (if acknowledged), "Add Note"
**Information shown:**
- Alert type and description
- Timestamp of detection
- Device location (map + address) at time of event
- Live location (during active alert)
- Escalation timeline (chronological events)
- Contact attempt outcomes
- Resolution status
- Operator notes (if any)
**Components:** AlertHeader, AlertMap, EscalationTimeline, ContactAttemptList, ActionBar, NotesPanel
**States:** Active (unacknowledged), Acknowledged, Responding, Resolved, Cancelled
**Empty state:** N/A (screen only accessible from an existing alert)
**Loading state:** Map skeleton + timeline skeleton
**Responsive:** Timeline collapses to vertical stack on mobile; map becomes top-section full-width

---

## Screen 05: Active Emergency

**Purpose:** Highest-priority screen — visible when an emergency is happening RIGHT NOW
**Primary user:** Caregiver (who opens app during emergency)
**Primary goal:** Instant comprehension of emergency state
**Primary CTA:** "I'm Responding" (acknowledge), "This is a False Alarm" (cancel)
**Information shown:**
- WHAT happened (large, bold)
- WHEN it happened (time since + exact time)
- WHERE (map taking significant screen space, address below)
- WHO has been contacted and their response
- WHAT HAPPENS NEXT (next escalation step)
**Components:** EmergencyHero, EmergencyMap, EscalationStatus, ContactAttemptList, EmergencyActions
**States:** Contacting, No Answer, Escalating, Acknowledged, Resolved
**Loading state:** Map loads asynchronously; content shows immediately
**Responsive:** Full-screen single column on mobile; map + sidebar on desktop

**Design rule:** This screen must be immediately readable with no learning curve. No tabs. No navigation. Single focus.

---

## Screen 06: Location

**Purpose:** Map and location history view
**Primary user:** Caregiver
**Primary goal:** See where the person is / was
**Primary CTA:** None (information screen)
**Information shown:**
- Full-page map with device location pin
- Last updated timestamp
- Address below map
- Location history list (last N location records with timestamps)
**Components:** FullscreenMap, LocationPin, LocationHistoryList, LocationTimestamp
**States:** Live location, stale location (data >1hr old), no location data
**Empty state:** "Location unavailable" with explanation
**Responsive:** Map full-width on all breakpoints; history list scrolls below

---

## Screen 07: Contacts

**Purpose:** Manage emergency contact list and escalation order
**Primary user:** Caregiver
**Primary goal:** Maintain an accurate, ordered list of emergency contacts
**Primary CTA:** "Add Contact"
**Information shown:**
- Ordered list of contacts (priority number, name, phone, relationship)
- Drag handle for reordering (or up/down buttons)
- Edit/delete actions per contact
- Escalation order visualization
**Components:** ContactCard, ContactForm (modal/drawer), ReorderControls, PriorityBadge
**States:** Empty (no contacts — warning), populated list
**Empty state:** Warning state — "Add at least one emergency contact to protect [name]"
**Responsive:** Full-width contact cards on mobile; narrower on desktop

---

## Screen 08: Device

**Purpose:** Detailed device status and device information
**Primary user:** Caregiver
**Primary goal:** Confirm device health; identify issues
**Primary CTA:** None (read-only for caregivers)
**Information shown:**
- Device name/ID
- Power status
- Battery level (visual + percentage)
- Connectivity status + signal strength if available
- SIM status
- Last heartbeat timestamp
- Firmware version (ASSUMPTION: available from device API)
- Device health indicators
**Components:** DeviceStatusCard, BatteryIndicator, ConnectivityBadge, DeviceInfoList
**States:** Online, Offline, Low Battery, Disconnected, Unknown
**Empty state:** No device linked to account
**Responsive:** Single column on all breakpoints

---

## Screen 09: Alert History

**Purpose:** Review all past alerts chronologically
**Primary user:** Caregiver, Operator
**Primary goal:** Find and review historical incidents
**Primary CTA:** Click alert to view detail
**Information shown:**
- Chronological list of all alerts
- Per alert: type badge, date/time, resolution status, duration
- Filter controls: type (fall/SOS), date range, status (resolved/cancelled)
- Search by date or alert type
**Components:** AlertHistoryList, AlertHistoryItem, AlertFilterBar, DateRangePicker, AlertTypeBadge
**States:** Populated list, empty (no history yet — positive state)
**Empty state:** "No alerts recorded — the device has been quiet."
**Responsive:** Table on desktop; card list on mobile

---

## Screen 10: Profile & Settings

**Purpose:** Account management
**Primary user:** All roles
**Primary goal:** Update personal information and notification preferences
**Sections:**
- Profile (name, email, phone)
- Password change
- Notification preferences
- Account management (logout, danger zone)
**Responsive:** Vertical stacked form on all breakpoints

---

## Screen 11: Admin — Customer List

**Purpose:** Central admin work surface
**Primary user:** Administrator
**Primary goal:** Manage all customers efficiently
**Primary CTA:** "Add Customer"
**Information shown:**
- Customer table: name, device ID, onboarding status, billing status, go-live date, active alerts
- Search bar
- Filter controls: onboarding status, billing status, alert status
- Sort controls
- Pagination or infinite scroll
**Components:** CustomerTable, CustomerRow, StatusBadge, SearchBar, FilterPanel, Pagination
**Empty state:** "No customers yet — add your first customer"
**Responsive:** Full table on desktop; card list on mobile with priority information

---

## Screen 12: Admin — Customer Detail

**Purpose:** Complete record for one customer
**Primary user:** Administrator
**Primary goal:** View and manage a customer's complete configuration
**Sections:**
- Customer information
- Device assignment
- SIM assignment
- Emergency contacts (read-only view for admin)
- Onboarding checklist
- Billing status
- Alert history (read-only)
**Primary CTAs:** "Edit Customer," "Assign Device," "Run Test Alert"
**Responsive:** Tab-based layout on mobile; sections visible on desktop

---

## Screen 13: Admin — Device Inventory

**Purpose:** Manage the fleet of devices
**Primary user:** Administrator
**Primary goal:** See all devices, their assignment status, and health
**Information shown:**
- Device table: ID, serial, SIM assigned, customer assigned, status, last seen
- Filter: assigned/unassigned, status
**Primary CTA:** "Register Device"

---

## Screen 14: Admin — Onboarding

**Purpose:** Checklist view for onboarding a customer
**Primary user:** Administrator
**Primary goal:** Complete all setup steps before go-live
**Checklist items:**
1. Device assigned ✓
2. SIM assigned ✓
3. Emergency contacts added ✓
4. Test alert sent and confirmed ✓
5. Verified by operator ✓
6. Go live ✓
**CTA per step:** "Complete" or "Mark Done"
**States:** Not started, In progress, Complete, Failed (test alert failed)

---

## Screen 15: Admin — Billing

**Purpose:** Billing status per customer
**Primary user:** Administrator
**Information shown:** Payment status, last payment date, amount, next billing date, payment history
**States:** Paid, Pending, Failed, Cancelled, Suspended
**OPEN QUESTION:** Is billing handled within the platform or externally (e.g., Stripe dashboard)?

---

## Screen 16: Admin — Alert Overview

**Purpose:** Cross-customer alert visibility for administrator
**Primary user:** Administrator
**Information shown:** Active alerts across all customers; summary counts
**Responsive:** Summary cards on mobile; table on desktop

---

# DOCUMENT 08 — UX SPECIFICATION

## 8.1 Emergency Flow UX

### Entry Points
- Push notification → Opens Active Emergency screen directly
- Email alert link → Deep links to Active Emergency screen
- Dashboard → Emergency banner redirects to Active Emergency screen

### Emergency UX Principles
1. **Zero navigation required** — all emergency information is on one screen
2. **Status-first** — the current state is the headline, not buried
3. **Actions are visible** — primary actions are always reachable without scrolling
4. **No ambiguity** — every piece of information has a clear label
5. **Time is visible** — elapsed time since event is always shown, updating live
6. **Progress is shown** — escalation state shows what already happened AND what is next

### Emergency Screen Behavior
- When opened during active alert: loads directly to Active Emergency screen
- Back button / close: confirms intent ("Are you sure you want to leave this screen?")
- If alert resolves while user is viewing: screen transitions to Resolution state with summary
- If network drops while viewing: show "Connection lost — last known state shown" banner; do not clear information

---

## 8.2 Dashboard Loading Behavior

1. Header renders immediately (no data dependency)
2. Safety status hero renders with skeleton while data loads
3. Cards render individually as data arrives (not all-at-once)
4. If any card fails to load: show card-level error with retry; other cards remain functional
5. Status updates are polled (OPEN QUESTION: polling interval vs WebSocket — see Document 18)

---

## 8.3 Contact Reordering UX

- Desktop: Drag-and-drop with grab cursor indicator; visual drop zone
- Mobile: Up/Down arrow buttons (drag-and-drop unreliable on touch)
- After reorder: auto-save with toast confirmation
- Priority numbers update dynamically during drag
- Undo available for 5 seconds after reorder (SHOULD HAVE)

---

## 8.4 Alert Acknowledgement UX

- Acknowledging an alert is a single-tap/click action
- System confirms: "You are now marked as responding to this alert"
- Other contacts see: "Acknowledged by [Name]" in their view
- Acknowledgement cannot be un-done (OPEN QUESTION: allow revert?)
- Alert must still be explicitly "Resolved" separately from "Acknowledged"

---

# DOCUMENT 09 — WIREFRAME SPECIFICATION

## 9.1 Dashboard Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ HEADER — Logo + Product name + User avatar                  │
├────────────┬────────────────────────────────────────────────┤
│            │                                                │
│  SIDEBAR   │  SAFETY STATUS HERO (full width, 1/3 height)  │
│            │  "All Clear — Device is connected and active"  │
│  Dashboard │                                                │
│  Alerts    ├──────────────┬─────────────────────────────────┤
│  Location  │ DEVICE       │ LOCATION SUMMARY                │
│  Contacts  │ STATUS CARD  │ [Mini map + address + time]     │
│  Device    │ [power/bat/  │                                 │
│  Settings  │  signal]     ├─────────────────────────────────┤
│            ├──────────────┤ RECENT ALERTS                   │
│            │ CONTACTS     │ [Last 3 alerts — type/time/     │
│            │ SUMMARY      │  status badges]                 │
│            │ [Contact 1   │                                 │
│            │  Contact 2]  │                                 │
└────────────┴──────────────┴─────────────────────────────────┘
```

**Mobile layout:**
```
SAFETY STATUS HERO (full width, top)
DEVICE STATUS CARD (full width)
LOCATION SUMMARY (full width, mini map)
RECENT ALERTS (full width)
CONTACTS SUMMARY (full width)
[Bottom navigation bar]
```

---

## 9.2 Active Emergency Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ ⚠ EMERGENCY — Fall Detected      14:32:07  (3 min ago)     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [MAP — Full width, ~40% of screen height]                  │
│  [Location pin + address label]                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│ ESCALATION STATUS                                           │
│ ────────────────                                            │
│ 14:32:09  Contacting Sarah (Contact 1)       No answer     │
│ 14:32:31  Contacting David (Contact 2)       ✓ Acknowledged │
│ 14:32:48  David is responding                               │
├─────────────────────────────────────────────────────────────┤
│  [I'M RESPONDING — Primary]   [False Alarm — Secondary]     │
└────────────┴────────────────────────────────────────────────┘
```

---

## 9.3 Admin Customer List Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ Customers                           [+ Add Customer]        │
├─────────────────────────────────────────────────────────────┤
│ [Search] [Filter: Status ▼] [Filter: Billing ▼] [Sort ▼]   │
├──────────┬──────────┬──────────────┬─────────┬─────────────┤
│ Customer │ Device   │ Onboarding   │ Billing │ Alerts      │
├──────────┼──────────┼──────────────┼─────────┼─────────────┤
│ M. Chen  │ SP-0042  │ ● Live       │ ✓ Paid  │ 0 active    │
│ R. Patel │ SP-0089  │ ○ Pending    │ — —     │ —           │
│ J. Osei  │ SP-0031  │ ● Live       │ ✗ Failed│ 1 active    │
├──────────┴──────────┴──────────────┴─────────┴─────────────┤
│ Page 1 of 4        [← Prev]  [1] [2] [3] [4]  [Next →]    │
└─────────────────────────────────────────────────────────────┘
```

---

## 9.4 Contact List Wireframe

```
┌─────────────────────────────────────────────────────────────┐
│ Emergency Contacts                    [+ Add Contact]       │
├─────────────────────────────────────────────────────────────┤
│ Contacts are called in order during an emergency.           │
├─────────────────────────────────────────────────────────────┤
│ ⠿  1  Sarah Chen          +44 7700 900123   Daughter  ✏ 🗑 │
│ ⠿  2  David Chen          +44 7700 900456   Son        ✏ 🗑 │
│ ⠿  3  Dr. Amara Osei      +44 7700 900789   GP         ✏ 🗑 │
│       (Operator/ARC — automatic escalation)                │
└─────────────────────────────────────────────────────────────┘
```

---

# DOCUMENT 10 — UI DIRECTION

## 10.1 Visual Personality

The interface communicates: **calm authority**.

It is not a consumer app. It is not corporate enterprise software. It lives in the territory between: a serious professional tool that is also deeply human.

**Design vocabulary:**
- Clean, generous whitespace — safety comes from clarity, not density
- Strong typographic hierarchy — status communicates without icons
- Restrained color — most of the interface is neutral; color is signal, not decoration
- Purposeful motion — state changes communicate meaning
- Precision — every pixel feels considered

**The interface should feel like:**
- A premium monitoring console designed by a team that understands both UX and emergency response
- Something you can trust in the dark at 3am when you've just received an emergency alert
- Immediately readable under stress

**The interface must NOT feel like:**
- A startup SaaS landing page repurposed as a dashboard
- A medical device interface from 2010
- A generic Tailwind template
- Something built by copying Dribbble shots

---

## 10.2 Tonal References (Learning, Not Copying)

| Reference Category | What to Learn |
|---|---|
| Linear.app | Navigation clarity, spacing discipline, dark mode quality |
| Stripe Dashboard | Information hierarchy in data-dense screens, trust through precision |
| Apple Health app | Calm, human treatment of sensitive status information |
| Waze (emergency state) | Urgency without panic — clear, readable under stress |
| Vercel Dashboard | Professional monochromatic design, status communication |
| GOV.UK Design System | Accessibility-first, clarity over decoration |
| Figma's own UI | Premium neutral interface that stays out of the content's way |

---

## 10.3 Dark Mode

OPEN QUESTION: Does the product launch with dark mode, light mode, or both?

ASSUMPTION: The initial version launches in **light mode only** with the design system structured to support dark mode in a future phase.

---

# DOCUMENT 11 — DESIGN SYSTEM

## 11.1 Overview

The design system is built on a single foundational principle: **every visual decision must serve the communication of safety status**.

All tokens are documented here as the source of truth. Values are systematic, not arbitrary.

---

## 11.2 Color Tokens

### Base Scale (Neutral)

```
neutral-0:   #FFFFFF
neutral-50:  #F8F9FA
neutral-100: #F1F3F5
neutral-200: #E9ECEF
neutral-300: #DEE2E6
neutral-400: #CED4DA
neutral-500: #ADB5BD
neutral-600: #868E96
neutral-700: #495057
neutral-800: #343A40
neutral-900: #212529
neutral-950: #101214
```

### Background Tokens

```
bg-base:      neutral-50   (#F8F9FA) — page background
bg-surface:   neutral-0    (#FFFFFF) — card surface
bg-elevated:  neutral-0    (#FFFFFF) — modals, elevated panels
bg-subtle:    neutral-100  (#F1F3F5) — subtle section backgrounds
bg-overlay:   neutral-950 @60% opacity — modal backdrop
```

### Text Tokens

```
text-primary:    neutral-900  (#212529)
text-secondary:  neutral-700  (#495057)
text-tertiary:   neutral-500  (#ADB5BD)
text-on-status:  neutral-0    (#FFFFFF)
```
