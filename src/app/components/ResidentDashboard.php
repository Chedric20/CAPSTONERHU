<?php
if (session_status() === PHP_SESSION_NONE) session_start();

// Base path for redirects (fallback to project subfolder)
$base = $base ?? '/CAPSTONERHU';

// Load DB connection (sets $pdo or null)
require_once __DIR__ . '/db.php';

// Require authenticated user
if (empty($_SESSION['user'])) {
    header('Location: ' . $base . '/resident/login');
    exit;
}

$user = $_SESSION['user'];
$resident = null;
$consultations = [];
$vaccinationRecords = [];

if (!empty($pdo)) {
    try {
        if (!empty($user['resident_id'])) {
            $rstmt = $pdo->prepare('SELECT * FROM residents WHERE id = :id LIMIT 1');
            $rstmt->execute(['id' => $user['resident_id']]);
            $resident = $rstmt->fetch();
        }

        // Fallback: lookup by email if resident_id not present
        if (!$resident && !empty($user['email'])) {
            $rstmt = $pdo->prepare('SELECT * FROM residents WHERE email = :email LIMIT 1');
            $rstmt->execute(['email' => $user['email']]);
            $resident = $rstmt->fetch();
        }
    } catch (Exception $e) {
        error_log('ResidentDashboard: DB error: ' . $e->getMessage());
        $resident = null;
    }
}

// If still no resident, try session-stored registration (dev fallback)
if (!$resident && !empty($_SESSION['resident_registration'])) {
    $resident = $_SESSION['resident_registration'];
}

