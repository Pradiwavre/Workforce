<?php
// G1 INTERNS WORKFORCE MANAGEMENT - PROJECTS CRUD API ENDPOINT
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$input = getJsonInput();
$action = $input['action'] ?? ($_GET['action'] ?? null);

try {
    if ($method === 'GET') {
        $stmt = $pdo->query("SELECT * FROM projects ORDER BY created_at DESC");
        $projects = $stmt->fetchAll();

        foreach ($projects as &$prj) {
            $prj['siteLocation'] = $prj['site_location'] ?? '';
            $prj['budget'] = (float)($prj['total_budget'] ?? 0);
            $prj['spent'] = (float)($prj['budget_spent'] ?? 0);
            $prj['leadEngineer'] = $prj['lead_engineer'] ?? 'Site Supervisor';
        }

        echo json_encode(['success' => true, 'projects' => $projects]);
        exit();
    }

    if ($method === 'POST') {
        if ($action === 'delete' || isset($input['delete_id'])) {
            $id = $input['id'] ?? $input['delete_id'] ?? null;
            if (!$id) {
                echo json_encode(['success' => false, 'message' => 'Project ID is required for deletion.']);
                exit();
            }

            $stmt = $pdo->prepare("DELETE FROM projects WHERE id = :id");
            $stmt->execute([':id' => $id]);

            echo json_encode(['success' => true, 'message' => 'Project deleted successfully.']);
            exit();
        }

        if ($action === 'update' || (isset($input['id']) && !empty($input['is_update']))) {
            $id = $input['id'];
            $name = $input['name'] ?? '';
            $siteLocation = $input['siteLocation'] ?? $input['site_location'] ?? '';
            $category = $input['category'] ?? 'Infrastructure';
            $status = $input['status'] ?? 'In Progress';
            $progress = (int)($input['progress'] ?? 0);
            $budget = (float)($input['budget'] ?? $input['total_budget'] ?? 50000000);
            $spent = (float)($input['spent'] ?? $input['budget_spent'] ?? 0);
            $leadEngineer = $input['leadEngineer'] ?? $input['lead_engineer'] ?? 'Site Supervisor';
            $department = $input['department'] ?? 'Engineering';

            $stmt = $pdo->prepare("UPDATE projects SET 
                name = :name, site_location = :site_location, category = :category, 
                status = :status, progress = :progress, total_budget = :total_budget, 
                budget_spent = :budget_spent, lead_engineer = :lead_engineer, department = :department 
                WHERE id = :id");

            $stmt->execute([
                ':name' => $name,
                ':site_location' => $siteLocation,
                ':category' => $category,
                ':status' => $status,
                ':progress' => $progress,
                ':total_budget' => $budget,
                ':budget_spent' => $spent,
                ':lead_engineer' => $leadEngineer,
                ':department' => $department,
                ':id' => $id
            ]);

            echo json_encode(['success' => true, 'message' => 'Project updated successfully.']);
            exit();
        }

        // Add new project
        $id = $input['id'] ?? null;
        if (empty($id)) {
            $countStmt = $pdo->query("SELECT COUNT(*) FROM projects");
            $nextNum = $countStmt->fetchColumn() + 101;
            $id = 'PRJ-' . $nextNum;
        }

        $name = $input['name'] ?? '';
        $siteLocation = $input['siteLocation'] ?? $input['site_location'] ?? 'Site Operational Base';
        $category = $input['category'] ?? 'Infrastructure';
        $status = $input['status'] ?? 'In Progress';
        $progress = (int)($input['progress'] ?? 0);
        $budget = (float)($input['budget'] ?? $input['total_budget'] ?? 50000000);
        $spent = (float)($input['spent'] ?? $input['budget_spent'] ?? 0);
        $leadEngineer = $input['leadEngineer'] ?? $input['lead_engineer'] ?? 'Site Supervisor';
        $department = $input['department'] ?? 'Engineering';

        $stmt = $pdo->prepare("INSERT INTO projects 
            (id, name, site_location, category, status, progress, total_budget, budget_spent, lead_engineer, department) 
            VALUES (:id, :name, :site_location, :category, :status, :progress, :total_budget, :budget_spent, :lead_engineer, :department)
            ON DUPLICATE KEY UPDATE 
            name = VALUES(name), site_location = VALUES(site_location), category = VALUES(category), 
            status = VALUES(status), progress = VALUES(progress), total_budget = VALUES(total_budget)");

        $stmt->execute([
            ':id' => $id,
            ':name' => $name,
            ':site_location' => $siteLocation,
            ':category' => $category,
            ':status' => $status,
            ':progress' => $progress,
            ':total_budget' => $budget,
            ':budget_spent' => $spent,
            ':lead_engineer' => $leadEngineer,
            ':department' => $department
        ]);

        echo json_encode([
            'success' => true,
            'message' => 'Project saved successfully.',
            'id' => $id,
            'project' => [
                'id' => $id,
                'name' => $name,
                'siteLocation' => $siteLocation,
                'category' => $category,
                'status' => $status,
                'progress' => $progress,
                'budget' => $budget,
                'spent' => $spent,
                'leadEngineer' => $leadEngineer,
                'department' => $department
            ]
        ]);
        exit();
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Projects API error: ' . $e->getMessage()]);
}
