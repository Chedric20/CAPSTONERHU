<?php
declare(strict_types=1);
if (session_status() === PHP_SESSION_NONE)
    session_start();

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

// This project is hosted below /CapstoneProject in XAMPP. Use the public
// dashboard entry point as the canonical URL so every tab works when this
// page is opened directly (rather than being sent to /CAPSTONERHU/...).
$appBase = '/CapstoneProject/CAPSTONERHU';
$rhuDashboardPath = $appBase . '/RHUDashboard.php';
function rhuDashboardUrl(string $tab = 'overview', array $params = []): string
{
    global $rhuDashboardPath;
    return $rhuDashboardPath . '?' . http_build_query(['tab' => $tab] + $params);
}
$tabs = [
    'overview' => 'Overview',
    'opd' => 'OPD / Consultations',
    'patients' => 'Patient Records',
    'blood_inventory' => 'Blood Inventory',
    'donors' => 'Donor Registry',
    'requests' => 'Blood Requests',
    'drives' => 'Blood Drives',
    'transfusions' => 'Transfusion Log',
    'referrals' => 'Referrals',
    'immunization' => 'Immunization',
    'maternal' => 'Maternal Health',
    'fp' => 'Family Planning',
    'tb_dots' => 'TB-DOTS',
    'nutrition' => 'Nutrition',
    'disease' => 'Disease Surveillance',
    'vital' => 'Vital Statistics',
    'medicine' => 'Medicine Inventory',
    'sanitation' => 'Sanitation',
    'certificates' => 'Health Certificates',
    'bhw' => 'BHW Management',
    'staff' => 'Staff',
    'reports' => 'DOH Reports',
    'analytics' => 'Analytics',
];
$tab = $_GET['tab'] ?? 'overview';
if (!isset($tabs[$tab]))
    $tab = 'overview';
$action = trim((string) ($_GET['action'] ?? ''));
$notice = trim((string) ($_GET['notice'] ?? ''));

if (!isset($_SESSION['rhu_patients'])) {
    $_SESSION['rhu_patients'] = [
        [
            'id' => 'PAT-2026-0142',
            'name' => 'Ricardo Dimayuga',
            'age' => '42',
            'sex' => 'Male',
            'blood_type' => 'O+',
            'barangay' => 'Halang',
            'diagnosis' => 'Acute blood loss anemia',
            'admission' => '2026-06-10',
            'philhealth' => 'Verified',
            'status' => 'Admitted',
        ]
    ];
}

if (!isset($_SESSION['rhu_staff'])) {
    $_SESSION['rhu_staff'] = [
        ['id' => 'STF-001', 'name' => 'Dr. Maria C. Santos', 'position' => 'Municipal Health Officer', 'status' => 'active', 'contact' => '0917 555 0101', 'email' => 'maria.santos@nasugbu.rhu.ph', 'schedule' => 'Mon–Fri, 8:00 AM–5:00 PM', 'license' => 'PRC 0123456'],
        ['id' => 'STF-002', 'name' => 'Nurse Angela Reyes', 'position' => 'Public Health Nurse', 'status' => 'active', 'contact' => '0917 555 0102', 'email' => 'angela.reyes@nasugbu.rhu.ph', 'schedule' => 'Mon–Fri, 8:00 AM–5:00 PM', 'license' => 'PRC 0234567'],
        ['id' => 'STF-003', 'name' => 'Marco Villanueva', 'position' => 'Medical Technologist', 'status' => 'active', 'contact' => '0917 555 0103', 'email' => 'marco.villanueva@nasugbu.rhu.ph', 'schedule' => 'Mon–Sat, 8:00 AM–4:00 PM', 'license' => 'PRC 0345678'],
    ];
}

if (!isset($_SESSION['rhu_donors'])) {
    $_SESSION['rhu_donors'] = [
        ['id' => 'DNR-001', 'name' => 'Maria Reyes', 'contact' => '0917 555 1101', 'blood_type' => 'O+', 'barangay' => 'Mabini', 'age' => '29', 'sex' => 'Female', 'donations' => '4', 'cluster' => 'reliable', 'availability' => 'Available'],
        ['id' => 'DNR-002', 'name' => 'Juan Dela Cruz', 'contact' => '0917 555 1102', 'blood_type' => 'A+', 'barangay' => 'Halang', 'age' => '35', 'sex' => 'Male', 'donations' => '2', 'cluster' => 'moderate', 'availability' => 'Available'],
        ['id' => 'DNR-003', 'name' => 'Liza Santos', 'contact' => '0917 555 1103', 'blood_type' => 'B+', 'barangay' => 'Poblacion', 'age' => '26', 'sex' => 'Female', 'donations' => '1', 'cluster' => 'new', 'availability' => 'Unavailable'],
    ];
}

if (!isset($_SESSION['rhu_blood_requests'])) {
    $_SESSION['rhu_blood_requests'] = [
        ['id' => 'BR-2026-041', 'blood_type' => 'O+', 'quantity' => '2', 'urgency' => 'urgent', 'patient_info' => 'Ricardo Dimayuga — Acute blood loss anemia', 'status' => 'matching'],
        ['id' => 'BR-2026-040', 'blood_type' => 'A-', 'quantity' => '1', 'urgency' => 'critical', 'patient_info' => 'Florencia Ramos — Post-partum hemorrhage', 'status' => 'pending'],
        ['id' => 'BR-2026-039', 'blood_type' => 'B+', 'quantity' => '2', 'urgency' => 'moderate', 'patient_info' => 'Leo Garcia — Scheduled surgery', 'status' => 'fulfilled'],
    ];
}

function patientValue(string $key): string
{
    return trim((string) ($_POST[$key] ?? ''));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $formAction = trim((string) ($_POST['form_action'] ?? ''));
    $formTab = trim((string) ($_POST['tab'] ?? 'overview'));

    if ($formAction === 'Admit Patient') {
        $required = ['patient_name', 'age', 'sex', 'blood_type', 'barangay', 'diagnosis', 'admission', 'philhealth', 'status'];
        foreach ($required as $field) {
            if (patientValue($field) === '') {
                header('Location: ' . rhuDashboardUrl('patients', ['action' => 'Admit Patient', 'notice' => 'Please complete every patient field.']));
                exit;
            }
        }

        $_SESSION['rhu_patients'][] = [
            'id' => 'PAT-' . date('Y') . '-' . str_pad((string) (count($_SESSION['rhu_patients']) + 142), 4, '0', STR_PAD_LEFT),
            'name' => patientValue('patient_name'),
            'age' => patientValue('age'),
            'sex' => patientValue('sex'),
            'blood_type' => patientValue('blood_type'),
            'barangay' => patientValue('barangay'),
            'diagnosis' => patientValue('diagnosis'),
            'admission' => patientValue('admission'),
            'philhealth' => patientValue('philhealth'),
            'status' => patientValue('status'),
        ];
        header('Location: ' . rhuDashboardUrl('patients', ['notice' => 'Patient admitted and added to Patient Records.']));
        exit;
    }

    if ($formAction === 'Run Action') {
        $_SESSION['rhu_dashboard_submissions'][] = [
            'action' => patientValue('action_name'),
            'data' => ['notes' => patientValue('notes')],
            'created_at' => date('c'),
        ];
        header('Location: ' . rhuDashboardUrl($formTab, ['notice' => patientValue('action_name') . ' completed.']));
        exit;
    }

    if ($formAction === 'Add Staff') {
        foreach (['staff_name', 'position', 'contact', 'email', 'schedule', 'status'] as $field) {
            if (patientValue($field) === '') {
                header('Location: ' . rhuDashboardUrl('staff', ['action' => 'Add Staff', 'notice' => 'Please complete all required staff fields.']));
                exit;
            }
        }
        $_SESSION['rhu_staff'][] = [
            'id' => 'STF-' . str_pad((string) (count($_SESSION['rhu_staff']) + 1), 3, '0', STR_PAD_LEFT),
            'name' => patientValue('staff_name'),
            'position' => patientValue('position'),
            'status' => patientValue('status'),
            'contact' => patientValue('contact'),
            'email' => patientValue('email'),
            'schedule' => patientValue('schedule'),
            'license' => patientValue('license'),
        ];
        header('Location: ' . rhuDashboardUrl('staff', ['notice' => 'Staff member added to the directory.']));
        exit;
    }

    if ($formAction === 'Add Donor') {
        foreach (['donor_name', 'contact', 'blood_type', 'barangay', 'age', 'sex', 'cluster', 'availability'] as $field) {
            if (patientValue($field) === '') {
                header('Location: ' . rhuDashboardUrl('donors', ['action' => 'Add Donor', 'notice' => 'Please complete every donor field.']));
                exit;
            }
        }
        $_SESSION['rhu_donors'][] = [
            'id' => 'DNR-' . str_pad((string) (count($_SESSION['rhu_donors']) + 1), 3, '0', STR_PAD_LEFT),
            'name' => patientValue('donor_name'),
            'contact' => patientValue('contact'),
            'blood_type' => patientValue('blood_type'),
            'barangay' => patientValue('barangay'),
            'age' => patientValue('age'),
            'sex' => patientValue('sex'),
            'donations' => patientValue('donations') === '' ? '0' : patientValue('donations'),
            'cluster' => patientValue('cluster'),
            'availability' => patientValue('availability'),
        ];
        header('Location: ' . rhuDashboardUrl('donors', ['notice' => 'Donor added to the registry.']));
        exit;
    }

    if ($formAction === 'New Blood Request') {
        foreach (['blood_type', 'quantity', 'urgency', 'patient_info'] as $field) {
            if (patientValue($field) === '') {
                header('Location: ' . rhuDashboardUrl('requests', ['action' => 'New Blood Request', 'notice' => 'Please complete every request field.']));
                exit;
            }
        }
        $_SESSION['rhu_blood_requests'][] = [
            'id' => 'BR-' . date('Y') . '-' . str_pad((string) (39 + count($_SESSION['rhu_blood_requests']) + 1), 3, '0', STR_PAD_LEFT),
            'blood_type' => patientValue('blood_type'),
            'quantity' => patientValue('quantity'),
            'urgency' => patientValue('urgency'),
            'patient_info' => patientValue('patient_info'),
            'status' => 'pending',
        ];
        header('Location: ' . rhuDashboardUrl('requests', ['notice' => 'Blood request submitted.']));
        exit;
    }

    if ($formAction === 'Match Donors') {
        $requestId = patientValue('request_id');
        foreach ($_SESSION['rhu_blood_requests'] as &$bloodRequest) {
            if ($bloodRequest['id'] === $requestId && $bloodRequest['status'] !== 'fulfilled')
                $bloodRequest['status'] = 'matching';
        }
        unset($bloodRequest);
        header('Location: ' . rhuDashboardUrl('requests', ['notice' => 'Matching available donors for ' . $requestId . '.']));
        exit;
    }

    if (in_array($formAction, ['New Consultation', 'Create Referral', 'Add Child', 'Register Mother', 'Generic Form'], true)) {
        $_SESSION['rhu_dashboard_submissions'][] = [
            'action' => $formAction,
            'data' => $_POST,
            'created_at' => date('c'),
        ];
        header('Location: ' . rhuDashboardUrl($formTab, ['notice' => $formAction . ' saved successfully.']));
        exit;
    }

    if ($formAction === 'Record Transfusion') {
        $_SESSION['transfusions'][] = [
            'id' => 'TR-' . rand(1000, 9999),
            'patientName' => patientValue('patientName'),
            'bloodType' => patientValue('bloodType'),
            'units' => patientValue('units'),
            'date' => patientValue('date'),
            'transfusedBy' => patientValue('transfusedBy'),
            'component' => patientValue('component'),
            'reaction' => patientValue('reaction'),
        ];
        header('Location: ' . rhuDashboardUrl('transfusions', ['notice' => 'Transfusion record added successfully.']));
        exit;
    }

    if ($formAction === 'Create Referral') {
        $_SESSION['referrals'][] = [
            'id' => 'RF-' . rand(1000, 9999),
            'patientId' => patientValue('patientId'),
            'referredTo' => patientValue('referredTo'),
            'urgency' => patientValue('urgency'),
            'unitsNeeded' => patientValue('unitsNeeded'),
            'reason' => patientValue('reason'),
            'status' => 'Pending',
            'date' => date('Y-m-d')
        ];
        header('Location: ' . rhuDashboardUrl('referrals', ['notice' => 'Referral created successfully.']));
        exit;
    }
}

