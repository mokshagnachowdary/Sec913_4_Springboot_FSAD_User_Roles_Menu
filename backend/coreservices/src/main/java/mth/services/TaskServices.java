package mth.services;

import mth.models.Task;
import mth.repository.TaskRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class TaskServices {

    @Autowired
    TaskRepository TR;

    public Object addTask(Task t) {
        Map<String, Object> res = new HashMap<>();
        try {
            TR.save(t);
            res.put("code", 200);
            res.put("message", "Task added successfully.");
        } catch (Exception e) {
            res.put("code", 500);
            res.put("message", "Failed to add task: " + e.getMessage());
        }
        return res;
    }

    public Object getAllTasks() {
        Map<String, Object> res = new HashMap<>();
        try {
            List<Task> tasks = TR.findAll();
            res.put("code", 200);
            res.put("tasks", tasks);
        } catch (Exception e) {
            res.put("code", 500);
            res.put("message", e.getMessage());
        }
        return res;
    }

    public Object updateTask(Long id, Task updated) {
        Map<String, Object> res = new HashMap<>();
        Optional<Task> existing = TR.findById(id);
        if (existing.isEmpty()) {
            res.put("code", 404);
            res.put("message", "Task not found.");
            return res;
        }
        Task t = existing.get();
        t.setTitle(updated.getTitle());
        t.setDescription(updated.getDescription());
        t.setDueDate(updated.getDueDate());
        t.setStatus(updated.getStatus());
        t.setAssignedTo(updated.getAssignedTo());
        TR.save(t);
        res.put("code", 200);
        res.put("message", "Task updated successfully.");
        return res;
    }

    public Object deleteTask(Long id) {
        Map<String, Object> res = new HashMap<>();
        if (!TR.existsById(id)) {
            res.put("code", 404);
            res.put("message", "Task not found.");
            return res;
        }
        TR.deleteById(id);
        res.put("code", 200);
        res.put("message", "Task deleted successfully.");
        return res;
    }
}