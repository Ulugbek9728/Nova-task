import {useState} from 'react';
import {Link} from 'react-router-dom';
import ProductCard from "./ProductCard.jsx";
import {getProducts, getProductSearc} from "../../query/query.js";
import {useQuery} from "@tanstack/react-query";
import {Pagination, Spin, Flex, Input, Empty} from "antd";
import {useDispatch} from "react-redux";
import {toggleTrue} from "../../store/ProductItem.jsx";

function ProductsList() {
    const dispatch = useDispatch();

    const [chengPage, setChengPage] = useState({
        page: 0,
        size: 10
    });
    const [filters, setFilters] = useState({
        name: "",
        category: ""
    });

    // Asosiy product list
    const {data: productList, isLoading} = useQuery({
        queryKey: ['productList', chengPage],
        queryFn: () => getProducts({
            params: chengPage
        }),
        enabled: !filters.name && !filters.category
    });

    // Search product list
    const {data: productSearc, isLoading: searchLoading} = useQuery({
        queryKey: ['productSearch', chengPage, filters],
        queryFn: () => {
            const params = {
                ...chengPage,
            };

            if (filters?.name) {
                params.name = filters.name;
            }

            if (filters?.category) {
                params.category = filters.category;
            }

            return getProductSearc({params});
        },
        enabled: !!filters.name || !!filters.category
    });

    const Prodacts = (filters.name || filters.category)
        ? productSearc?.data?.content || []
        : productList?.data?.content || [];


    const [tableParams, setTableParams] = useState({
        pageable: {
            page: 1,
            size: productList?.data?.size || 10,
            total: productList?.data?.totalElements || 0,
        },
    });

    return (
        <div className="container py-10">
            <Flex className="gap-5">
                <Input.Search
                    allowClear
                    placeholder="Search Name"
                    variant="filled"
                    onChange={e =>
                        setFilters(prev => ({...prev, name: e.target.value}))
                    }
                />
                <Input.Search
                    allowClear
                    placeholder="Search Category"
                    variant="filled"
                    onChange={e =>
                        setFilters(prev => ({...prev, category: e.target.value}))
                    }
                />
            </Flex>

            {(isLoading || searchLoading) ? (
                <Spin/>
            ) : (
                <div>
                    <div className="grid grid-cols-5 gap-5 pb-10 mt-5">
                        {Prodacts.length === 0 ? (
                            <Empty description="Mahsulot topilmadi"/>
                        ) : (
                            Prodacts.map((item, index) => (
                                <Link to={`/product/${item.id}`} key={index}
                                onClick={()=>(
                                    dispatch(toggleTrue(item))
                                )}>
                                    <ProductCard item={item} key={index}/>
                                </Link>
                            ))
                        )}
                    </div>
                    <Pagination
                        showSizeChanger
                        current={tableParams?.pageable?.page}
                        pageSize={tableParams?.pageable?.size}
                        total={(filters.name || filters.category)
                            ? productSearc?.data?.totalElements || 0
                            : productList?.data?.totalElements || 0
                        }
                        onChange={(page, pageSize) => {
                            setTableParams({
                                pageable: {...tableParams?.pageable, page, size: pageSize}
                            });
                            setChengPage(prev => ({...prev, page: page - 1, size: pageSize}));
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default ProductsList;