$patients = $_SESSION['rhu_patients'];
$staffDirectory = $_SESSION['rhu_staff'];
$donorRegistry = $_SESSION['rhu_donors'];
$bloodRequests = $_SESSION['rhu_blood_requests'];
$donorSearch = trim((string) ($_GET['q'] ?? ''));
$filteredDonors = array_values(array_filter($donorRegistry, static fn(array $donor): bool => $donorSearch === '' || str_contains(strtolower($donor['name'] . ' ' . $donor['blood_type'] . ' ' . $donor['barangay']), strtolower($donorSearch))));
$selectedPatient = null;
foreach ($patients as $patient) {
    if (($patient['id'] ?? '') === ($_GET['patient_id'] ?? '')) {
        $selectedPatient = $patient;
        break;
    }
}

$inventory = [['A+', 12, 'adequate'], ['A-', 3, 'critical'], ['B+', 10, 'low'], ['B-', 2, 'critical'], ['AB+', 5, 'adequate'], ['AB-', 1, 'critical'], ['O+', 18, 'good'], ['O-', 4, 'low']];
$opd = [['OPD-0610-01', 'Juan Dela Cruz', 'Hypertension', 'Halang', '08:15', 'completed'], ['OPD-0610-02', 'Maria Reyes', 'Acute respiratory infection', 'Mabini', '09:00', 'completed'], ['OPD-0610-03', 'Ramon Santos', 'Diabetes follow-up', 'Poblacion', '10:30', 'referred'], ['OPD-0610-04', 'Liza Mendoza', 'Prenatal checkup', 'San Jose', '11:15', 'waiting']];
$requests = [['BR-2026-041', 'O+', '2', 'Urgent', 'Ricardo Dimayuga', 'Matching'], ['BR-2026-040', 'A-', '1', 'Critical', 'Florencia Ramos', 'Pending'], ['BR-2026-039', 'B+', '2', 'Moderate', 'Leo Garcia', 'Fulfilled']];
$notifications = [['Critical Stock Alert', 'Metformin & Folic Acid critically low', 'critical'], ['Dengue Cluster Alert', '4 dengue cases in Halang and Mabini this week', 'critical'], ['Overdue Immunization', '3 children have overdue vaccines', 'warning'], ['High-Risk Prenatal', 'Florencia Ramos needs referral', 'critical']];
$programs = [['Immunization Coverage', '78%', '95%', false], ['Prenatal Coverage (4+ visits)', '82%', '90%', false], ['FP Prevalence Rate', '64%', '60%', true], ['TB Treatment Success', '91%', '85%', true], ['SAM Beneficiaries Covered', '100%', '100%', true], ['Blood Adequacy Rate', '65%', '80%', false], ['Facility-Based Delivery', '88%', '90%', false], ['Sanitation Compliance', '79%', '85%', false]];
$metrics = [['Today\'s OPD', 4, 'consultations', 'blue'], ['Blood Units', 55, '3 types critical', 'red'], ['Active TB Cases', 14, 'on treatment', 'orange'], ['Malnourished', 9, '3 SAM / 6 MAM', 'yellow'], ['Dengue Cases', 4, 'this week', 'purple'], ['Medicine Alerts', 5, '2 critical', 'teal']];
$secondary = [['Total Donors', 148, '92 available'], ['Active Patients', 7, 'admitted'], ['Prenatal Cases', 23, '3 high-risk'], ['FP Clients', 86, 'active acceptors'], ['Overdue Vaccines', 11, 'need visit'], ['Blood Drives', 2, 'scheduled'], ['Referrals', 3, 'pending'], ['Active BHWs', 18, 'of 20']];
$colors = ['blue' => 'bg-blue-600', 'red' => 'bg-red-600', 'orange' => 'bg-orange-500', 'yellow' => 'bg-yellow-500', 'purple' => 'bg-purple-600', 'teal' => 'bg-teal-600'];
$bloodDrives = [
    [
        'id' => 'BD-001',
        'title' => 'Barangay Mabini Blood Drive',
        'venue' => 'Barangay Hall',
        'barangay' => 'Mabini',
        'date' => 'July 28, 2026',
        'targetUnits' => 50,
        'registeredDonors' => 42,
        'unitsCollected' => 0,
        'organizer' => 'Philippine Red Cross',
        'status' => 'scheduled'
    ],
    [
        'id' => 'BD-002',
        'title' => 'Municipal Blood Donation Program',
        'venue' => 'RHU Covered Court',
        'barangay' => 'Poblacion',
        'date' => 'July 24, 2026',
        'targetUnits' => 80,
        'registeredDonors' => 67,
        'unitsCollected' => 24,
        'organizer' => 'RHU Nasugbu',
        'status' => 'ongoing'
    ],
    [
        'id' => 'BD-003',
        'title' => 'Youth Blood Donation Campaign',
        'venue' => 'BatStateU',
        'barangay' => 'Bukana',
        'date' => 'June 15, 2026',
        'targetUnits' => 58,
        'registeredDonors' => 58,
        'unitsCollected' => 55,
        'organizer' => 'RedPulse',
        'status' => 'completed'
    ]
];
$transfusions = [
    [
        'id' => 'TR-001',
        'patientName' => 'Juan Dela Cruz',
        'bloodType' => 'A+',
        'units' => 2,
        'date' => '2026-07-22',
        'transfusedBy' => 'Dr. Maria Santos',
        'component' => 'Packed Red Blood Cells',
        'reaction' => 'None'
    ],
    [
        'id' => 'TR-002',
        'patientName' => 'Ana Reyes',
        'bloodType' => 'O-',
        'units' => 1,
        'date' => '2026-07-20',
        'transfusedBy' => 'Dr. Jose Cruz',
        'component' => 'Whole Blood',
        'reaction' => 'Mild Fever'
    ],
    [
        'id' => 'TR-003',
        'patientName' => 'Pedro Ramos',
        'bloodType' => 'B+',
        'units' => 3,
        'date' => '2026-07-18',
        'transfusedBy' => 'Dr. Angela Lim',
        'component' => 'Platelets',
        'reaction' => 'None'
    ]
];

$referrals = [
    [
        'id' => 'RF-2026-001',
        'patientId' => 'PT-001',
        'patientName' => 'Juan Dela Cruz',
        'bloodType' => 'A+',
        'referredTo' => 'Batangas Provincial Hospital',
        'urgency' => 'critical',
        'unitsNeeded' => 2,
        'reason' => 'Severe blood loss due to vehicular accident',
        'status' => 'Pending',
        'date' => '2026-07-22'
    ],
    [
        'id' => 'RF-2026-002',
        'patientId' => 'PT-002',
        'patientName' => 'Maria Santos',
        'bloodType' => 'O-',
        'referredTo' => 'Philippine Red Cross - Batangas',
        'urgency' => 'urgent',
        'unitsNeeded' => 1,
        'reason' => 'Emergency blood replacement',
        'status' => 'Accepted',
        'date' => '2026-07-21'
    ],
    [
        'id' => 'RF-2026-003',
        'patientId' => 'PT-003',
        'patientName' => 'Pedro Reyes',
        'bloodType' => 'B+',
        'referredTo' => 'Nasugbu District Hospital',
        'urgency' => 'moderate',
        'unitsNeeded' => 3,
        'reason' => 'Scheduled surgery requiring blood support',
        'status' => 'Completed',
        'date' => '2026-07-19'
    ]
];

$immunizations = [
    [
        "id" => 1,
        "childName" => "Juan Dela Cruz",
        "motherName" => "Maria Dela Cruz",
        "barangay" => "Brgy. 1",
        "bhw" => "Ana Santos",
        "age" => "6 months",
        "dob" => "2025-01-10",
        "nextVisit" => "2026-08-12",
        "status" => "on_schedule",
        "vaccines" => [
            ["name" => "BCG", "date" => "2025-01-11", "lot" => "BCG-001", "status" => "given"],
            ["name" => "Pentavalent 1", "date" => "2025-03-10", "lot" => "PENTA-101", "status" => "given"],
            ["name" => "OPV 2", "date" => "2026-08-12", "lot" => "", "status" => "due"]
        ]
    ]
];

