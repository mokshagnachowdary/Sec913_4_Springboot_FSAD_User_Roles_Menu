import { useEffect, useState } from 'react';
import { apibaseurl, callApi } from '../lib';
import './Roles.css';

const Roles = ({ token }) => {

    const [roles, setRoles] = useState([]);
    const [menus, setMenus] = useState([]);
    const [mappedMids, setMappedMids] = useState([]);
    const [selectedRole, setSelectedRole] = useState('');

    const [newRole, setNewRole] = useState({ role: '', rolename: '' });
    const [newMenu, setNewMenu] = useState({ mid: '', icon: '', menu: '' });

    const [roleMsg, setRoleMsg] = useState('');
    const [menuMsg, setMenuMsg] = useState('');
    const [mapMsg, setMapMsg] = useState('');

    useEffect(() => {
        loadRoles();
        loadMenus();
    }, []);

    function loadRoles() {
        callApi('GET', apibaseurl + '/roleservice/roles', null, null, (res) => {
            if (res.code === 200) setRoles(res.roles);
        }, token);
    }

    function loadMenus() {
        callApi('GET', apibaseurl + '/roleservice/menus', null, null, (res) => {
            if (res.code === 200) setMenus(res.menus);
        }, token);
    }

    function loadMapping(role) {
        callApi('GET', apibaseurl + '/roleservice/mapping?role=' + role, null, null, (res) => {
            if (res.code === 200) setMappedMids(res.mids);
        }, token);
    }

    function handleRoleSelect(e) {
        const r = e.target.value;
        setSelectedRole(r);
        setMapMsg('');
        if (r) loadMapping(r);
        else setMappedMids([]);
    }

    function toggleMenu(mid) {
        setMappedMids(prev =>
            prev.includes(mid) ? prev.filter(m => m !== mid) : [...prev, mid]
        );
    }

    function addRole() {
        if (!newRole.role || !newRole.rolename) return;
        callApi('POST', apibaseurl + '/roleservice/addrole', newRole, null, (res) => {
            setRoleMsg(res.message);
            if (res.code === 200) {
                setNewRole({ role: '', rolename: '' });
                loadRoles();
                setTimeout(() => setRoleMsg(''), 3000);
            }
        }, token);
    }

    function addMenu() {
        if (!newMenu.mid || !newMenu.menu) return;
        if (!newMenu.icon) newMenu.icon = 'default.png';
        callApi('POST', apibaseurl + '/roleservice/addmenu', newMenu, null, (res) => {
            setMenuMsg(res.message);
            if (res.code === 200) {
                setNewMenu({ mid: '', icon: '', menu: '' });
                loadMenus();
                setTimeout(() => setMenuMsg(''), 3000);
            }
        }, token);
    }

    function saveMapping() {
        if (!selectedRole) return;
        callApi('POST', apibaseurl + '/roleservice/savemapping',
            { role: parseInt(selectedRole), mids: mappedMids },
            null,
            (res) => {
                setMapMsg(res.message);
                setTimeout(() => setMapMsg(''), 3000);
            }, token);
    }

    // helper: get menu name by mid
    function getMenuName(mid) {
        const m = menus.find(m => m.mid === mid || m.mid === Number(mid));
        return m ? m.menu : mid;
    }

    return (
        <div className='roles-page'>

            {/* ── Add Role ── */}
            <div className='rm-section'>
                <div className='rm-section-label'>Add Role</div>
                <div className='rm-row'>
                    <input
                        type='number'
                        placeholder='Role ID'
                        className='rm-input rm-input-sm'
                        value={newRole.role}
                        onChange={e => setNewRole({ ...newRole, role: e.target.value })}
                    />
                    <input
                        type='text'
                        placeholder='Role Name'
                        className='rm-input'
                        value={newRole.rolename}
                        onChange={e => setNewRole({ ...newRole, rolename: e.target.value })}
                    />
                    <button className='rm-btn' onClick={addRole}>Add Role</button>
                </div>
                {roleMsg && <p className='rm-msg'>{roleMsg}</p>}

                {/* Roles Table */}
                {roles.length > 0 && (
                    <table className='rm-table'>
                        <thead>
                            <tr>
                                <th>Role ID</th>
                                <th>Role Name</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.map(r => (
                                <tr key={r.role}>
                                    <td>{r.role}</td>
                                    <td>{r.rolename}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ── Add Menu ── */}
            <div className='rm-section'>
                <div className='rm-section-label'>Add Menu</div>
                <div className='rm-row'>
                    <input
                        type='number'
                        placeholder='Menu ID'
                        className='rm-input rm-input-sm'
                        value={newMenu.mid}
                        onChange={e => setNewMenu({ ...newMenu, mid: e.target.value })}
                    />
                    <input
                        type='text'
                        placeholder='Menu Name'
                        className='rm-input'
                        value={newMenu.menu}
                        onChange={e => setNewMenu({ ...newMenu, menu: e.target.value })}
                    />
                    <input
                        type='text'
                        placeholder='Icon filename (e.g. task.png)'
                        className='rm-input'
                        value={newMenu.icon}
                        onChange={e => setNewMenu({ ...newMenu, icon: e.target.value })}
                    />
                    <button className='rm-btn' onClick={addMenu}>Add Menu</button>
                </div>
                {menuMsg && <p className='rm-msg'>{menuMsg}</p>}

                {/* Menus Table */}
                {menus.length > 0 && (
                    <table className='rm-table'>
                        <thead>
                            <tr>
                                <th>Menu ID</th>
                                <th>Menu Name</th>
                                <th>Icon</th>
                            </tr>
                        </thead>
                        <tbody>
                            {menus.map(m => (
                                <tr key={m.mid}>
                                    <td>{m.mid}</td>
                                    <td>{m.menu}</td>
                                    <td>{m.icon}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ── Map Menu to Role ── */}
            <div className='rm-section'>
                <div className='rm-section-label'>Map Menu to Role</div>
                <div className='rm-row'>
                    <select className='rm-select' value={selectedRole} onChange={handleRoleSelect}>
                        <option value=''>— Select Role —</option>
                        {roles.map(r => (
                            <option key={r.role} value={r.role}>{r.rolename}</option>
                        ))}
                    </select>
                </div>

                {selectedRole && (
                    <>
                        <div className='rm-checklist'>
                            {menus.map(m => (
                                <label key={m.mid} className='rm-check-item'>
                                    <input
                                        type='checkbox'
                                        checked={mappedMids.includes(m.mid)}
                                        onChange={() => toggleMenu(m.mid)}
                                    />
                                    <span>{m.menu}</span>
                                </label>
                            ))}
                        </div>
                        <button className='rm-btn rm-btn-save' onClick={saveMapping}>Save Mapping</button>
                        {mapMsg && <p className='rm-msg'>{mapMsg}</p>}

                        {/* Mapping Table */}
                        {mappedMids.length > 0 && (
                            <table className='rm-table'>
                                <thead>
                                    <tr>
                                        <th>Role</th>
                                        <th>Menu ID</th>
                                        <th>Menu Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {mappedMids.map(mid => (
                                        <tr key={mid}>
                                            <td>{roles.find(r => r.role == selectedRole)?.rolename}</td>
                                            <td>{mid}</td>
                                            <td>{getMenuName(mid)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Roles;
