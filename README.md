# CalmPulse AI: An Intelligent IoT Sensor Fusion System for Autonomous ASD Distress Tracking

![CalmPulse AI](assets/calm_1.png)

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Proposed Solution](#proposed-solution)
- [System Architecture](#system-architecture)
- [Hardware Components](#hardware-components)
- [Software and Technology Stack](#software-and-technology-stack)
- [Complete Project Modules](#complete-project-modules)
- [Physiological Signal Acquisition](#physiological-signal-acquisition)
- [Motion Data Acquisition](#motion-data-acquisition)
- [Data Preprocessing](#data-preprocessing)
- [Sensor Fusion](#sensor-fusion)
- [Edge AI and Distress Detection](#edge-ai-and-distress-detection)
- [GPS and Geofencing](#gps-and-geofencing)
- [Telegram Notification System](#telegram-notification-system)
- [ThingSpeak Integration](#thingspeak-integration)
- [Frontend and Caregiver Dashboard](#frontend-and-caregiver-dashboard)
- [Demo Mode and Simulation](#demo-mode-and-simulation)
- [Backend and API Architecture](#backend-and-api-architecture)
- [Database Architecture](#database-architecture)
- [Complete Repository Directory Structure](#complete-repository-directory-structure)
- [Installation and Prerequisites](#installation-and-prerequisites)
- [Environment Variables and Configuration](#environment-variables-and-configuration)
- [Step-by-Step Execution Instructions](#step-by-step-execution-instructions)
- [Firmware Setup](#firmware-setup)
- [Testing and Validation](#testing-and-validation)
- [Completed Features](#completed-features)
- [Partially Implemented Features](#partially-implemented-features)
- [Future Enhancements](#future-enhancements)
- [Privacy and Ethical Considerations](#privacy-and-ethical-considerations)
- [Contributors and Acknowledgements](#contributors-and-acknowledgements)
- [License Information](#license-information)

---

## Project Overview

CalmPulse AI is an intelligent IoT sensor fusion system designed for autonomous distress tracking in individuals with Autism Spectrum Disorder (ASD). The system combines physiological monitoring (heart rate, SpO2), motion sensing (accelerometer, gyroscope), and GPS tracking to detect distress episodes and alert caregivers in real-time.

The project consists of two main components:

1. **Hardware/Firmware Layer**: ESP32-based wearable device with multi-sensor data acquisition, edge processing, and cloud connectivity
2. **Web Dashboard Layer**: Next.js-based caregiver monitoring interface for patient management, alert tracking, and real-time monitoring

---

## Problem Statement

Individuals with ASD often experience distress episodes that may not be immediately apparent to caregivers. Traditional monitoring solutions are either:
- Invasive and uncomfortable for continuous wear
- Limited to single-parameter monitoring (e.g., only heart rate)
- Lack real-time alerting capabilities
- Do not provide caregiver-friendly visualization tools

There is a need for a non-invasive, multi-sensor system that can:
- Continuously monitor physiological and behavioral indicators
- Detect distress patterns through sensor fusion
- Provide immediate alerts to caregivers
- Enable comprehensive patient management and historical analysis

---

## Project Objectives

1. Develop a wearable sensor system for continuous physiological and motion monitoring
2. Implement edge-based sensor fusion algorithms for distress detection
3. Create a real-time alert system via Telegram Bot API
4. Build a web-based caregiver dashboard for patient management
5. Integrate cloud data storage and visualization via ThingSpeak
6. Ensure data privacy and ethical handling of sensitive health information

---

## Proposed Solution

CalmPulse AI addresses these objectives through:

- **Multi-sensor Fusion**: Combines MAX30102 (heart rate, SpO2) and MPU9250 (accelerometer, gyroscope) data for comprehensive distress assessment
- **Edge Processing**: On-device computation reduces latency and bandwidth requirements
- **Dual Alert System**: Direct Telegram alerts from ESP32 + web dashboard alert management
- **Caregiver Interface**: Next.js dashboard for patient registration, monitoring, and alert history
- **Cloud Integration**: ThingSpeak for data visualization and historical analysis
- **GPS Geofencing**: Location-based safety alerts when patient moves beyond safe zones

---

## System Architecture

```mermaid
graph TB
    subgraph "Wearable Device (ESP32)"
        A[MAX30102<br/>Heart Rate & SpO2]
        B[MPU9250<br/>Accelerometer & Gyroscope]
        C[GPS Module<br/>Location Tracking]
        D[Sensor Fusion<br/>Edge Processing]
        E[Distress Detection<br/>Algorithm]
    end
    
    subgraph "Cloud Services"
        F[ThingSpeak<br/>Data Visualization]
        G[Telegram Bot API<br/>Real-time Alerts]
    end
    
    subgraph "Caregiver Dashboard"
        H[Next.js Frontend]
        I[API Routes]
        J[Patient Management]
        K[Alert History]
    end
    
    A --> D
    B --> D
    C --> D
    D --> E
    E --> F
    E --> G
    E --> I
    I --> H
    H --> J
    H --> K
```

---

## Hardware Components

| Component | Description | Purpose |
|-----------|-------------|---------|
| **ESP32** | Microcontroller | Central processing, Wi-Fi connectivity |
| **MAX30102** | Pulse oximeter sensor | Heart rate and SpO2 measurement |
| **MPU9250** | 9-axis motion sensor | Accelerometer, gyroscope, magnetometer |
| **GPS Module** | GPS receiver (e.g., NEO-6M) | Location tracking and geofencing |
| **Li-ion Battery** | Power source | Portable power supply |

### Pin Configuration (ESP32)
- **I2C SDA**: GPIO 21
- **I2C SCL**: GPIO 22
- **GPS RX**: GPIO 16
- **GPS TX**: GPIO 17

---

## Software and Technology Stack

### Hardware/Firmware Layer
- **Language**: C++ (Arduino)
- **Libraries**:
  - MAX30105 (MAX30102 driver)
  - spo2_algorithm (SpO2 and heart rate algorithm)
  - MPU9250_asukiaaa (motion sensor driver)
  - TinyGPSPlus (GPS parsing)
  - WiFi, HTTPClient (networking)

### Web Dashboard Layer
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: React, Lucide React icons
- **Data Visualization**: Recharts
- **Validation**: Zod
- **Storage**: Browser localStorage (demo), extensible to Supabase/PostgreSQL
- **API**: Next.js API routes
- **Notifications**: Telegram Bot API

---

## Complete Project Modules

### 1. Firmware Module (`firmware/ESP32_CalmPulse.ino`)
- Sensor initialization and data acquisition
- Real-time physiological signal processing
- Motion data normalization
- Sensor fusion scoring algorithm
- GPS tracking and geofencing
- Telegram alert transmission
- ThingSpeak data upload

### 2. Web Dashboard Module (`app/`)
- Dashboard with KPIs and analytics
- Patient registration and management
- Distress alert generation
- Alert history and filtering
- Monitoring page (sensor placeholders)
- Settings and configuration

### 3. API Routes (`app/api/`)
- `/api/send-alert`: Server-side Telegram alert dispatch
- `/api/telegram-status`: Configuration status check
- `/api/test-telegram`: Test notification endpoint

### 4. Utility Libraries (`lib/`)
- `storage.ts`: LocalStorage abstraction
- `patients.ts`: Patient data management
- `alerts.ts`: Alert data management
- `telegram.ts`: Telegram API integration
- `validations.ts`: Zod schemas
- `utils.ts`: Helper functions

### 5. UI Components (`components/`)
- Layout: Sidebar, Header, DashboardLayout
- UI primitives: Button, Input, Modal, Toast, EmptyState
- Feature-specific: PatientForm, PatientTable, AlertForm, AlertHistoryTable
- Dashboard widgets: StatCard, RiskAnalytics, PatientStatistics, RecentAlerts

---

## Physiological Signal Acquisition

The MAX30102 sensor captures photoplethysmography (PPG) signals from which:
- **Heart Rate (BPM)**: Derived using the Maxim heart rate algorithm
- **SpO2 (%)**: Oxygen saturation calculated from red and IR LED ratios

**Sampling**: 100 samples per reading cycle
**Algorithm**: Maxim spo2_algorithm library
**Output Range**: BPM (0-150), SpO2 (0-100%)

---

## Motion Data Acquisition

The MPU9250 sensor provides:
- **Accelerometer**: 3-axis acceleration (m/s²)
- **Gyroscope**: 3-axis angular velocity (°/s)

**Processing**:
- Acceleration converted to m/s² using gravitational constant (9.80665)
- Gyro noise thresholding (values < 0.5 set to 0)
- Vector magnitude calculation for overall motion intensity

---

## Data Preprocessing

1. **Normalization**: Each parameter normalized to [0, 1] range
   - BPM: /150
   - SpO2: /100
   - Acceleration: /20
   - Gyro: /250

2. **Noise Filtering**: Gyro values below threshold discarded
3. **Outlier Handling**: Negative values clamped to 0

---

## Sensor Fusion

A weighted fusion algorithm combines physiological and motion data:

```
Combined Score = (WEIGHT_MAX × ((norm_bpm + norm_spo2) / 2) + WEIGHT_MPU × ((norm_accel + norm_gyro) / 2)) × 100
```

**Weights**:
- Physiological (MAX30102): 40%
- Motion (MPU9250): 60%

**Rationale**: Motion patterns are often more indicative of ASD distress episodes than physiological changes alone.

---

## Edge AI and Distress Detection

### Condition Classification

| Condition Code | Condition | Criteria | Emoji |
|----------------|-----------|----------|-------|
| 0 | Normal | HR < 105, Accel < 3, Gyro < 4 | ❌ |
| 1 | Restlessness | HR normal, Accel ≥ 3, Gyro ≥ 4 | 🌀 |
| 2 | Anxiety | HR ≥ 105, Accel normal, Gyro normal | 😟 |
| 3 | Anxiety + Restlessness | HR ≥ 105, Accel ≥ 3, Gyro ≥ 4 | 😟🌀 |

### Alert Triggering
- Condition code > 0 OR GPS geofence breach
- Minimum interval: 30 seconds (prevents alert spam)
- Alert sent via Telegram Bot API

---

## GPS and Geofencing

**Implementation**: TinyGPSPlus library with NEO-6M GPS module

**Features**:
- Automatic origin point setting on first GPS fix
- Distance calculation from origin using Haversine formula
- Geofence radius: 100 meters
- Alert triggered when distance exceeds geofence

**Output Format**: Latitude, Longitude, Distance from origin (meters)

---

## Telegram Notification System

### Hardware-Side (ESP32)
- Direct HTTP GET to Telegram Bot API
- URL-encoded message payload
- Includes condition, score, and GPS information

### Web Dashboard-Side (Next.js)
- Server-side API route (`/api/send-alert`)
- Environment variable-based credentials
- Structured HTML-formatted messages
- Delivery status tracking per alert

**Message Format**:
```
🚨 CALMPULSE AI – DISTRESS ALERT

PATIENT DETAILS
Patient ID: CP-XXX
Patient Name: [Name]

ALERT DETAILS
Alert Type: [Type]
Severity: [Severity]
Detection Source: Manual Dashboard / Wearable Device
Time: [Timestamp]

ACTION REQUIRED
Please check on the individual and follow the prescribed care instructions.
```

---

## ThingSpeak Integration

**Purpose**: Cloud-based data visualization and historical analysis

**Data Fields**:
- Field 1: Heart Rate (BPM)
- Field 2: SpO2 (%)
- Field 3: Acceleration (m/s²)
- Field 4: Gyro (°/s)
- Field 5: Combined Score (%)
- Field 6: Condition Code

**Update Rate**: Every 1 second (configurable)

**Access**: Public/private channel based on API key configuration

---

## Frontend and Caregiver Dashboard

### Pages

1. **Dashboard** (`/dashboard`)
   - KPI cards (Total Patients, High Risk, Distress Alerts, Telegram Notifications)
   - Risk distribution analytics (doughnut chart)
   - Patient statistics (bar chart)
   - Recent patient activity table
   - Recent distress alerts table
   - Demo data loader

2. **Patients** (`/patients`)
   - Patient directory with search, filter, sort
   - View, edit, delete operations
   - Risk level and monitoring status badges

3. **Patient Registration** (`/patients/register`)
   - Comprehensive patient information form
   - Auto-generated Patient ID (CP-XXX format)
   - Validation using Zod schemas

4. **Patient Profile** (`/patients/[id]`)
   - Detailed patient information card
   - Placeholder sensor monitoring cards
   - Care information
   - Alert history
   - Manual distress alert button

5. **Monitoring** (`/monitoring`)
   - Live simulated sensor readings (Demo Mode)
   - Heart rate, SpO2, accelerometer, gyroscope displays
   - Three demonstration scenarios: Calm, Increased Activity, Distress Event
   - Simulation controls (start, pause, resume, reset, clear)
   - Real-time sensor data updates every 2 seconds
   - Distress event detection and alerts
   - Wearable connection status (pending hardware integration)

6. **Distress Alerts** (`/alerts`)
   - Manual alert generation form
   - Patient selection, alert type, severity
   - Description and source selection
   - Confirmation modal

7. **Alert History** (`/alerts/history`)
   - Complete alert log with search and filters
   - Telegram delivery status tracking

8. **Settings** (`/settings`)
   - Nurse profile management
   - Telegram integration status
   - Test notification button
   - System configuration details

### UI Design System

**Color Palette**:
- Navy: #172C4D
- Blue: #3185D8
- Teal: #24A6A0
- Mint green: #DDF5EA
- Soft cyan: #E7F4FC
- High risk: #E76B73
- Moderate risk: #F2B75B
- Low risk: #62BD91
- Neutral: #8291A5

**Typography**: Inter (clean, modern sans-serif)

---

## Demo Mode and Simulation

CalmPulse AI includes a comprehensive Demo Mode that allows you to demonstrate the system's functionality without connecting physical ESP32 hardware. All sensor readings are simulated for educational and demonstration purposes only.

**Important**: Demo Mode data is fictional and not clinically validated. Do not use simulated readings for actual patient care or medical decisions.

### Demonstration Scenarios

The system provides three pre-configured scenarios to demonstrate different monitoring states:

#### Scenario 1: Calm / Normal
- Stable heart rate (65-85 BPM)
- Stable SpO2 (97-100%)
- Low movement intensity (5-15%)
- Normal accelerometer and gyroscope readings
- Activity classification: "Normal Activity"
- No distress event

#### Scenario 2: Increased Activity
- Gradually changing heart rate (90-120 BPM)
- Increased movement intensity (30-60%)
- Changing accelerometer readings
- Increased gyroscope activity
- Activity classification: "Increased Activity"
- Observe demonstration classification changes

#### Scenario 3: Simulated Distress Event
- Elevated physiological readings (130-160 BPM)
- Decreased SpO2 (92-97%)
- High movement intensity (70-100%)
- Increased or repetitive movement patterns
- Activity classification: "Potential Distress Event"
- Triggers distress alert notification
- Updates dashboard counters and alert history

### Simulation Controls

The Monitoring page provides the following controls:

- **Start Simulation**: Begin generating simulated sensor data
- **Pause**: Temporarily stop data updates
- **Resume**: Continue paused simulation
- **Stop**: End the simulation
- **Reset**: Clear current readings and return to initial state
- **Clear Data**: Remove all simulation data from localStorage
- **Scenario Selection**: Switch between Calm, Activity, and Distress scenarios
- **Trigger Distress Event**: Immediately switch to distress scenario

### Sensor Data Display

Demo Mode displays the following simulated readings:

**Primary Metrics**:
- Heart Rate (BPM) with color-coded status
- SpO2 (%) with color-coded status
- Movement Intensity (%)
- Activity Classification

**Detailed Sensor Data**:
- Accelerometer X, Y, Z (m/s²)
- Gyroscope X, Y, Z (°/s)

### Data Persistence

Simulation state and historical readings are stored in browser localStorage:
- State persists across page refreshes
- Last 100 readings are retained
- Can be cleared via "Clear Data" button
- Data is browser-specific and does not sync across devices

### Integration with Alert System

When the Distress scenario is active:
- Dashboard displays "DISTRESS EVENT DETECTED" banner
- Manual alerts can be generated from the Alerts page
- Alert history records the simulated distress event
- Telegram notifications can be sent (if configured)

### Limitations

- Simulated data does not represent actual patient measurements
- No clinical validation of thresholds or classifications
- Cannot replace real hardware monitoring
- Data is stored locally in the browser only
- No real-time connection to ESP32 device

---

## Backend and API Architecture

### API Routes

#### `/api/send-alert` (POST)
**Purpose**: Send distress alert via Telegram

**Request Body**:
```json
{
  "alertId": "string"
}
```

**Response**:
```json
{
  "ok": true,
  "messageId": 123
}
```

**Validation**: Zod schema for alert ID
**Security**: Server-side credential access, rate limiting

#### `/api/telegram-status` (GET)
**Purpose**: Check Telegram configuration status

**Response**:
```json
{
  "configured": true,
  "botTokenSet": true,
  "chatIdSet": true
}
```

**Security**: No credential exposure

#### `/api/test-telegram` (POST)
**Purpose**: Send test notification

**Response**:
```json
{
  "ok": true,
  "messageId": 123
}
```

---

## Database Architecture

### Current Implementation (Demo)
- **Storage**: Browser localStorage
- **Keys**: `calmpulse:patients`, `calmpulse:alerts`, `calmpulse:settings`
- **Persistence**: Per-browser, client-side only
- **Abstraction Layer**: `lib/storage.ts` for future migration

### Recommended Production Architecture
- **Database**: Supabase (PostgreSQL)
- **Tables**:
  - `patients`: Patient records, risk classification, care information
  - `alerts`: Distress alert history, Telegram delivery status
  - `settings`: Nurse profile, system configuration
- **Real-time**: Supabase Realtime for live sensor data
- **Authentication**: Supabase Auth for nurse access control

---

## Complete Repository Directory Structure

```
CalmPulse_AI_finalyear_project/
├── .env.example                 # Environment variable template
├── .gitignore                   # Git ignore rules
├── README.md                    # This file
├── package.json                 # Node.js dependencies
├── package-lock.json            # Dependency lock file
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.mjs           # PostCSS configuration
├── next-env.d.ts                # Next.js type definitions
│
├── app/                         # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page (redirects to /dashboard)
│   ├── globals.css              # Global styles
│   │
│   ├── dashboard/               # Dashboard page
│   │   └── page.tsx
│   │
│   ├── patients/                # Patient management
│   │   ├── page.tsx             # Patient directory
│   │   ├── register/            # Patient registration
│   │   │   └── page.tsx
│   │   └── [id]/                # Individual patient profile
│   │       └── page.tsx
│   │
│   ├── monitoring/              # Sensor monitoring
│   │   └── page.tsx
│   │
│   ├── alerts/                  # Distress alerts
│   │   ├── page.tsx             # Alert generation
│   │   └── history/             # Alert history
│   │       └── page.tsx
│   │
│   ├── settings/                # Settings page
│   │   └── page.tsx
│   │
│   └── api/                     # API routes
│       ├── send-alert/          # Telegram alert dispatch
│       │   └── route.ts
│       ├── telegram-status/     # Configuration check
│       │   └── route.ts
│       └── test-telegram/       # Test notification
│           └── route.ts
│
├── components/                  # React components
│   ├── layout/                  # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── DashboardLayout.tsx
│   │
│   ├── ui/                      # UI primitives
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── patients/                # Patient components
│   │   ├── PatientForm.tsx
│   │   ├── PatientTable.tsx
│   │   ├── PatientProfile.tsx
│   │   └── PatientStatusBadge.tsx
│   │
│   ├── alerts/                  # Alert components
│   │   ├── AlertForm.tsx
│   │   ├── AlertHistoryTable.tsx
│   │   ├── AlertConfirmation.tsx
│   │   └── AlertStatusBadge.tsx
│   │
│   ├── dashboard/               # Dashboard widgets
│   │   ├── StatCard.tsx
│   │   ├── RiskAnalytics.tsx
│   │   ├── PatientStatistics.tsx
│   │   ├── PatientActivity.tsx
│   │   └── RecentAlerts.tsx
│   │
│   └── monitoring/              # Monitoring components
│       ├── SensorCard.tsx
│       └── WearableStatus.tsx
│
├── lib/                         # Utility libraries
│   ├── storage.ts               # Storage abstraction
│   ├── patients.ts              # Patient data management
│   ├── alerts.ts                # Alert data management
│   ├── telegram.ts              # Telegram API integration
│   ├── validations.ts           # Zod schemas
│   └── utils.ts                 # Helper functions
│
├── types/                       # TypeScript types
│   ├── patient.ts               # Patient interfaces
│   └── alert.ts                 # Alert interfaces
│
├── public/                      # Static assets
│   └── logo.svg                 # CalmPulse AI logo
│
├── firmware/                    # Hardware firmware
│   └── ESP32_CalmPulse.ino      # ESP32 Arduino sketch
│
└── assets/                      # Project assets
    ├── calm_1.png               # Project image 1
    ├── cALM_2.png               # Project image 2
    └── IMG-20260804-WA0013.jpg  # Project image 3
```

---

## Installation and Prerequisites

### Hardware Prerequisites
- ESP32 development board
- MAX30102 pulse oximeter sensor
- MPU9250 9-axis motion sensor
- GPS module (NEO-6M or compatible)
- Li-ion battery (3.7V)
- Connecting wires and breadboard/PCB

### Software Prerequisites

#### For Firmware Development
- Arduino IDE (2.x or later)
- ESP32 board support package
- Required Arduino libraries:
  - MAX30105
  - spo2_algorithm
  - MPU9250_asukiaaa
  - TinyGPSPlus

#### For Web Dashboard
- Node.js (v18 or later)
- npm or yarn package manager
- Git (for cloning repository)

---

## Environment Variables and Configuration

### Firmware Configuration (`firmware/ESP32_CalmPulse.ino`)
Update the following constants in the Arduino sketch:

```cpp
const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* botToken = "YOUR_TELEGRAM_BOT_TOKEN";
const char* chatID = "YOUR_TELEGRAM_CHAT_ID";
const char* thingSpeakApiKey = "YOUR_THINGSPEAK_API_KEY";
```

### Web Dashboard Configuration (`.env.local`)
Create a `.env.local` file in the project root:

```env
# Telegram Bot API credentials (server-side only)
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
```

**Note**: Never commit `.env.local` to version control. Use `.env.example` as a template.

---

## Step-by-Step Execution Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Reshmagvs/CalmPulse_AI_finalyear_project.git
cd CalmPulse_AI_finalyear_project
```

### 2. Set Up the Web Dashboard

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local with your Telegram credentials
# (see Environment Variables section above)

# Run development server
npm run dev
```

The dashboard will be available at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
npm start
```

### 4. Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Add environment variables in Vercel project settings:
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

---

## Firmware Setup

### 1. Install Arduino Libraries

Open Arduino IDE and install the following libraries via Library Manager:
- MAX30105 by SparkFun
- MPU9250_asukiaaa by Asukiaaa
- TinyGPSPlus by Mikal Hart

For spo2_algorithm, download from [Maxim Integrated](https://github.com/MaximIntegratedIntegrated/sensors-esp32/tree/master/examples) and place in Arduino libraries folder.

### 2. Configure Hardware Connections

| ESP32 Pin | Sensor | Pin |
|-----------|--------|-----|
| GPIO 21 | MAX30102/MPU9250 | SDA |
| GPIO 22 | MAX30102/MPU9250 | SCL |
| GPIO 16 | GPS TX | RX |
| GPIO 17 | GPS RX | TX |
| 3.3V | All sensors | VCC |
| GND | All sensors | GND |

### 3. Upload Firmware

1. Open `firmware/ESP32_CalmPulse.ino` in Arduino IDE
2. Select your ESP32 board from Tools > Board
3. Select the correct COM port
4. Update configuration constants (Wi-Fi, Telegram, ThingSpeak)
5. Click Upload

### 4. Monitor Serial Output

Open Serial Monitor at 115200 baud to view:
- Sensor readings
- Fusion scores
- Condition classification
- GPS coordinates
- Alert transmission status
- ThingSpeak upload status

---

## Testing and Validation

### Web Dashboard Testing

1. **Patient Management**
   - Register a new patient
   - Verify auto-generated Patient ID
   - Edit patient details
   - Delete patient record

2. **Alert System**
   - Generate manual distress alert
   - Verify Telegram delivery
   - Check alert history
   - Test notification from Settings

3. **Demo Mode Testing**
   - Navigate to Monitoring page
   - Start simulation with Calm scenario
   - Verify sensor readings update every 2 seconds
   - Switch to Increased Activity scenario
   - Observe changing sensor values
   - Trigger Simulated Distress Event
   - Verify "DISTRESS EVENT DETECTED" banner appears
   - Pause and resume simulation
   - Reset simulation data
   - Clear simulation data
   - Refresh page and verify state persists

4. **Dashboard Analytics**
   - Load demo data
   - Verify KPI calculations
   - Check chart rendering
   - Validate activity tables

### Firmware Testing

1. **Sensor Verification**
   - Check MAX30102 heart rate readings against manual pulse check
   - Verify SpO2 readings (compare with medical device if available)
   - Test MPU9250 motion detection with known movements

2. **Alert Testing**
   - Simulate distress conditions (rapid movement, elevated heart rate)
   - Verify Telegram alert reception
   - Check ThingSpeak data upload

3. **GPS Testing**
   - Verify GPS fix acquisition
   - Test geofence breach detection
   - Confirm location accuracy

**Note**: Physical hardware required for firmware testing. Web dashboard can be tested without hardware using demo data.

---

## Completed Features

### Hardware/Firmware Layer
- ✅ MAX30102 heart rate and SpO2 acquisition
- ✅ MPU9250 accelerometer and gyroscope data acquisition
- ✅ GPS location tracking
- ✅ Sensor fusion algorithm (weighted scoring)
- ✅ Edge-based distress detection (4 condition classes)
- ✅ GPS geofencing (100m radius)
- ✅ Telegram Bot API alerts from ESP32
- ✅ ThingSpeak data upload (6 fields)
- ✅ Serial monitoring for debugging

### Web Dashboard Layer
- ✅ Next.js 15 with App Router
- ✅ TypeScript for type safety
- ✅ Tailwind CSS styling with custom design system
- ✅ Dashboard with KPIs and analytics charts
- ✅ Patient registration with validation
- ✅ Patient directory with search, filter, sort
- ✅ Individual patient profiles
- ✅ Manual distress alert generation
- ✅ Alert history with filtering
- ✅ Server-side Telegram API integration
- ✅ Settings page with configuration status
- ✅ Demo data loader
- ✅ Demo Mode with simulated sensor readings
- ✅ Three demonstration scenarios (Calm, Activity, Distress)
- ✅ Real-time simulation controls (start, pause, resume, reset, clear)
- ✅ Live sensor data display (heart rate, SpO2, accelerometer, gyroscope)
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Toast notification system
- ✅ Modal confirmation dialogs

---

## Partially Implemented Features

### Web Dashboard Layer
- 🟡 Monitoring page: Simulated sensor data with Demo Mode; real ESP32 hardware integration pending
- 🟡 Database: Currently using localStorage; Supabase/PostgreSQL migration planned
- 🟡 Authentication: No nurse authentication implemented (demo environment)
- 🟡 Real-time sensor data: No WebSocket connection to ESP32 yet

### Hardware/Firmware Layer
- 🟡 Magnetometer (MPU9250): Sensor has magnetometer but not currently used in fusion algorithm
- 🟡 Advanced ML models: Current detection uses rule-based logic; ML model integration planned

---

## Future Enhancements

### Short-term
1. **Hardware Integration**: Connect ESP32 to web dashboard via WebSocket for real-time sensor data
2. **Database Migration**: Migrate from localStorage to Supabase/PostgreSQL
3. **Authentication**: Implement nurse login and role-based access control
4. **Enhanced Monitoring**: Display live sensor readings on monitoring page

### Medium-term
1. **ML Model Integration**: Deploy trained distress detection model on ESP32 (TensorFlow Lite)
2. **Mobile App**: React Native app for caregivers on-the-go
3. **Advanced Analytics**: Historical trend analysis, predictive alerts
4. **Multi-patient Support**: Simultaneous monitoring of multiple patients

### Long-term
1. **Clinical Validation**: Conduct studies to validate distress detection accuracy
2. **Cloud Infrastructure**: Scalable backend with real-time data processing
3. **Integration with EHR**: Connect to electronic health record systems
4. **AI-powered Insights**: Machine learning for personalized distress patterns

---

## Privacy and Ethical Considerations

### Data Privacy
- **Sensitive Health Information**: Heart rate, SpO2, and location data are sensitive
- **Storage**: Current demo uses browser localStorage (not secure for production)
- **Transmission**: Telegram and ThingSpeak use HTTPS encryption
- **Access Control**: No authentication in demo; production requires secure access

### Ethical Use
- **Not a Medical Device**: CalmPulse AI is a demonstration prototype, not clinically validated
- **Caregiver Responsibility**: Alerts are informational; caregivers must verify distress independently
- **Informed Consent**: Patients/guardians must consent to monitoring
- **Data Minimization**: Collect only necessary sensor data
- **Right to Opt-out**: Patients should be able to disable monitoring

### Recommendations for Production
- Implement HIPAA/GDPR-compliant data storage
- Add end-to-end encryption for all data transmission
- Implement strict access controls and audit logging
- Obtain IRB/ethics committee approval for clinical use
- Provide clear privacy policy to users

---

## Contributors and Acknowledgements

### Project Team
- **Reshma G.V.S.** - Lead Developer

### Acknowledgements
- Maxim Integrated for MAX30102 sensor and spo2_algorithm library
- Asukiaaa for MPU9250 library
- Mikal Hart for TinyGPSPlus library
- Next.js team for the excellent framework
- Vercel for deployment platform

### Open Source Libraries Used
- Next.js
- React
- Tailwind CSS
- Lucide React
- Recharts
- Zod
- Arduino core libraries

---

## License Information

This project is provided as-is for educational and demonstration purposes.

**Disclaimer**: This is a university project prototype and is not intended for clinical use. The distress detection algorithm has not been medically validated. Do not rely on this system for actual patient care without proper clinical validation and regulatory approval.

For questions or collaboration, please contact the project maintainer via GitHub.

---

## Contact and Support

For issues, questions, or contributions:
- GitHub Repository: https://github.com/Reshmagvs/CalmPulse_AI_finalyear_project
- Create an issue for bug reports or feature requests

---

**CalmPulse AI: Intelligent Monitoring. Timely Care.**