$maternalCases = [
    [
        'id' => 'MAT-2026-001',
        'name' => 'Elena Gonzales',
        'age' => '28',
        'gravida' => '2',
        'para' => '1',
        'aog' => '32 weeks',
        'lmp' => '2025-12-10',
        'edc' => '2026-09-17',
        'bloodType' => 'O+',
        'riskLevel' => 'low',
        'status' => 'active_prenatal',
        'philhealthStatus' => 'enrolled',
        'prenatalVisits' => 4,
        'midwife' => 'Nurse Angela Reyes',
        'lastVisit' => '2026-07-10',
        'nextVisit' => '2026-08-05',
        'deliveryPlan' => 'RHU Lying-in Clinic',
        'risks' => [],
        'labResults' => ['Hb' => '12.1 g/dL', 'Blood Sugar' => 'Normal', 'Urine' => 'Negative'],
        'supplements' => ['Folic Acid', 'Iron Supplement']
    ]
];

$dueVaccines = 5;
$overdueVaccines = 2;
?>
<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <base href="<?= e($rhuDashboardPath) ?>">
    <title>RedPulse RHU Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>

<body class="min-h-screen bg-gray-50 text-gray-900">
    <header class="sticky top-0 z-40 bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-xl">
        <div class="px-4 py-3 sm:px-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-xl text-red-200">
                        ♥</div>
                    <div>
                        <div class="flex items-center gap-2">
                            <h1 class="text-lg font-bold">RedPulse RHU</h1><span
                                class="hidden rounded-full border border-blue-500 bg-blue-600 px-2 py-0.5 text-xs text-blue-100 sm:inline">Integrated
                                Health System</span>
                        </div>
                        <p class="text-xs text-blue-200">Nasugbu Rural Health Unit I — RHU-NSG-001 | Nasugbu, Batangas
                        </p>
                    </div>
                </div>
                <div class="flex items-center gap-2">
                    <div class="hidden text-right lg:block">
                        <p class="text-sm font-semibold">Dr. Maria C. Santos</p>
                        <p class="text-xs text-blue-200">Municipal Health Officer</p>
                    </div><a href="<?= e(rhuDashboardUrl($tab, ['notifs' => 1])) ?>"
                        class="relative rounded-lg p-2 hover:bg-blue-600" aria-label="Notifications">♢<span
                            class="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border border-blue-700 bg-red-400"></span></a><a
                        href="<?= e($appBase) ?>/RHUAdminDashboard.php"
                        class="hidden rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20 sm:block">Admin
                        Panel</a><a href="<?= e($appBase) ?>/" class="rounded-lg p-2 hover:bg-blue-600"
                        title="Logout">↪</a>
                </div>
            </div>
            <nav class="mt-3 flex gap-1 overflow-x-auto pb-1"><?php foreach ($tabs as $id => $label): ?><a
                        href="<?= e(rhuDashboardUrl($id)) ?>"
                        class="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold <?= $tab === $id ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-blue-600' ?>"><?= e($label) ?></a><?php endforeach; ?>
            </nav>
        </div>
    </header>
    <main class="mx-auto max-w-7xl px-4 py-5 pb-20 sm:px-6">
        <?php if ($notice !== ''): ?>
            <div
                class="mb-4 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                <span><?= e($notice) ?></span><a href="?tab=<?= e($tab) ?>" class="font-semibold text-green-700">Close</a>
            </div><?php endif; ?>
        <?php if (isset($_GET['notifs'])): ?>
            <div class="mb-4 rounded-xl border border-blue-200 bg-white shadow-lg">
                <div class="flex items-center justify-between border-b p-4">
                    <h2 class="font-bold">Notifications</h2><a href="?tab=<?= e($tab) ?>"
                        class="text-sm text-blue-600">Close</a>
                </div><?php foreach ($notifications as $n): ?>
                    <div class="flex gap-3 border-b p-3 last:border-0"><span
                            class="mt-1.5 h-2 w-2 rounded-full <?= $n[2] === 'critical' ? 'bg-red-500' : 'bg-yellow-500' ?>"></span>
                        <div>
                            <p class="text-sm font-semibold"><?= e($n[0]) ?></p>
                            <p class="text-xs text-gray-600"><?= e($n[1]) ?></p>
                        </div>
                    </div><?php endforeach; ?>
            </div><?php endif; ?>

        <?php if ($tab === 'overview'): ?>
            <div class="space-y-4">
                <section class="flex flex-wrap items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4"><span
                        class="text-red-600">⚠</span>
                    <div class="flex-1">
                        <p class="text-sm font-bold text-red-800">Active Alerts (3)</p>
                        <p class="text-sm text-red-700">Dengue cluster in Halang/Mabini • 5 medicine items need resupply • 3
                            high-risk pregnant patients</p>
                    </div><a href="?tab=medicine"
                        class="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">View All</a>
                </section>
                <section class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                    <?php foreach ($metrics as [$label, $value, $sub, $color]): ?><a
                            href="?tab=<?= e($label === 'Today\'s OPD' ? 'opd' : ($label === 'Blood Units' ? 'blood_inventory' : ($label === 'Medicine Alerts' ? 'medicine' : 'analytics'))) ?>"
                            class="rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <div
                                class="mb-2 flex h-8 w-8 items-center justify-center rounded-lg text-white <?= $colors[$color] ?>">
                                ●</div>
                            <p class="text-2xl font-black"><?= e($value) ?></p>
                            <p class="text-xs font-bold text-gray-700"><?= e($label) ?></p>
                            <p class="text-xs text-gray-400"><?= e($sub) ?></p>
                        </a><?php endforeach; ?></section>
                <section class="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
                    <?php foreach ($secondary as [$label, $value, $sub]): ?>
                        <div class="rounded-xl border border-gray-100 bg-white p-3 text-center shadow-sm">
                            <p class="text-xl font-black text-blue-600"><?= e($value) ?></p>
                            <p class="text-xs font-bold text-gray-700"><?= e($label) ?></p>
                            <p class="text-xs text-gray-400"><?= e($sub) ?></p>
                        </div><?php endforeach; ?>
                </section>
                <section class="grid gap-4 md:grid-cols-2">
                    <div class="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h2 class="mb-4 font-bold">Weekly OPD Consultations</h2>
                        <div class="flex h-40 items-end justify-between gap-2 border-b border-l px-3 pt-3">
                            <?php foreach ([24, 31, 18, 27, 35, 15, 8] as $i => $n): ?>
                                <div class="flex flex-1 flex-col items-center gap-1">
                                    <div class="w-full rounded-t bg-blue-500" style="height:<?= $n * 3 ?>px"></div><span
                                        class="text-[10px] text-gray-500"><?= ['M', 'T', 'W', 'T', 'F', 'S', 'S'][$i] ?></span>
                                </div><?php endforeach; ?>
                        </div>
                    </div>
                    <div class="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <h2 class="mb-4 font-bold">Disease Surveillance (Week 23)</h2>
                        <?php foreach ([['Dengue Fever', 4], ['Acute Diarrhea', 3], ['Leptospirosis', 2], ['Influenza-like illness', 6]] as [$name, $count]): ?>
                            <div class="mb-3">
                                <div class="mb-1 flex justify-between text-xs"><span><?= e($name) ?></span><b><?= e($count) ?>
                                        cases</b></div>
                                <div class="h-2 rounded-full bg-gray-100">
                                    <div class="h-2 rounded-full bg-red-500" style="width:<?= $count * 15 ?>%"></div>
                                </div>
                            </div><?php endforeach; ?>
                    </div>
                </section>
                <section class="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                    <h2 class="mb-4 font-bold">Health Program Indicators (June 2026)</h2>
                    <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
                        <?php foreach ($programs as [$label, $value, $target, $met]): ?>
                            <div class="rounded-xl border border-gray-100 bg-gray-50 p-3"><span
                                    class="rounded-full px-2 py-0.5 text-xs font-semibold <?= $met ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700' ?>"><?= $met ? 'Target Met' : 'Below Target' ?></span>
                                <p class="mt-2 text-2xl font-black <?= $met ? 'text-green-600' : 'text-orange-600' ?>">
                                    <?= e($value) ?></p>
                                <p class="text-xs font-semibold text-gray-700"><?= e($label) ?></p>
                                <p class="text-xs text-gray-400">Target: <?= e($target) ?></p>
                            </div><?php endforeach; ?>
                    </div>
                </section>
            </div>

        <?php elseif ($tab === 'blood_inventory'): ?>
            <section class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-xl font-bold">Blood Inventory</h2>
                        <p class="text-sm text-gray-500">Current RHU blood bank stock</p>
                    </div>
                    <div class="flex gap-2"><a href="?tab=blood_inventory&amp;action=Request+Resupply"
                            class="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700">Request
                            Resupply</a><a href="?tab=requests&amp;action=New+Request"
                            class="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white">+ New Request</a></div>
                </div>
                <div class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <table class="w-full text-sm">
                        <thead class="bg-gray-50 text-left text-xs uppercase text-gray-500">
                            <tr>
                                <th class="p-3">Blood Type</th>
                                <th class="p-3">Units</th>
                                <th class="p-3">Status</th>
                                <th class="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody><?php foreach ($inventory as [$type, $units, $status]): ?>
                                <tr class="border-t">
                                    <td class="p-3 font-bold"><?= e($type) ?></td>
                                    <td class="p-3"><?= e($units) ?></td>
                                    <td class="p-3"><span
                                            class="rounded-full px-2 py-1 text-xs font-semibold <?= $status === 'critical' ? 'bg-red-100 text-red-700' : ($status === 'low' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700') ?>"><?= e(ucfirst($status)) ?></span>
                                    </td>
                                    <td class="p-3"><a href="?tab=blood_inventory&amp;action=Request+More+<?= e($type) ?>"
                                            class="text-xs font-semibold text-blue-600 hover:underline">Request More</a></td>
                                </tr><?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </section>

        <?php elseif ($tab === 'opd'): ?>
            <section>
                <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-xl font-bold">OPD / Consultations</h2>
                        <p class="text-sm text-gray-500">Today's patient queue and completed consultations</p>
                    </div>
                    <div class="flex gap-2"><a href="?tab=opd&amp;action=Export+OPD"
                            class="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700">Export</a><a
                            href="?tab=opd&amp;action=New+Consultation"
                            class="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white">+ New Consultation</a>
                    </div>
                </div>
                <div class="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
                    <table class="min-w-full text-sm">
                        <thead class="bg-gray-50 text-left text-xs uppercase text-gray-500">
                            <tr><?php foreach (['Record', 'Patient', 'Chief complaint', 'Barangay', 'Time', 'Status'] as $h): ?>
                                    <th class="p-3"><?= e($h) ?></th><?php endforeach; ?>
                            </tr>
                        </thead>
                        <tbody><?php foreach ($opd as $row): ?>
                                <tr class="border-t"><?php foreach ($row as $i => $cell): ?>
                                        <td class="p-3 <?= $i === 1 ? 'font-semibold' : '' ?>"><?= e($cell) ?></td><?php endforeach; ?>
                                </tr><?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </section>

        <?php elseif ($tab === 'requests'): ?>
            <section class="space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-xl font-bold text-gray-900">🩸 Blood Requests</h2>
                    <a href="<?= e(rhuDashboardUrl('requests', ['action' => 'New Request'])) ?>"
                        class="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">+ New
                        Request</a>
                </div>
                <?php
                $pending = count(array_filter($bloodRequests, fn($r) => $r['status'] == 'pending'));
                $matching = count(array_filter($bloodRequests, fn($r) => $r['status'] == 'matching'));
                $fulfilled = count(array_filter($bloodRequests, fn($r) => $r['status'] == 'fulfilled'));
                $referred = count(array_filter($bloodRequests, fn($r) => $r['status'] == 'referred'));
                ?>
                <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <?php foreach ([['Pending', $pending], ['Matching', $matching], ['Fulfilled', $fulfilled], ['Referred', $referred]] as $c): ?>
                        <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                            <p class="text-2xl font-black"><?= $c[1] ?></p>
                            <p class="mt-1 text-xs font-semibold text-gray-600"><?= $c[0] ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
                <div class="space-y-3">
                    <?php foreach ($bloodRequests as $req): ?>
                        <?php $border = $req['urgency'] == 'critical' ? 'border-red-500' : ($req['urgency'] == 'urgent' ? 'border-orange-400' : 'border-yellow-400'); ?>
                        <div class="rounded-xl border-l-4 <?= $border ?> bg-white p-4 shadow-sm">
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div class="flex-1">
                                    <div class="mb-1 flex flex-wrap items-center gap-2">
                                        <span class="font-mono text-xs text-gray-400"><?= e($req['id']) ?></span>
                                        <span
                                            class="rounded-full border px-2 py-0.5 text-xs font-bold"><?= strtoupper($req['urgency']) ?></span>
                                    </div>
                                    <p class="text-sm text-gray-600">
                                        <?= e($req['blood_type'] . ' • ' . $req['quantity'] . ' unit(s)') ?></p>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span
                                        class="rounded-full bg-yellow-100 px-2 py-1 text-xs font-semibold"><?= ucfirst($req['status']) ?></span>
                                    <?php if ($req['status'] != 'fulfilled'): ?>
                                        <a href="<?= e(rhuDashboardUrl('requests', ['action' => 'Match Donors', 'id' => $req['id']])) ?>"
                                            class="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700">Match
                                            Donors</a>
                                    <?php endif; ?>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </section>

        <?php elseif ($tab === 'donors'): ?>
            <section class="space-y-4 sm:space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-xl font-bold text-gray-900">♟ <span>Donor Registry</span></h2>
                    <div class="flex w-full gap-2 sm:w-auto">
                        <form method="get" class="relative flex-1 sm:flex-none"><input type="hidden" name="tab"
                                value="donors"><span
                                class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">⌕</span><input name="q"
                                value="<?= e($donorSearch) ?>" placeholder="Search donors..."
                                class="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-4 text-sm sm:w-56"></form><a
                            href="<?= e(rhuDashboardUrl('donors', ['action' => 'Add Donor'])) ?>"
                            class="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700">＋
                            Add Donor</a>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <?php foreach ([['Total Registered', count($donorRegistry), 'text-blue-600'], ['Available Now', count(array_filter($donorRegistry, static fn($d) => $d['availability'] === 'Available')), 'text-green-600'], ['Reliable Donors', count(array_filter($donorRegistry, static fn($d) => $d['cluster'] === 'reliable')), 'text-purple-600']] as [$label, $value, $color]): ?>
                        <div class="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
                            <p class="text-2xl font-black <?= e($color) ?>"><?= e($value) ?></p>
                            <p class="mt-0.5 text-xs font-semibold text-gray-600"><?= e($label) ?></p>
                        </div><?php endforeach; ?>
                </div>
                <div class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div class="overflow-x-auto">
                        <table class="min-w-[850px] w-full text-sm">
                            <thead class="bg-gray-50">
                                <tr><?php foreach (['ID', 'Name', 'Blood Type', 'Barangay', 'Age/Sex', 'Donations', 'Cluster', 'Status', 'Actions'] as $h): ?>
                                        <th
                                            class="whitespace-nowrap px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                            <?= e($h) ?></th><?php endforeach; ?>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100"><?php foreach ($filteredDonors as $donor): ?>
                                    <tr class="hover:bg-gray-50">
                                        <td class="px-4 py-3 font-mono text-xs text-gray-500"><?= e($donor['id']) ?></td>
                                        <td class="px-4 py-3">
                                            <p class="whitespace-nowrap font-semibold text-gray-900"><?= e($donor['name']) ?>
                                            </p>
                                            <p class="text-xs text-gray-500"><?= e($donor['contact']) ?></p>
                                        </td>
                                        <td class="px-4 py-3"><span
                                                class="rounded bg-red-50 px-2 py-0.5 font-bold text-red-600"><?= e($donor['blood_type']) ?></span>
                                        </td>
                                        <td class="px-3 py-2.5 text-gray-600"><?= e($donor['barangay']) ?></td>
                                        <td class="whitespace-nowrap px-3 py-2.5 text-gray-600">
                                            <?= e($donor['age'] . 'y / ' . $donor['sex']) ?></td>
                                        <td class="px-4 py-3 font-bold text-gray-900"><?= e($donor['donations']) ?></td>
                                        <td class="px-4 py-3"><span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold <?= $donor['cluster'] === 'reliable' ? 'bg-blue-100 text-blue-700' : ($donor['cluster'] === 'moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-purple-100 text-purple-700') ?>"><?= e($donor['cluster']) ?></span>
                                        </td>
                                        <td class="px-4 py-3"><span
                                                class="rounded-full px-2 py-0.5 text-xs font-semibold <?= $donor['availability'] === 'Available' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500' ?>"><?= e($donor['availability']) ?></span>
                                        </td>
                                        <td class="px-4 py-3"><a
                                                href="<?= e(rhuDashboardUrl('donors', ['action' => 'View Donor', 'donor_id' => $donor['id']])) ?>"
                                                class="mr-2 text-blue-600" title="View">◉</a><a
                                                href="<?= e(rhuDashboardUrl('donors', ['action' => 'Edit Donor', 'donor_id' => $donor['id']])) ?>"
                                                class="text-green-600" title="Edit">✎</a></td>
                                    </tr><?php endforeach; ?><?php if (!$filteredDonors): ?>
                                    <tr>
                                        <td colspan="9" class="p-6 text-center text-gray-500">No donors matched your search.
                                        </td>
                                    </tr><?php endif; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

        <?php elseif ($tab === 'patients'): ?>
            <section class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-xl font-bold">Patient Records</h2>
                        <p class="text-sm text-gray-500">Admitted patient records</p>
                    </div><a href="<?= e(rhuDashboardUrl('patients', ['action' => 'Admit Patient'])) ?>"
                        class="rounded-lg bg-purple-600 px-3 py-2 text-sm font-semibold text-white">+ Admit Patient</a>
                </div>
                <div class="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
                    <table class="min-w-full text-sm">
                        <thead class="bg-gray-50 text-left text-xs uppercase text-gray-500">
                            <tr><?php foreach (['Name', 'Age/Sex', 'Blood Type', 'Barangay', 'Diagnosis', 'Admission', 'PhilHealth', 'Status', 'Action'] as $heading): ?>
                                    <th class="p-3"><?= e($heading) ?></th><?php endforeach; ?>
                            </tr>
                        </thead>
                        <tbody><?php foreach ($patients as $patient): ?>
                                <tr class="border-t">
                                    <td class="p-3 font-semibold"><?= e($patient['name']) ?></td>
                                    <td class="p-3"><?= e($patient['age'] . ' / ' . $patient['sex']) ?></td>
                                    <td class="p-3 font-semibold"><?= e($patient['blood_type']) ?></td>
                                    <td class="p-3"><?= e($patient['barangay']) ?></td>
                                    <td class="p-3"><?= e($patient['diagnosis']) ?></td>
                                    <td class="p-3"><?= e($patient['admission']) ?></td>
                                    <td class="p-3"><?= e($patient['philhealth']) ?></td>
                                    <td class="p-3"><span
                                            class="rounded-full bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700"><?= e($patient['status']) ?></span>
                                    </td>
                                    <td class="p-3"><a
                                            href="<?= e(rhuDashboardUrl('patients', ['action' => 'View Patient Record', 'patient_id' => $patient['id']])) ?>"
                                            class="text-xs font-semibold text-blue-600 hover:underline">View</a></td>
                                </tr><?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </section>

        <?php elseif ($tab === 'staff'): ?>
            <section class="space-y-4 sm:space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-xl font-bold text-gray-900">⚕ <span>RHU Staff Directory</span>
                    </h2><a href="<?= e(rhuDashboardUrl('staff', ['action' => 'Add Staff'])) ?>"
                        class="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">＋
                        Add Staff</a>
                </div>
                <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><?php foreach ($staffDirectory as $staff): ?>
                        <article class="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div class="mb-3 flex items-center gap-3">
                                <div
                                    class="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                                    <?= e(strtoupper(substr((string) strrchr(' ' . $staff['name'], ' '), 1, 1))) ?></div>
                                <div class="min-w-0 flex-1">
                                    <p class="truncate text-sm font-bold text-gray-900"><?= e($staff['name']) ?></p><span
                                        class="rounded-full bg-blue-100 px-2 py-0.5 text-xs text-blue-700"><?= e($staff['position']) ?></span>
                                </div><span
                                    class="rounded-full px-2 py-0.5 text-xs font-semibold <?= $staff['status'] === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500' ?>"><?= e($staff['status']) ?></span>
                            </div>
                            <div class="space-y-1.5 text-xs text-gray-600">
                                <p>☎ <?= e($staff['contact']) ?></p>
                                <p>✉ <?= e($staff['email']) ?></p>
                                <p>◷ <?= e($staff['schedule']) ?></p><?php if ($staff['license'] !== ''): ?>
                                    <p>◈ <?= e($staff['license']) ?></p><?php endif; ?>
                            </div>
                        </article><?php endforeach; ?>
                </div>
            </section>

        <?php elseif ($tab === 'drives'): ?>
            <section class="space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-xl font-bold text-gray-900">📅 Blood Drive Management</h2>
                    <a href="<?= e(rhuDashboardUrl('drives', ['action' => 'Schedule Drive'])) ?>"
                        class="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">+
                        Schedule Drive</a>
                </div>
                <?php
                $scheduled = count(array_filter($bloodDrives, fn($d) => $d['status'] == 'scheduled'));
                $ongoing = count(array_filter($bloodDrives, fn($d) => $d['status'] == 'ongoing'));
                $completed = count(array_filter($bloodDrives, fn($d) => $d['status'] == 'completed'));
                $units = array_sum(array_column($bloodDrives, 'unitsCollected'));
                ?>
                <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-blue-600"><?= $scheduled ?></p>
                        <p class="mt-1 text-xs font-semibold text-gray-600">Scheduled</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-green-600"><?= $ongoing ?></p>
                        <p class="mt-1 text-xs font-semibold text-gray-600">Ongoing</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-gray-700"><?= $completed ?></p>
                        <p class="mt-1 text-xs font-semibold text-gray-600">Completed</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-red-600"><?= $units ?></p>
                        <p class="mt-1 text-xs font-semibold text-gray-600">Units Collected</p>
                    </div>
                </div>
                <div class="grid gap-4 md:grid-cols-2">
                    <?php foreach ($bloodDrives as $drive): ?>
                        <?php $border = $drive['status'] == 'scheduled' ? 'border-blue-200' : ($drive['status'] == 'ongoing' ? 'border-green-300' : 'border-gray-200'); ?>
                        <?php $badge = $drive['status'] == 'scheduled' ? 'bg-blue-100 text-blue-700' : ($drive['status'] == 'ongoing' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'); ?>
                        <div class="rounded-xl border-2 <?= $border ?> bg-white p-5 shadow-sm">
                            <div class="mb-3 flex items-start justify-between">
                                <div>
                                    <div class="flex items-center gap-2">
                                        <h3 class="font-bold text-gray-900"><?= e($drive['title']) ?></h3>
                                        <span
                                            class="rounded-full px-2 py-0.5 text-xs font-semibold <?= $badge ?>"><?= ucfirst($drive['status']) ?></span>
                                    </div>
                                </div>
                            </div>
                            <div class="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                                <div class="text-gray-600">📍 <?= e($drive['venue']) ?>, <?= e($drive['barangay']) ?></div>
                                <div class="text-gray-600">📅 <?= e($drive['date']) ?></div>
                                <div class="text-gray-600">🩸 Target: <?= e($drive['targetUnits']) ?> units</div>
                                <div class="text-gray-600">👥 Registered: <?= e($drive['registeredDonors']) ?> donors</div>
                            </div>
                            <div class="mt-3 flex flex-wrap gap-2">
                                <span
                                    class="rounded-full border border-blue-100 bg-blue-50 px-2 py-1 text-xs text-blue-700"><?= e($drive['organizer']) ?></span>
                                <?php if ($drive['unitsCollected'] > 0): ?><span
                                        class="rounded-full border border-green-100 bg-green-50 px-2 py-1 text-xs text-green-700"><?= e($drive['unitsCollected']) ?>
                                        units collected</span><?php endif; ?>
                            </div>
                            <div class="mt-4 flex gap-2">
                                <a href="<?= e(rhuDashboardUrl('drives', ['action' => 'View Details', 'id' => $drive['id']])) ?>"
                                    class="flex-1 rounded-lg border border-gray-300 py-2 text-center text-xs font-semibold text-gray-700 hover:bg-gray-50">View
                                    Details</a>
                                <?php if ($drive['status'] == 'scheduled'): ?>
                                    <a href="<?= e(rhuDashboardUrl('drives', ['action' => 'Edit Drive', 'id' => $drive['id']])) ?>"
                                        class="flex-1 rounded-lg bg-blue-600 py-2 text-center text-xs font-semibold text-white hover:bg-blue-700">Edit
                                        Drive</a>
                                <?php endif; ?>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </section>

        <?php elseif ($tab == 'transfusions'): ?>
            <section class="space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-xl font-bold text-gray-900">💉 Transfusion Log</h2>
                    <a href="<?= e(rhuDashboardUrl('transfusions', ['action' => 'Record Transfusion'])) ?>"
                        class="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">+
                        Record Transfusion</a>
                </div>
                <div class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div class="overflow-x-auto">
                        <table class="min-w-[900px] w-full text-sm">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-4 py-3 text-left">Record ID</th>
                                    <th class="px-4 py-3 text-left">Patient</th>
                                    <th class="px-4 py-3 text-left">Blood Type</th>
                                    <th class="px-4 py-3 text-left">Units</th>
                                    <th class="px-4 py-3 text-left">Date</th>
                                    <th class="px-4 py-3 text-left">Ordered By</th>
                                    <th class="px-4 py-3 text-left">Component</th>
                                    <th class="px-4 py-3 text-left">Outcome</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                <?php foreach ($transfusions as $tr): ?>
                                    <tr class="hover:bg-gray-50">
                                        <td class="px-4 py-3 font-mono text-xs text-gray-500"><?= e($tr['id']) ?></td>
                                        <td class="px-4 py-3 font-semibold"><?= e($tr['patientName']) ?></td>
                                        <td class="px-4 py-3"><span
                                                class="rounded bg-red-50 px-2 py-1 font-bold text-red-600"><?= e($tr['bloodType']) ?></span>
                                        </td>
                                        <td class="px-4 py-3 font-bold"><?= e($tr['units']) ?></td>
                                        <td class="px-4 py-3"><?= e($tr['date']) ?></td>
                                        <td class="px-4 py-3"><?= e($tr['transfusedBy']) ?></td>
                                        <td class="px-4 py-3"><?= e($tr['component']) ?></td>
                                        <td class="px-4 py-3">
                                            <?php if ($tr['reaction'] == 'None'): ?>
                                                <span
                                                    class="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">No
                                                    Reaction</span>
                                            <?php else: ?>
                                                <span
                                                    class="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700"><?= e($tr['reaction']) ?></span>
                                            <?php endif; ?>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

        <?php elseif ($tab === 'referrals'): ?>
            <section class="space-y-5">
                <div class="flex items-center justify-between">
                    <h2 class="text-xl font-bold text-gray-900">📤 Referrals</h2>
                    <a href="<?= e(rhuDashboardUrl('referrals', ['action' => 'Create Referral'])) ?>"
                        class="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700">+ Create Referral</a>
                </div>
                <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <?php
                    $pending = count(array_filter($referrals, fn($r) => strtolower($r['status']) == 'pending'));
                    $accepted = count(array_filter($referrals, fn($r) => strtolower($r['status']) == 'accepted'));
                    $completed = count(array_filter($referrals, fn($r) => strtolower($r['status']) == 'completed'));
                    $total = count($referrals);
                    ?>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-purple-600"><?= $total ?></p>
                        <p class="text-xs font-semibold text-gray-600">Total Referrals</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-yellow-500"><?= $pending ?></p>
                        <p class="text-xs font-semibold text-gray-600">Pending</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-blue-600"><?= $accepted ?></p>
                        <p class="text-xs font-semibold text-gray-600">Accepted</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-green-600"><?= $completed ?></p>
                        <p class="text-xs font-semibold text-gray-600">Completed</p>
                    </div>
                </div>
                <div class="space-y-3 mt-5">
                    <?php foreach ($referrals as $ref): ?>
                        <?php
                        $urgencyColor = match (strtolower($ref['urgency'])) { 'critical' => 'border-red-500', 'urgent' => 'border-orange-500', 'moderate' => 'border-yellow-500', default => 'border-blue-500'};
                        $statusColor = match (strtolower($ref['status'])) { 'pending' => 'bg-yellow-100 text-yellow-700', 'accepted' => 'bg-blue-100 text-blue-700', 'completed' => 'bg-green-100 text-green-700', default => 'bg-gray-100 text-gray-700'};
                        ?>
                        <div class="rounded-xl border-l-4 <?= $urgencyColor ?> bg-white p-4 shadow-sm">
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div class="flex-1">
                                    <div class="mb-1 flex items-center gap-2">
                                        <span class="font-mono text-xs text-gray-400"><?= e($ref['id']) ?></span>
                                        <span
                                            class="rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-bold text-red-600"><?= strtoupper(e($ref['urgency'])) ?></span>
                                    </div>
                                    <h3 class="font-bold text-gray-900"><?= e($ref['patientName']) ?></h3>
                                    <p class="mt-1 text-sm text-gray-600">Blood Type: <strong
                                            class="text-red-600"><?= e($ref['bloodType']) ?></strong> •
                                        <?= e($ref['unitsNeeded']) ?> unit(s)</p>
                                    <p class="mt-1 text-sm text-gray-600">Referred To:
                                        <strong><?= e($ref['referredTo']) ?></strong></p>
                                    <p class="mt-1 text-sm text-gray-500"><?= e($ref['reason']) ?></p>
                                    <p class="mt-2 text-xs text-gray-400"><?= e($ref['date']) ?></p>
                                </div>
                                <div class="flex flex-col items-end gap-2">
                                    <span
                                        class="rounded-full px-3 py-1 text-xs font-semibold <?= $statusColor ?>"><?= e($ref['status']) ?></span>
                                    <button
                                        class="rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-700">View
                                        Details</button>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </section>

        <?php elseif ($tab === 'immunization'): ?>
            <div class="space-y-4 sm:space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="text-base sm:text-xl font-bold text-gray-900 flex items-center gap-2">🧪 Immunization Program
                        (EPI)</h2>
                    <a href="<?= e(rhuDashboardUrl('immunization', ['action' => 'Add Child'])) ?>"
                        class="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700">➕
                        Add Child</a>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <?php foreach ([['Total Children', count($immunizations), 'text-teal-600'], ['On Schedule', 1, 'text-green-600'], ['Due This Month', $dueVaccines, 'text-yellow-600'], ['Overdue', $overdueVaccines, 'text-red-600']] as $s): ?>
                        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
                            <p class="text-2xl font-black <?= $s[2] ?>"><?= $s[1] ?></p>
                            <p class="text-xs text-gray-600 font-semibold mt-1"><?= $s[0] ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
                <div class="space-y-3">
                    <?php foreach ($immunizations as $child): ?>
                        <details class="bg-white rounded-xl shadow-sm border border-gray-100">
                            <summary class="cursor-pointer list-none p-4">
                                <div class="flex justify-between items-start">
                                    <div>
                                        <span
                                            class="text-xs px-2 py-1 rounded-full font-bold bg-green-100 text-green-700"><?= ucwords(str_replace('_', ' ', $child['status'])) ?></span>
                                        <span class="text-xs text-gray-500 ml-2"><?= $child['age'] ?></span>
                                        <h3 class="font-bold text-gray-900 mt-2"><?= $child['childName'] ?></h3>
                                        <p class="text-xs text-gray-500">Mother: <?= $child['motherName'] ?> •
                                            <?= $child['barangay'] ?> • BHW: <?= $child['bhw'] ?></p>
                                        <p class="text-xs text-gray-500">DOB: <?= $child['dob'] ?> • Next Visit: <strong
                                                class="text-teal-700"><?= $child['nextVisit'] ?></strong></p>
                                    </div>
                                </div>
                            </summary>
                            <div class="border-t border-gray-100 p-4 bg-gray-50">
                                <p class="text-xs font-bold uppercase text-gray-500 mb-3">Vaccination Record</p>
                                <div class="overflow-x-auto">
                                    <table class="w-full text-sm min-w-[600px]">
                                        <thead class="bg-white">
                                            <tr>
                                                <th class="px-3 py-2 text-left">Vaccine</th>
                                                <th class="px-3 py-2 text-left">Date Given</th>
                                                <th class="px-3 py-2 text-left">Lot No.</th>
                                                <th class="px-3 py-2 text-left">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-gray-100">
                                            <?php foreach ($child['vaccines'] as $v): ?>
                                                <tr>
                                                    <td class="px-3 py-2 font-semibold"><?= $v['name'] ?></td>
                                                    <td class="px-3 py-2"><?= $v['date'] ?></td>
                                                    <td class="px-3 py-2 font-mono text-xs">
                                                        <?= !empty($v['lot']) ? $v['lot'] : '—' ?></td>
                                                    <td class="px-3 py-2"><span
                                                            class="text-xs px-2 py-1 rounded-full font-semibold <?= $v['status'] == 'given' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700' ?>"><?= ucfirst($v['status']) ?></span>
                                                    </td>
                                                </tr>
                                            <?php endforeach; ?>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </details>
                    <?php endforeach; ?>
                </div>
            </div>

        <?php elseif ($tab === 'maternal'): ?>
            <div class="space-y-4 sm:space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2 class="flex items-center gap-2 text-base font-bold text-gray-900 sm:text-xl">🤰 Maternal Health
                        Program</h2>
                    <a href="<?= e(rhuDashboardUrl('maternal', ['action' => 'Register Mother'])) ?>"
                        class="flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-700">➕
                        Register Mother</a>
                </div>
                <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <?php foreach ([['Active Prenatal', 1, 'text-pink-600'], ['High Risk', 0, 'text-red-600'], ['Postpartum', 0, 'text-purple-600'], ['PhilHealth Enrolled', 1, 'text-green-600']] as $s): ?>
                        <div class="rounded-xl border border-gray-100 bg-white p-4 text-center shadow-sm">
                            <p class="text-2xl font-black <?= $s[2] ?>"><?= $s[1] ?></p>
                            <p class="mt-1 text-xs font-semibold text-gray-600"><?= $s[0] ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
                <div class="space-y-4">
                    <?php foreach ($maternalCases as $mom): ?>
                        <div class="rounded-xl border-l-4 border-green-400 bg-white p-5 shadow-sm">
                            <div class="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <div class="mb-2 flex flex-wrap gap-2">
                                        <span
                                            class="rounded-full bg-green-100 text-green-700 px-2 py-0.5 text-xs font-bold"><?= strtoupper($mom['riskLevel']) ?>
                                            RISK</span>
                                        <span
                                            class="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-semibold text-pink-700"><?= ucwords(str_replace('_', ' ', $mom['status'])) ?></span>
                                    </div>
                                    <h3 class="font-bold text-gray-900"><?= e($mom['name']) ?> <span
                                            class="text-sm font-normal text-gray-500">• <?= e($mom['age']) ?>y •
                                            G<?= e($mom['gravida']) ?> P<?= e($mom['para']) ?></span></h3>
                                    <p class="mt-1 text-sm text-gray-600">AOG: <strong><?= e($mom['aog']) ?></strong> • LMP:
                                        <?= e($mom['lmp']) ?> • EDC: <strong
                                            class="text-pink-700"><?= e($mom['edc']) ?></strong></p>
                                    <p class="text-sm text-gray-600">Blood Type: <strong
                                            class="text-red-600"><?= e($mom['bloodType']) ?></strong> •
                                        <?= e($mom['prenatalVisits']) ?> Prenatal Visits • Midwife: <?= e($mom['midwife']) ?>
                                    </p>
                                </div>
                                <div class="text-right">
                                    <p class="text-xs text-gray-500">Last: <?= e($mom['lastVisit']) ?></p>
                                    <p class="text-xs font-bold text-pink-700">Next: <?= e($mom['nextVisit']) ?></p>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Dynamic Handlers for Family Planning, TB-DOTS, Nutrition, Disease Surveillance, Vital Stats, Medicine, Sanitation, Certificates, BHW, DOH Reports, Analytics -->
        <?php elseif (in_array($tab, ['fp', 'tb_dots', 'nutrition', 'disease', 'vital', 'medicine', 'sanitation', 'certificates', 'bhw', 'reports', 'analytics'])): ?>
            <section class="space-y-5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 class="text-xl font-bold text-gray-900"><?= e($tabs[$tab]) ?></h2>
                        <p class="text-sm text-gray-500">Management module for <?= e($tabs[$tab]) ?></p>
                    </div>
                    <a href="<?= e(rhuDashboardUrl($tab, ['action' => 'New Action'])) ?>"
                        class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">+ Add /
                        Create Record</a>
                </div>
                <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-blue-600">12</p>
                        <p class="text-xs font-semibold text-gray-600">Active Records</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-green-600">98%</p>
                        <p class="text-xs font-semibold text-gray-600">Compliance Rate</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-yellow-500">3</p>
                        <p class="text-xs font-semibold text-gray-600">Pending Review</p>
                    </div>
                    <div class="rounded-xl border bg-white p-4 text-center shadow-sm">
                        <p class="text-2xl font-black text-purple-600">100%</p>
                        <p class="text-xs font-semibold text-gray-600">Target Reached</p>
                    </div>
                </div>
                <div class="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <table class="w-full text-sm text-left">
                        <thead class="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th class="p-3">ID</th>
                                <th class="p-3">Program / Record Name</th>
                                <th class="p-3">Category</th>
                                <th class="p-3">Date Updated</th>
                                <th class="p-3">Status</th>
                                <th class="p-3">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            <tr>
                                <td class="p-3 font-mono text-xs text-gray-500">REC-2026-001</td>
                                <td class="p-3 font-semibold">Standard Barangay Registry - <?= e($tabs[$tab]) ?></td>
                                <td class="p-3">General Field</td>
                                <td class="p-3"><?= date('Y-m-d') ?></td>
                                <td class="p-3"><span
                                        class="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">Active</span>
                                </td>
                                <td class="p-3"><a href="<?= e(rhuDashboardUrl($tab, ['action' => 'View Record'])) ?>"
                                        class="text-xs font-semibold text-blue-600 hover:underline">View Details</a></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        <?php endif; ?>

        <!-- MODALS SECTION -->
        <?php if ($action === 'New Consultation'): ?>
            <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <form method="post" class="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
                    <input type="hidden" name="form_action" value="New Consultation"><input type="hidden" name="tab"
                        value="opd">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">New Consultation</h2><a href="?tab=opd"
                            class="text-xl text-gray-400">×</a>
                    </div>
                    <div class="space-y-4 p-5">
                        <div class="grid gap-3 sm:grid-cols-2"><label class="text-sm font-semibold">Patient name<input
                                    required name="patient_name"
                                    class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                    placeholder="Full name"></label><label class="text-sm font-semibold">Barangay<select
                                    required name="barangay"
                                    class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                    <option value="">Select</option>
                                    <option>Halang</option>
                                    <option>Mabini</option>
                                    <option>Poblacion</option>
                                    <option>San Jose</option>
                                </select></label></div><label class="block text-sm font-semibold">Chief complaint<textarea
                                required name="chief_complaint" rows="3"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="Describe the patient's complaint"></textarea></label><label
                            class="block text-sm font-semibold">Disposition<select name="disposition"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option>Completed</option>
                                <option>For follow-up</option>
                                <option>Referred</option>
                            </select></label>
                    </div>
                    <div class="flex gap-3 border-t p-5"><a href="?tab=opd"
                            class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Cancel</a><button
                            class="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white">Save
                            Consultation</button></div>
                </form>
            </div>
        <?php elseif ($action === 'Admit Patient'): ?>
            <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <form method="post" class="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                    <input type="hidden" name="form_action" value="Admit Patient"><input type="hidden" name="tab"
                        value="patients">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">Admit Patient</h2><a href="<?= e(rhuDashboardUrl('patients')) ?>"
                            class="text-xl text-gray-400">×</a>
                    </div>
                    <div class="grid gap-4 p-5 sm:grid-cols-2"><label class="text-sm font-semibold">Name<input required
                                name="patient_name" class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="Full name"></label><label class="text-sm font-semibold">Age<input required
                                name="age" type="number" min="0" max="150"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"></label><label
                            class="text-sm font-semibold">Sex<select required name="sex"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select></label><label class="text-sm font-semibold">Blood Type<select required
                                name="blood_type" class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select></label><label class="text-sm font-semibold">Barangay<select required name="barangay"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>Halang</option>
                                <option>Mabini</option>
                                <option>Poblacion</option>
                                <option>San Jose</option>
                            </select></label><label class="text-sm font-semibold">Admission Date<input required
                                name="admission" type="date" value="<?= e(date('Y-m-d')) ?>"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"></label><label
                            class="sm:col-span-2 text-sm font-semibold">Diagnosis<input required name="diagnosis"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="Admission diagnosis"></label><label
                            class="text-sm font-semibold">PhilHealth<select required name="philhealth"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>Verified</option>
                                <option>Pending</option>
                                <option>Not enrolled</option>
                            </select></label><label class="text-sm font-semibold">Status<select required name="status"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option>Admitted</option>
                                <option>For observation</option>
                                <option>Referred</option>
                            </select></label></div>
                    <div class="flex gap-3 border-t p-5"><a href="<?= e(rhuDashboardUrl('patients')) ?>"
                            class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Cancel</a><button
                            class="flex-1 rounded-lg bg-purple-600 py-2.5 text-sm font-semibold text-white">Admit
                            Patient</button></div>
                </form>
            </div>
        <?php elseif ($action === 'View Patient Record'): ?>
            <?php if ($selectedPatient === null): ?>
                <div class="mx-auto max-w-lg rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">Patient record was not
                    found. <a class="font-semibold underline" href="<?= e(rhuDashboardUrl('patients')) ?>">Return to Patient
                        Records</a></div>
            <?php else: ?>
                <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div class="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
                        <div class="flex items-center justify-between border-b p-5">
                            <h2 class="text-lg font-bold">Patient Record</h2><a href="<?= e(rhuDashboardUrl('patients')) ?>"
                                class="text-xl text-gray-400">×</a>
                        </div>
                        <div class="space-y-3 p-5">
                            <div class="rounded-xl bg-blue-50 p-4">
                                <p class="text-lg font-bold text-blue-950"><?= e($selectedPatient['name']) ?></p>
                                <p class="text-sm text-blue-700">Patient ID: <?= e($selectedPatient['id']) ?> ·
                                    <?= e($selectedPatient['blood_type']) ?></p>
                            </div>
                            <dl class="grid grid-cols-2 gap-3 text-sm">
                                <div>
                                    <dt class="text-gray-500">Age / Sex</dt>
                                    <dd class="font-semibold">
                                        <?= e($selectedPatient['age'] . ' / ' . $selectedPatient['sex']) ?></dd>
                                </div>
                                <div>
                                    <dt class="text-gray-500">Status</dt>
                                    <dd class="font-semibold"><?= e($selectedPatient['status']) ?></dd>
                                </div>
                                <div>
                                    <dt class="text-gray-500">Barangay</dt>
                                    <dd class="font-semibold"><?= e($selectedPatient['barangay']) ?></dd>
                                </div>
                                <div>
                                    <dt class="text-gray-500">Admission</dt>
                                    <dd class="font-semibold"><?= e($selectedPatient['admission']) ?></dd>
                                </div>
                                <div>
                                    <dt class="text-gray-500">Diagnosis</dt>
                                    <dd class="font-semibold"><?= e($selectedPatient['diagnosis']) ?></dd>
                                </div>
                                <div>
                                    <dt class="text-gray-500">PhilHealth</dt>
                                    <dd class="font-semibold"><?= e($selectedPatient['philhealth']) ?></dd>
                                </div>
                            </dl>
                        </div>
                        <div class="flex gap-3 border-t p-5"><a
                                href="<?= e(rhuDashboardUrl('patients', ['action' => 'Create Referral'])) ?>"
                                class="flex-1 rounded-lg bg-purple-600 py-2.5 text-center text-sm font-semibold text-white">Create
                                Referral</a><a href="<?= e(rhuDashboardUrl('patients')) ?>"
                                class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Close</a>
                        </div>
                    </div>
                </div>
            <?php endif; ?>
        <?php elseif ($action === 'Add Donor'): ?>
            <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <form method="post" class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                    <input type="hidden" name="form_action" value="Add Donor">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">Add Donor</h2><a href="<?= e(rhuDashboardUrl('donors')) ?>"
                            class="text-xl text-gray-400">×</a>
                    </div>
                    <div class="grid gap-4 p-5 sm:grid-cols-2"><label class="sm:col-span-2 text-sm font-semibold">Full
                            name<input required name="donor_name"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="Donor’s full name"></label><label class="text-sm font-semibold">Contact
                            number<input required name="contact" type="tel"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="09XXXXXXXXX"></label><label class="text-sm font-semibold">Blood type<select
                                required name="blood_type"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>A+</option>
                                <option>A-</option>
                                <option>B+</option>
                                <option>B-</option>
                                <option>AB+</option>
                                <option>AB-</option>
                                <option>O+</option>
                                <option>O-</option>
                            </select></label><label class="text-sm font-semibold">Barangay<select required name="barangay"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>Halang</option>
                                <option>Mabini</option>
                                <option>Poblacion</option>
                                <option>San Jose</option>
                            </select></label><label class="text-sm font-semibold">Age<input required name="age"
                                type="number" min="17" max="65"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"></label><label
                            class="text-sm font-semibold">Sex<select required name="sex"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option>Male</option>
                                <option>Female</option>
                            </select></label><label class="text-sm font-semibold">Previous donations<input name="donations"
                                type="number" min="0" value="0"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"></label><label
                            class="text-sm font-semibold">Donor cluster<select required name="cluster"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select</option>
                                <option value="reliable">Reliable</option>
                                <option value="moderate">Moderate</option>
                                <option value="new">New</option>
                            </select></label><label class="text-sm font-semibold">Availability<select required
                                name="availability" class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="Available">Available</option>
                                <option value="Unavailable">Unavailable</option>
                            </select></label></div>
                    <div class="flex gap-3 border-t p-5"><a href="<?= e(rhuDashboardUrl('donors')) ?>"
                            class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Cancel</a><button
                            class="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white">Add Donor</button>
                    </div>
                </form>
            </div>
        <?php elseif ($action === 'Add Staff'): ?>
            <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <form method="post" class="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                    <input type="hidden" name="form_action" value="Add Staff">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">Add RHU Staff</h2><a href="<?= e(rhuDashboardUrl('staff')) ?>"
                            class="text-xl text-gray-400">×</a>
                    </div>
                    <div class="grid gap-4 p-5 sm:grid-cols-2"><label class="sm:col-span-2 text-sm font-semibold">Full
                            name<input required name="staff_name"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="e.g. Juan M. Dela Cruz"></label><label
                            class="sm:col-span-2 text-sm font-semibold">Position<select required name="position"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="">Select position</option>
                                <option>Municipal Health Officer</option>
                                <option>Public Health Nurse</option>
                                <option>Midwife</option>
                                <option>Medical Technologist</option>
                                <option>Sanitary Inspector</option>
                                <option>Barangay Health Worker Coordinator</option>
                            </select></label><label class="text-sm font-semibold">Contact number<input required
                                name="contact" type="tel"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="09XXXXXXXXX"></label><label class="text-sm font-semibold">Status<select
                                required name="status"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select></label><label class="sm:col-span-2 text-sm font-semibold">Email address<input required
                                name="email" type="email"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="name@nasugbu.rhu.ph"></label><label
                            class="sm:col-span-2 text-sm font-semibold">Duty schedule<input required name="schedule"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="e.g. Mon–Fri, 8:00 AM–5:00 PM"></label><label
                            class="sm:col-span-2 text-sm font-semibold">PRC License No. <span
                                class="font-normal text-gray-400">(optional)</span><input name="license"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="PRC license number"></label></div>
                    <div class="flex gap-3 border-t p-5"><a href="<?= e(rhuDashboardUrl('staff')) ?>"
                            class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Cancel</a><button
                            class="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white">Add Staff</button>
                    </div>
                </form>
            </div>
        <?php elseif ($tab === 'drives' && $action === 'Schedule Drive'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-md sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="flex items-center gap-2 text-lg font-bold text-gray-900">📅 Schedule Blood Drive</h2><a
                            href="<?= e(rhuDashboardUrl('drives')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="drives"><input type="hidden" name="form_action"
                            value="Schedule Drive">
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Drive Title</label><input
                                type="text" name="title" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                                placeholder="e.g. Barangay X Community Blood Drive" required></div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Barangay</label><select
                                    name="barangay" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                                    required>
                                    <option value="">Select</option>
                                    <?php foreach (['Mabini', 'Halang', 'Poblacion', 'San Jose', 'Natipuan', 'Kaylaway', 'Bilaran', 'Putat', 'Bunducan'] as $b): ?>
                                        <option value="<?= e($b) ?>"><?= e($b) ?></option><?php endforeach; ?>
                                </select></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Target Donors</label><input
                                    type="number" min="10" name="targetDonors" value="20"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Venue</label><input type="text"
                                name="venue" placeholder="Barangay Hall, Chapel, School"
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" required></div>
                        <div class="grid grid-cols-3 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Date</label><input
                                    type="date" name="date"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" required></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Start</label><input
                                    type="time" name="startTime"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">End</label><input type="time"
                                    name="endTime" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Coordinator</label><input
                                type="text" name="coordinator" placeholder="BHW or Staff Coordinator"
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" required></div>
                        <div class="flex gap-3 pt-2"><a href="<?= e(rhuDashboardUrl('drives')) ?>"
                                class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</a><button
                                type="submit"
                                class="flex-1 rounded-lg bg-green-600 py-2.5 text-sm font-semibold text-white hover:bg-green-700">Schedule
                                Drive</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($tab === 'requests' && $action === 'New Request'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-md sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">🩸 New Blood Request</h2><a href="<?= e(rhuDashboardUrl('requests')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="requests"><input type="hidden" name="form_action"
                            value="New Blood Request">
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold">Blood Type</label><select name="blood_type"
                                    required class="w-full rounded-lg border p-2">
                                    <option value="">Select</option>
                                    <?php foreach (['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as $bt): ?>
                                        <option value="<?= e($bt) ?>"><?= e($bt) ?></option><?php endforeach; ?>
                                </select></div>
                            <div><label class="mb-1 block text-sm font-semibold">Quantity</label><input type="number"
                                    name="quantity" min="1" max="10" value="1" class="w-full rounded-lg border p-2"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold">Urgency</label><select name="urgency"
                                class="w-full rounded-lg border p-2">
                                <option>critical</option>
                                <option>urgent</option>
                                <option>moderate</option>
                                <option>scheduled</option>
                            </select></div>
                        <div><label class="mb-1 block text-sm font-semibold">Patient & Clinical Details</label><textarea
                                name="patient_info" rows="3" class="w-full rounded-lg border p-2" required
                                placeholder="Patient Name & Condition"></textarea></div>
                        <div class="flex gap-3 pt-2"><a href="<?= e(rhuDashboardUrl('requests')) ?>"
                                class="flex-1 rounded-lg border py-2.5 text-center">Cancel</a><button type="submit"
                                class="flex-1 rounded-lg bg-red-600 py-2.5 font-semibold text-white hover:bg-red-700">Submit
                                Request</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($tab === 'transfusions' && $action === 'Record Transfusion'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-lg sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="flex items-center gap-2 text-lg font-bold text-gray-900">💉 Record Transfusion</h2><a
                            href="<?= e(rhuDashboardUrl('transfusions')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="transfusions"><input type="hidden" name="form_action"
                            value="Record Transfusion">
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Patient Name</label><input
                                type="text" name="patientName" required placeholder="Enter patient name"
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-red-500 focus:outline-none">
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Blood Type</label><select
                                    name="bloodType" required
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                    <option value="">Select</option>
                                    <?php foreach (['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as $bt): ?>
                                        <option value="<?= e($bt) ?>"><?= e($bt) ?></option><?php endforeach; ?>
                                </select></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Units</label><input
                                    type="number" name="units" min="1" max="10" value="1" required
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Date</label><input type="date"
                                name="date" value="<?= date('Y-m-d') ?>" required
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Ordered By</label><input
                                type="text" name="transfusedBy" placeholder="Doctor's name" required
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Blood Component</label><select
                                name="component" required
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                <option value="">Select Component</option>
                                <option>Whole Blood</option>
                                <option>Packed Red Blood Cells</option>
                                <option>Platelets</option>
                                <option>Fresh Frozen Plasma</option>
                                <option>Cryoprecipitate</option>
                            </select></div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Outcome / Reaction</label><select
                                name="reaction" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                <option>None</option>
                                <option>Mild Fever</option>
                                <option>Allergic Reaction</option>
                                <option>Hemolytic Reaction</option>
                                <option>Other</option>
                            </select></div>
                        <div class="flex gap-3 pt-2"><a href="<?= e(rhuDashboardUrl('transfusions')) ?>"
                                class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</a><button
                                type="submit"
                                class="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Save
                                Record</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($tab === 'referrals' && $action === 'Create Referral'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-md sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="flex items-center gap-2 text-lg font-bold text-gray-900">📤 Create Referral</h2><a
                            href="<?= e(rhuDashboardUrl('referrals')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="referrals"><input type="hidden" name="form_action"
                            value="Create Referral">
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Patient</label><select
                                name="patientId" required
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                <option value="">Select Patient</option><?php foreach ($patients as $patient): ?>
                                    <option value="<?= e($patient['id']) ?>"><?= e($patient['name']) ?>
                                        (<?= e($patient['blood_type']) ?>)</option><?php endforeach; ?>
                            </select></div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Refer To</label><select
                                name="referredTo" required
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                <option value="">Select Facility</option>
                                <option>Nasugbu District Hospital</option>
                                <option>Batangas Provincial Hospital</option>
                                <option>Philippine Red Cross - Batangas</option>
                                <option>San Pablo City General Hospital</option>
                            </select></div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Urgency</label><select
                                    name="urgency" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
                                    <option>critical</option>
                                    <option>urgent</option>
                                    <option>moderate</option>
                                    <option>scheduled</option>
                                </select></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Units Needed</label><input
                                    type="number" name="unitsNeeded" min="1" value="1"
                                    class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Reason for
                                Referral</label><textarea rows="3" name="reason" required
                                placeholder="Clinical reason for referring this patient..."
                                class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"></textarea></div>
                        <div class="flex gap-3 pt-2"><a href="<?= e(rhuDashboardUrl('referrals')) ?>"
                                class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</a><button
                                type="submit"
                                class="flex-1 rounded-lg bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-700">Send
                                Referral</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($tab === 'immunization' && $action === 'Add Child'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="flex items-center gap-2 text-lg font-bold text-gray-900">👶 Add Child Immunization Record
                        </h2><a href="<?= e(rhuDashboardUrl('immunization')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="immunization"><input type="hidden" name="form_action"
                            value="Add Child">
                        <div class="grid gap-3 sm:grid-cols-2">
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Child Name</label><input
                                    type="text" name="childName" required class="w-full rounded-lg border p-2 text-sm">
                            </div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Mother Name</label><input
                                    type="text" name="motherName" required class="w-full rounded-lg border p-2 text-sm">
                            </div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Date of Birth</label><input
                                    type="date" name="dob" required class="w-full rounded-lg border p-2 text-sm"></div>
                            <div><label class="mb-1 block text-sm font-semibold text-gray-700">Barangay</label><input
                                    type="text" name="barangay" required class="w-full rounded-lg border p-2 text-sm"></div>
                        </div>
                        <div><label class="mb-1 block text-sm font-semibold text-gray-700">Vaccine
                                Administered</label><select name="vaccine" class="w-full rounded-lg border p-2 text-sm">
                                <option>BCG</option>
                                <option>Hepatitis B</option>
                                <option>Pentavalent 1</option>
                                <option>Pentavalent 2</option>
                                <option>OPV 1</option>
                                <option>Measles</option>
                            </select></div>
                        <div class="flex gap-3 pt-3"><a href="<?= e(rhuDashboardUrl('immunization')) ?>"
                                class="flex-1 rounded-lg border py-2.5 text-center text-sm font-semibold text-gray-700">Cancel</a><button
                                type="submit"
                                class="flex-1 rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white">Save
                                Record</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($action === 'Register Mother'): ?>
            <div class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4">
                <div
                    class="max-h-[90vh] w-full overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:max-w-xl sm:rounded-2xl">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold">🤰 Register Pregnant Mother</h2><a
                            href="<?= e(rhuDashboardUrl('maternal')) ?>"
                            class="text-xl text-gray-400 hover:text-red-600">✕</a>
                    </div>
                    <form method="POST" class="space-y-4 p-5">
                        <input type="hidden" name="tab" value="maternal"><input type="hidden" name="form_action"
                            value="Register Mother">
                        <div><label class="mb-1 block text-sm font-semibold">Mother's Full Name</label><input type="text"
                                name="name" required class="w-full rounded-lg border p-2 text-sm"></div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold">Age</label><input type="number" name="age"
                                    required class="w-full rounded-lg border p-2 text-sm"></div>
                            <div><label class="mb-1 block text-sm font-semibold">Blood Type</label><select name="bloodType"
                                    class="w-full rounded-lg border p-2 text-sm"><?php foreach (['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as $bt): ?>
                                        <option value="<?= e($bt) ?>"><?= e($bt) ?></option><?php endforeach; ?>
                                </select></div>
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div><label class="mb-1 block text-sm font-semibold">LMP</label><input type="date" name="lmp"
                                    required class="w-full rounded-lg border p-2 text-sm"></div>
                            <div><label class="mb-1 block text-sm font-semibold">Risk Level</label><select name="riskLevel"
                                    class="w-full rounded-lg border p-2 text-sm">
                                    <option value="low">Low Risk</option>
                                    <option value="moderate">Moderate Risk</option>
                                    <option value="high">High Risk</option>
                                </select></div>
                        </div>
                        <div class="flex gap-3 pt-3"><a href="<?= e(rhuDashboardUrl('maternal')) ?>"
                                class="flex-1 rounded-lg border py-2.5 text-center text-sm font-semibold">Cancel</a><button
                                type="submit"
                                class="flex-1 rounded-lg bg-pink-600 py-2.5 text-sm font-semibold text-white">Save
                                Record</button></div>
                    </form>
                </div>
            </div>
        <?php elseif ($action !== ''): ?>
            <!-- Generic Fallback Modal for standard module actions across remaining tabs -->
            <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <form method="post" class="w-full max-w-md rounded-2xl bg-white shadow-2xl">
                    <input type="hidden" name="form_action" value="Generic Form">
                    <input type="hidden" name="tab" value="<?= e($tab) ?>">
                    <div class="flex items-center justify-between border-b p-5">
                        <h2 class="text-lg font-bold"><?= e($action) ?></h2><a href="<?= e(rhuDashboardUrl($tab)) ?>"
                            class="text-xl text-gray-400">×</a>
                    </div>
                    <div class="space-y-4 p-5">
                        <p class="text-sm text-gray-600">Performing standard action for
                            <strong><?= e($tabs[$tab]) ?></strong>.</p>
                        <label class="block text-sm font-semibold">Notes / Reference Details<textarea name="notes" rows="3"
                                class="mt-1 w-full rounded-lg border border-gray-300 p-2 font-normal"
                                placeholder="Enter optional notes"></textarea></label>
                    </div>
                    <div class="flex gap-3 border-t p-5"><a href="<?= e(rhuDashboardUrl($tab)) ?>"
                            class="flex-1 rounded-lg border border-gray-300 py-2.5 text-center text-sm font-semibold">Cancel</a><button
                            class="flex-1 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white">Submit
                            Action</button></div>
                </form>
            </div>
        <?php endif; ?>

    </main>
</body>
</html>