// Minimal escape helper
function esc($s) { return htmlspecialchars((string)$s, ENT_QUOTES|ENT_SUBSTITUTE, 'UTF-8'); }
?>
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Resident Dashboard - RedPulse RHU</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>/* tiny helper */ .hidden-tab{display:none}</style>
</head>
<body class="min-h-screen bg-gray-50">
    <header class="bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-xl sticky top-0 z-40">
        <div class="px-4 sm:px-6 py-3">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">❤</div>
                    <div>
                        <h1 class="text-base font-bold">RedPulse RHU</h1>
                        <p class="text-xs text-emerald-200">Resident Health Portal</p>
                    </div>
                </div>
                <div class="flex items-center gap-3">
                    <div class="bg-white/10 rounded-lg px-3 py-1.5 flex items-center gap-2">
                        <div class="w-7 h-7 bg-emerald-300 rounded-full flex items-center justify-center"><span class="text-emerald-900 font-bold text-xs"><?php echo esc(($resident['first_name'] ?? '') ? strtoupper(substr($resident['first_name'],0,1) . ($resident['last_name'] ? substr($resident['last_name'],0,1) : '')) : 'RS'); ?></span></div>
                        <span class="text-sm font-semibold hidden sm:block"><?php echo esc($resident['first_name'] ?? 'Resident'); ?></span>
                    </div>
                    <a href="<?php echo $base ?>/resident/logout" class="p-2 rounded-lg hover:bg-white/10">Sign out</a>
                </div>
            </div>
        </div>

        <div class="hidden sm:flex px-4 gap-1 overflow-x-auto pb-0.5">
            <?php $tabs = ['home'=>'Home','records'=>'My Records','immunization'=>'Immunization','certificates'=>'Certificates','events'=>'Events & Programs','contact'=>'Contact RHU']; foreach($tabs as $id=>$label): ?>
                <button data-tab="<?php echo $id ?>" class="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-t-lg text-emerald-100 hover:bg-white/10"><?php echo $label ?></button>
            <?php endforeach; ?>
        </div>
    </header>

    <main class="max-w-4xl mx-auto w-full px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-5 pb-28 sm:pb-6">
        <?php
        // Load consultations and vaccination records from DB if available
        $lastConsultation = null;
        $totalVisits = 0;
        $visitsThisYear = 0;
        $totalPrescriptions = 0;
        if (!empty($pdo) && !empty($resident['id'])) {
                try {
                        $rid = (int)$resident['id'];
                        $cstmt = $pdo->prepare('SELECT * FROM consultations WHERE resident_id = :rid ORDER BY consultation_date DESC, id DESC');
                        $cstmt->execute(['rid' => $rid]);
                        $consultations = $cstmt->fetchAll();

                        $vstmt = $pdo->prepare('SELECT * FROM vaccination_records WHERE resident_id = :rid ORDER BY vaccination_date DESC');
                        $vstmt->execute(['rid' => $rid]);
                        $vaccinationRecords = $vstmt->fetchAll();

                        $totalVisits = count($consultations);
                        $currentYear = (int)date('Y');
                        foreach ($consultations as $c) {
                                if (!empty($c['consultation_date']) && (int)date('Y', strtotime($c['consultation_date'])) === $currentYear) $visitsThisYear++;
                                if (!empty($c['medications_prescribed'])) {
                                        $meds = preg_split('/,\s*/', $c['medications_prescribed']);
                                        $totalPrescriptions += count($meds);
                                }
                        }
                        $lastConsultation = $consultations[0] ?? null;
                } catch (Exception $e) {
                        error_log('ResidentDashboard: fetch error ' . $e->getMessage());
                }
        }
        ?>

        <!-- Loading / error not implemented here; render Home by default -->
        <section id="tab-home">
            <div class="space-y-4 sm:space-y-5">
                <div class="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-5 text-white">
                    <div class="flex items-start justify-between">
                        <div>
                            <p class="text-emerald-200 text-sm">Good day,</p>
                            <h2 class="text-2xl font-black mt-0.5"><?php echo esc(($resident['first_name'] ?? '') ? ($resident['first_name'] . ' ' . ($resident['last_name'] ?? '')) : 'Resident'); ?></h2>
                            <div class="flex flex-wrap gap-3 mt-3 text-sm">
                                <span class="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1"><?php echo esc($resident['barangay'] ?? 'Unknown'); ?></span>
                                <span class="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1"><?php echo esc($resident['blood_type'] ?? 'Unknown'); ?></span>
                                <span class="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1"><?php if (!empty($resident['dob'])) { $age = max(0, (int)date('Y') - (int)date('Y', strtotime($resident['dob']))); echo esc($age) . ' y/o'; } else { echo '—'; } ?></span>
                            </div>
                        </div>
                        <div class="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">👤</div>
                    </div>
                    <div class="mt-4 pt-4 border-t border-white/20 grid grid-cols-2 gap-3 text-xs">
                        <div><p class="text-emerald-200">PhilHealth No.</p><p class="font-semibold"><?php echo esc($resident['philhealth_no'] ?? 'Not available'); ?></p></div>
                        <div><p class="text-emerald-200">Patient ID</p><p class="font-semibold"><?php echo esc($resident['id'] ?? '—'); ?></p></div>
                    </div>
                </div>

                <div class="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div class="flex items-start gap-3">
                        <div class="w-5 h-5 text-amber-600 mt-0.5">⚠</div>
                        <div>
                            <p class="font-bold text-amber-800 text-sm">Health Reminders</p>
                            <ul class="mt-1 space-y-1 text-sm text-amber-700">
                                <li>• Hypertension follow-up due: <strong>July 10, 2026</strong></li>
                                <li>• Annual influenza vaccine due: <strong>October 2026</strong></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 class="font-bold text-gray-900 mb-3">Quick Access</h3>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <?php $quick = [ ['My Consultations','/resident/consultations'], ['Immunization Card','/resident/vaccination'], ['My Certificates','/resident/certificates'], ['Health Events','/events'], ['Contact RHU','/contact'], ['Health Tips','/'] ]; foreach($quick as $q): ?>
                            <a href="<?php echo $base . $q[1]; ?>" class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all text-left flex items-center gap-3">
                                <div class="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 text-white">•</div>
                                <span class="text-sm font-semibold text-gray-700"><?php echo esc($q[0]); ?></span>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>

                <div class="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-gray-100">
                    <div class="flex items-center justify-between mb-3">
                        <h3 class="font-bold text-gray-900">Last Visit</h3>
                        <a href="<?php echo $base ?>/resident/consultations" class="text-xs text-emerald-600 hover:underline">View all →</a>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-4">
                        <div class="flex items-start justify-between">
                            <div>
                                <p class="font-bold text-gray-900"><?php echo esc($lastConsultation['diagnosis'] ?? 'No consultations yet'); ?></p>
                                <p class="text-sm text-gray-500 mt-1"><?php echo esc($lastConsultation['physician_id'] ?? 'No physician assigned'); ?></p>
                                <div class="flex flex-wrap gap-1 mt-2">
                                    <?php if (!empty($lastConsultation['medications_prescribed'])) {
                                            $meds = preg_split('/,\s*/', $lastConsultation['medications_prescribed']);
                                            foreach($meds as $m) echo '<span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">' . esc($m) . '</span>';
                                    } ?>
                                </div>
                            </div>
                            <span class="text-xs text-gray-400 font-mono whitespace-nowrap ml-3"><?php echo esc($lastConsultation['consultation_date'] ?? '—'); ?></span>
                        </div>
                    </div>
                </div>

                <div>
                    <h3 class="font-bold text-gray-900 mb-3">Health Tips</h3>
                    <div class="space-y-3">
                        <div class="rounded-xl p-4 flex items-start gap-3 text-red-700 bg-red-50">❤ <p class="text-sm">Monitor your blood pressure regularly. Hypertension has no symptoms but can lead to stroke.</p></div>
                        <div class="rounded-xl p-4 flex items-start gap-3 text-blue-700 bg-blue-50">⚕ <p class="text-sm">At least 150 minutes of moderate physical activity per week reduces chronic disease risk by 30%.</p></div>
                        <div class="rounded-xl p-4 flex items-start gap-3 text-indigo-700 bg-indigo-50">🛡 <p class="text-sm">Stay up-to-date with your vaccinations. Annual flu vaccine is recommended for adults 18+.</p></div>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <script>
        // Simple tab switching (desktop buttons)
        document.querySelectorAll('[data-tab]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-tab');
                document.querySelectorAll('[id^="tab-"]') .forEach(s => s.style.display = 'none');
                const el = document.getElementById('tab-' + id);
                if (el) el.style.display = '';
            });
        });
    </script>
</body>
</html>
