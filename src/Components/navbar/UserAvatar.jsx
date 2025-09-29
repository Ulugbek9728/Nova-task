import {Dropdown} from 'antd';
import user from "./img/user.png"
import {Link} from "react-router-dom";
import {LogoutOutlined, RestOutlined} from "@ant-design/icons";
import {useDispatch, useSelector} from "react-redux";
import {reset} from "../../store/User.jsx";
import {Badge} from 'antd';


function UserAvatar() {
    const {value} = useSelector((state) => state?.User);
    const store = useSelector((state) => state?.karzinka?.value);
    console.log(store)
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
            key: '2',
            label: (
                <Link to={"/store"} className="flex items-center gap-2">
                    <RestOutlined/>
                    Karzinka
                    <p className="text-red-500">{store?.length}</p>

                </Link>
            ),
        },
        {
            key: '3',
            danger: true,
            label: (
                <Link to={"/"} onClick={() => {
                    localStorage.removeItem("Token")
                    dispatch(reset())

                }}><LogoutOutlined/> Logout </Link>
            ),
        },
    ];

    return (
        <Dropdown menu={{items}}>
            <a className="border bg-white rounded-full p-2" onClick={e => e.preventDefault()}>
                <Badge count={store?.length} size="small">

                    <img className="w-10" src={user} alt=""/>
                </Badge>
            </a>
        </Dropdown>
    );
}

export default UserAvatar;