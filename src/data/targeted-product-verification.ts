/** Internal editorial flags, not a feed of verified hardware specifications. */
export const targetedVerificationIssues = {
  'bread-3-5-kva-24v-hybrid-solar-inverter': {
    status: 'needs_exact_model_documentation',
    issues: ['Manufacturer/model identity and nameplate', '3.5 kVA and 24 V are listing values, not independently verified ratings', 'Continuous watts and surge duration', 'Waveform and AC voltage/frequency', 'MPPT/PWM controller type, PV Voc, operating range, current and array watts', 'Battery chemistry, charge profiles and BMS protocols', 'Battery-free operation, protections and included accessories'],
  },
  'unicron-2-kva-12v-hybrid-solar-inverter': {
    status: 'needs_exact_model_documentation',
    issues: ['Exact model identity: do not equate unnamed unit with Nova 2KVA or UN-2000', '2 kVA and 12 V remain unverified listing values', 'Continuous watts and surge behaviour', 'Waveform, AC output and charging limits', 'PV controller, voltage/current/array limits', 'Battery chemistry and BMS compatibility', 'Included parts and battery-free operation'],
  },
  'draytek-v2928be-k': {
    status: 'regional_documentation_with_conflicts',
    issues: ['UK/IE V2928BE-K documented; actual unit label and Nigerian regulatory settings still require confirmation', 'UK and global pages disagree on NAT sessions and VPN/NAT throughput: no performance number promoted', 'UK datasheet power consumption row is labelled Vigor2928, not explicitly 2928be: no exact watt claim added'],
  },
  'synology-4-bay-diskstation-ds923-diskless': {
    status: 'manufacturer_documented',
    issues: ['Check current DSM version and drive compatibility list before selecting SATA or M.2 storage', 'Supplied accessory package not independently confirmed: contents kept confirmation-only'],
  },
} as const;