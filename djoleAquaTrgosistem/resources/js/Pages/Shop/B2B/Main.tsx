import React from "react";
import Header from "@/Layouts/Header";
import Footer from "@/Layouts/Footer";
import ProductTable from "@/Components/Catalog/B2B/ProductTable";

export default () => {
    return (<>
        <Header></Header>
        <ProductTable></ProductTable>
        <Footer></Footer>
    </>)
}