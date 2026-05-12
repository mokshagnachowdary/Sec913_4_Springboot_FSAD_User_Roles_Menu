import { useEffect, useState } from 'react';
import { apibaseurl, callApi } from '../lib';
import './Tasks.css';

const STATUSES = ['pending', 'in-progress', 'done'];

const emptyTask = {
    title: '',
    description: '',
    dueDate: '',
    status: 'pending',
    assignedTo: ''
};

const Tasks = ({ token }) => {
    const [tasks, setTasks] = useState([]);
    const [form, setForm] = useState(emptyTask);
    const [editId, setEditId] = useState(null);
    const [msg, setMsg] = useState('');
    const [isProgress, setIsProgress] = useState(false);

    useEffect(() => {
        loadTasks();
    }, []);

    function loadTasks() {
        setIsProgress(true);
        callApi('GET', apibaseurl + '/taskservice/tasks', null, null, (res) => {
            setIsProgress(false);
            if (res.code === 200) setTasks(res.tasks);
        }, token);
    }

    function handleInput(e) {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    function saveTask() {
        if (!form.title || !form.assignedTo || !form.dueDate) {
            setMsg('Please fill in Title, Assigned To, and Due Date.');
            return;
        }

        setIsProgress(true);
        if (editId) {
            callApi('PUT', apibaseurl + '/taskservice/update/' + editId, form, null, (res) => {
                setIsProgress(false);
                setMsg(res.message);
                if (res.code === 200) {
                    setForm(emptyTask);
                    setEditId(null);
                    loadTasks();
                }
                setTimeout(() => setMsg(''), 3000);
            }, token);
        } else {
            callApi('POST', apibaseurl + '/taskservice/addtask', form, null, (res) => {
                setIsProgress(false);
                setMsg(res.message);
                if (res.code === 200) {
                    setForm(emptyTask);
                    loadTasks();
                }
                setTimeout(() => setMsg(''), 3000);
            }, token);
        }
    }

    function startEdit(task) {
        setEditId(task.id);
        setForm({
            title: task.title,
            description: task.description,
            dueDate: task.dueDate,
            status: task.status,
            assignedTo: task.assignedTo
        });
        setMsg('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function cancelEdit() {
        setEditId(null);
        setForm(emptyTask);
        setMsg('');
    }

    function deleteTask(id) {
        if (!window.confirm('Delete this task?')) return;
        setIsProgress(true);
        callApi('DELETE', apibaseurl + '/taskservice/delete/' + id, null, null, (res) => {
            setIsProgress(false);
            setMsg(res.message);
            if (res.code === 200) loadTasks();
            setTimeout(() => setMsg(''), 3000);
        }, token);
    }

    function statusBadgeClass(status) {
        if (status === 'done') return 'tm-badge tm-badge-done';
        if (status === 'in-progress') return 'tm-badge tm-badge-progress';
        return 'tm-badge tm-badge-pending';
    }

    return (
        <div className='tasks-page'>
            {isProgress && <div className='progress'></div>}

            {/* ── Add / Edit Task ── */}
            <div className='tm-section'>
                <div className='tm-section-label'>{editId ? 'Edit Task' : 'Add Task'}</div>

                <div className='tm-grid'>
                    <div className='tm-field'>
                        <label className='tm-label'>Title *</label>
                        <input
                            type='text'
                            name='title'
                            className='tm-input'
                            placeholder='Task title'
                            value={form.title}
                            onChange={handleInput}
                        />
                    </div>

                    <div className='tm-field'>
                        <label className='tm-label'>Assigned To *</label>
                        <input
                            type='text'
                            name='assignedTo'
                            className='tm-input'
                            placeholder='Username or email'
                            value={form.assignedTo}
                            onChange={handleInput}
                        />
                    </div>

                    <div className='tm-field'>
                        <label className='tm-label'>Due Date *</label>
                        <input
                            type='date'
                            name='dueDate'
                            className='tm-input'
                            value={form.dueDate}
                            onChange={handleInput}
                        />
                    </div>

                    <div className='tm-field'>
                        <label className='tm-label'>Status</label>
                        <select name='status' className='tm-input tm-select' value={form.status} onChange={handleInput}>
                            {STATUSES.map(s => (
                                <option key={s} value={s}>{s}</option>
                            ))}
                        </select>
                    </div>

                    <div className='tm-field tm-field-full'>
                        <label className='tm-label'>Description</label>
                        <textarea
                            name='description'
                            className='tm-input tm-textarea'
                            placeholder='Task description...'
                            value={form.description}
                            onChange={handleInput}
                        />
                    </div>
                </div>

                <div className='tm-actions'>
                    <button className='tm-btn' onClick={saveTask}>
                        {editId ? 'Update Task' : 'Add Task'}
                    </button>
                    {editId && (
                        <button className='tm-btn tm-btn-cancel' onClick={cancelEdit}>
                            Cancel
                        </button>
                    )}
                </div>

                {msg && <p className='tm-msg'>{msg}</p>}
            </div>

            {/* ── Tasks Table ── */}
            <div className='tm-section'>
                <div className='tm-section-label'>All Tasks ({tasks.length})</div>

                {tasks.length === 0 ? (
                    <p className='tm-empty'>No tasks yet. Add one above.</p>
                ) : (
                    <table className='tm-table'>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Assigned To</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map(t => (
                                <tr key={t.id} className={editId === t.id ? 'tm-row-editing' : ''}>
                                    <td>{t.id}</td>
                                    <td>
                                        <div className='tm-title'>{t.title}</div>
                                        {t.description && <div className='tm-desc'>{t.description}</div>}
                                    </td>
                                    <td>{t.assignedTo}</td>
                                    <td>{t.dueDate}</td>
                                    <td><span className={statusBadgeClass(t.status)}>{t.status}</span></td>
                                    <td>
                                        <div className='tm-row-actions'>
                                            <button className='tm-btn tm-btn-sm' onClick={() => startEdit(t)}>Edit</button>
                                            <button className='tm-btn tm-btn-sm tm-btn-del' onClick={() => deleteTask(t.id)}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Tasks;
