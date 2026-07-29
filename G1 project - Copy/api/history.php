<?php
// G1 INTERNS WORKFORCE MANAGEMENT - SYSTEM AUDIT LOGS API ENDPOINT
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? null);

try {
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM system_logs ORDER BY timestamp DESC LIMIT 200");
        $logs = $stmt->fetchAll();

        foreach ($logs as &$log) {
            $log['id'] = $log['log_id'];
            $log['user'] = $log['user_name'] ?? 'Pradip Wavre';
            $log['date'] = date('Y-m-d', strtotime($log['timestamp']));
            $log['time'] = date('H:i:s', strtotime($log['timestamp']));
        }

        echo json_encode(['success' => true, 'systemLogs' => $logs]);
        exit();
    }

    if ($method === 'POST') {
        if ($action === 'clear') {
            $pdo->exec("TRUNCATE TABLE system_logs");
            echo json_encode(['success' => true, 'message' => 'System audit logs cleared successfully.']);
            exit();
        }

        // Add log
        $logId = $input['id'] ?? ('LOG-' . time());
        $category = $input['category'] ?? 'System';
        $logAction = $input['action_name'] ?? $input['actionName'] ?? $input['action'] ?? 'Operation';
        $description = $input['description'] ?? 'System audit action recorded.';
        $userName = $input['user'] ?? $input['user_name'] ?? 'Pradip Wavre';

        $stmt = $pdo->prepare("INSERT INTO system_logs (log_id, category, action, description, user_name) VALUES (:log_id, :category, :action, :description, :user_name)");
        $stmt->execute([
            ':log_id' => $logId,
            ':category' => $category,
            ':action' => $logAction,
            ':description' => $description,
            ':user_name' => $userName
        ]);

        echo json_encode(['success' => true, 'message' => 'Audit log recorded successfully.']);
        exit();
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'History API error: ' . $e->getMessage()]);
}
