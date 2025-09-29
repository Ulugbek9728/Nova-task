import React, {useState} from 'react';
import ProductCard from "./ProductCard.jsx";
import {getProducts} from "../../query/query.js";
import {useQuery} from "@tanstack/react-query";
import {Pagination, Spin, Flex, Input} from "antd";

function ProductsList(props) {
    const [chengPage, setChengPage] = useState({
        page: 0,
        size: 10

    })
    const {data: productList, isLoading} = useQuery({
        queryKey: ['productList', chengPage],
        queryFn: () => getProducts({
            params: chengPage
        }),
    })
    const Prodacts = productList?.data?.content

    const [tableParams, setTableParams] = useState({
        pageable: {
            page: 1,
            size: productList?.data?.size || 10,
            total: productList?.data?.totalElements || 0,
        },
    });


    return (
        <div className="container min-h-screen py-10">
            {
                isLoading ? <Spin/> :

                    <div>
                        <Flex >
                            <Input.Search placeholder="Search" variant="filled" />
                        </Flex>
                        <div className="grid grid-cols-5 gap-5 pb-10 mt-5">

                            {Prodacts.map((item, index) => (

                                <ProductCard data={item}/>
                            ))
                            }
                        </div>
                        <Pagination
                            showSizeChanger
                            current={tableParams?.pageable?.page}
                            pageSize={tableParams?.pageable?.size}
                            total={productList?.data?.totalElements || 0}
                            onChange={(page, pageSize) => {
                                setTableParams({
                                    pageable: {...tableParams?.pageable, page, size: pageSize}
                                });
                                setChengPage(prev => ({...prev, page: page - 1, size: pageSize}));
                            }}
                        />
                    </div>
            }
        </div>
    );
}

export default ProductsList;