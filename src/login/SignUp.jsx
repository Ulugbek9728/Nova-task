import React from 'react';
import {Breadcrumb, Button, Card, Form, Input} from "antd";
import {Link, useNavigate} from "react-router-dom";
import {HomeOutlined} from "@ant-design/icons";
import {useMutation} from "@tanstack/react-query";
import {SignUpQuery} from "../query/query.js";
import {toast} from "react-toastify";
import {toggleTrue} from "../store/User.jsx";
import {useDispatch} from "react-redux";

function SignUp(props) {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const mutation = useMutation({
        mutationFn:SignUpQuery,
        onSuccess:(res)=>{
            console.log(res)
            localStorage.setItem("Token",JSON.stringify(res?.data?.data?.token));
            dispatch(toggleTrue(res?.data?.data))

            navigate("/");

        },
        onError:(error)=>{
            if (error?.status===409){
                toast.error("Bunday foydalanuvchi bor")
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
                            title: 'Sign Up',
                        },
                    ]}
                />
                <Card className="w-full mx-auto my-20 max-w-md shadow-lg rounded-2xl">
                    <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={(e) =>
                            mutation.mutate(e)
                        }>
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
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{required: true, message: "Please input your email!"},
                                { type: "email", message: "Enter a valid email!" },
                            ]}
                        >
                            <Input placeholder="Enter your password"/>
                        </Form.Item>
                        <Form.Item>
                            <Button  type="primary" htmlType="submit" className="w-full mt-3">
                                Login
                            </Button>

                        </Form.Item>


                    </Form>
                </Card>
            </div>

        </div>
    );
}

export default SignUp;