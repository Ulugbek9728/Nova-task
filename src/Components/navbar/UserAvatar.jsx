import React from 'react';
import {Dropdown} from 'antd';
import user from "./img/user.png"
import {Link} from "react-router-dom";
import {LogoutOutlined} from "@ant-design/icons";
import {useDispatch, useSelector} from "react-redux";
import {reset} from "../../store/User.jsx";


function UserAvatar(props) {
    const {value} = useSelector((state) => state?.User);
    const dispatch = useDispatch();

    const items = [
        {
            key: '1',
            label: (
                <div>
                    <p>
                       User Name: {value?.username}
                    </p>
                    <b>
                        Role: {value?.role}
                    </b>

                </div>),
        },
        {
            key: '4',
            danger: true,
            label: (
                <Link to={"/"} onClick={()=> {
                    localStorage.removeItem("Token")
                    dispatch(reset())

                } }><LogoutOutlined/> Logout </Link>
            ),
        },
    ];
    return (
        <Dropdown menu={{items}}>
            <a className="border bg-white rounded-full p-2" onClick={e => e.preventDefault()}>
                <img className="w-10" src={user} alt=""/>
            </a>
        </Dropdown>
    );
}

export default UserAvatar;