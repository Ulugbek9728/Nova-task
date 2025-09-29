import React from 'react';
import {Form, Input, Button, Breadcrumb, Card} from "antd";
import {HomeOutlined} from '@ant-design/icons';
import {Link, useNavigate} from "react-router-dom";
import {useMutation} from "@tanstack/react-query";
import {loginUser} from "../query/query.js";
import {toast} from "react-toastify";
import {useDispatch} from "react-redux";
import {toggleTrue} from "../store/User.jsx";

function Login(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const mutation = useMutation({
        mutationFn:loginUser,
        onSuccess:(res)=>{
            localStorage.setItem("Token",JSON.stringify(res?.data?.data?.token));

            dispatch(toggleTrue(res?.data?.data))
            if(res?.status===200){
                if (res?.data?.data?.role==="USER"){
                    navigate("/")
                }

            }
        },
        onError:(error)=>{
            if(error?.status===401){
                toast.error("Login yoki parol noto'g'ri")

            }
            else {
                toast.error(error?.message)
            }
            console.log("error:", error)
        }
    })

    return (
        <div className="min-h-screen p-10 bg-blue-50">
            <div className="container">
                <Breadcrumb
                    items={[
                        {
                            title: <Link to="/"><HomeOutlined/> </Link>,
                        },
                        {
                            title: 'Login',
                        },
                    ]}
                />
                <Card className="w-full mx-auto my-20 max-w-md shadow-lg rounded-2xl">
                    <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={(e) =>
                            mutation.mutate(e)
                        }
                    >
                        <Form.Item
                            label="Username"
                            name="username"
                            rules={[
                                {required: true, message: "Please input your username!"},
                            ]}
                        >
                            <Input placeholder="Enter your username"/>
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{required: true, message: "Please input your password!"}]}
                        >
                            <Input placeholder="Enter your password"/>
                        </Form.Item>
                        <Link to="/register">
                            Sign Up
                        </Link>
                        <Form.Item>
                            <Button type="primary" htmlType="submit" className="w-full mt-3">
                                Login
                            </Button>

                        </Form.Item>


                    </Form>
                </Card>
            </div>

        </div>
    );
}

export default Login;