import React, { useEffect, useState } from 'react';
import './Home.css';
import { apibaseurl, callApi, imgurl } from '../lib';
import ProgressBar from './ProgressBar';
import Roles from './Roles';
import Tasks from './Tasks';


const COMPONENTS = {
    'Role Manager': Roles,
    'Task Manager': Tasks,
    'My Task': Tasks,      // ← if My Task should show the same Tasks component
};


const Home = () => {
    const [fullname, setFullname] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [token, setToken] = useState("");
    const [menuList, setMenuList] = useState([]);
    const [activeMenu, setActiveMenu] = useState(null);

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) logout();
        else {
            setToken(t);
            setIsProgress(true);
            callApi("GET", apibaseurl + "/authservice/uinfo", null, null, loadUinfo, t);
        }
    }, []);

    function loadUinfo(res) {
        setIsProgress(false);
        if (res.code != 200) return;
        setFullname(res.fullname);
        setMenuList(res.menulist);
    }

    function logout() {
        localStorage.clear();
        window.location.replace("/");
    }

    function renderContent() {
        if (!activeMenu) return <div className='home-content-placeholder'>Select a menu item to get started.</div>;
        const Comp = COMPONENTS[activeMenu];
        if (Comp) return <Comp token={token} />;
        return <div className='home-content-placeholder'>{activeMenu}</div>;
    }

    return (
        <div className='home'>
            <div className='home-header'>
                <img src="/logo.png" alt='' />
                <div className='info'>
                    {fullname}
                    <img src="/shutdown.png" alt='' onClick={() => logout()} />
                </div>
            </div>
            <div className='home-workspace'>
                <div className='home-menus'>
                    <ul>
                        {menuList.map((m) => (
                            <li
                                key={m.mid}
                                className={activeMenu === m.menu ? 'active' : ''}
                                onClick={() => setActiveMenu(m.menu)}
                            >
                                <img src={imgurl + m.icon} alt='' />
                                {m.menu}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className='home-content'>
                    {renderContent()}
                </div>
            </div>
            <div className='home-footer'>Copyright @ 2026 2500080020 Mokshagna Maddineni. All rights reserved.</div>

            <ProgressBar isProgress={isProgress} />
        </div>
    );
}

export default Home;
