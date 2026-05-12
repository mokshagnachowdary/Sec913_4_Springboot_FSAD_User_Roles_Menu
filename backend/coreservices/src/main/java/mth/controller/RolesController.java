package mth.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import mth.models.Menus;
import mth.models.Roles;
import mth.services.RolesService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/roleservice")
public class RolesController {

    @Autowired
    RolesService RS;

    // POST /roleservice/addrole
    // body: { "role": 4, "rolename": "Tester" }
    @PostMapping("/addrole")
    public Object addRole(@RequestBody Roles r) {
        return RS.addRole(r);
    }

    // POST /roleservice/addmenu
    // body: { "mid": 6, "icon": "icon.png", "menu": "Reports" }
    @PostMapping("/addmenu")
    public Object addMenu(@RequestBody Menus m) {
        return RS.addMenu(m);
    }

    // GET /roleservice/roles
    @GetMapping("/roles")
    public Object getAllRoles() {
        return RS.getAllRoles();
    }

    // GET /roleservice/menus
    @GetMapping("/menus")
    public Object getAllMenus() {
        return RS.getAllMenus();
    }

    // GET /roleservice/mapping?role=3
    @GetMapping("/mapping")
    public Object getMappedMenus(@RequestParam Long role) {
        return RS.getMappedMenus(role);
    }

    // POST /roleservice/savemapping
    // body: { "role": 3, "mids": [1, 2, 3] }
    @PostMapping("/savemapping")
    public Object saveMapping(@RequestBody Map<String, Object> body) {
        Long role = Long.valueOf(body.get("role").toString());
        @SuppressWarnings("unchecked")
        List<Long> mids = ((List<Object>) body.get("mids"))
                .stream()
                .map(m -> Long.valueOf(m.toString()))
                .collect(Collectors.toList());
        return RS.saveMapping(role, mids);
    }
}