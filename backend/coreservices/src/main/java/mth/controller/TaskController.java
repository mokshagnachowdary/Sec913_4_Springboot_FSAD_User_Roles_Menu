package mth.controller;

import mth.models.Task;
import mth.services.TaskServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/taskservice")
public class TaskController {

    @Autowired
    TaskServices TS;

    // GET /taskservice/tasks
    @GetMapping("/tasks")
    public Object getAllTasks(@RequestHeader("Token") String token) {
        return TS.getAllTasks();
    }

    // POST /taskservice/addtask
    @PostMapping("/addtask")
    public Object addTask(@RequestHeader("Token") String token, @RequestBody Task t) {
        return TS.addTask(t);
    }

    // PUT /taskservice/update/{id}
    @PutMapping("/update/{id}")
    public Object updateTask(@RequestHeader("Token") String token,
                             @PathVariable Long id,
                             @RequestBody Task t) {
        return TS.updateTask(id, t);
    }

    // DELETE /taskservice/delete/{id}
    @DeleteMapping("/delete/{id}")
    public Object deleteTask(@RequestHeader("Token") String token, @PathVariable Long id) {
        return TS.deleteTask(id);
    }
}