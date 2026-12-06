// ========================== IMPORTS ==========================
// React
import React from "react";

// React Bootstrap
import { Card, Col, Container, Row, Button} from "react-bootstrap";

// Estilos
import "./products-page.css";

// Imagens dos produtos
const productImageTwo = new URL("../../assets/products/product-02.jpeg", import.meta.url).href;
const productImageThree = new URL("../../assets/products/product-03.jpeg", import.meta.url).href;
const products = [
    { id: 2, imageSource: productImageTwo, width: 854, height: 1154, priceLabel: "R$180" },
    { id: 3, imageSource: productImageThree, width: 977, height: 1325, priceLabel: "R$180" },
];

// ========================== COMPONENTE ==========================
function ProductsPage() {
    return (
        <section className="products-section py-5">
            <Container>
                {/* Título da página */}
                <h2 className="products-page-title display-4 mb-5">Produtos</h2>
                <Row className="justify-content-center g-4">
                    {products.map((product) => (
                        <Col key={product.id} xs={10} sm={6} md={5} lg={4} xl={3}>
                            <Card className="product-card">
                                <Card.Img src={product.imageSource} alt="Produtos" loading="lazy" width={product.width} height={product.height}/>
                                <div className="product-card-text">
                                    <p>{product.priceLabel}</p>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
             <div style={{display: "flex", justifyContent: "center"}}>
                 <Button
                     href="https://wa.me/5517988245969?text=Ol%C3%A1%2C%20vi%20os%20produtos%20no%20site%20e%20gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es."
                     target="_blank"
                     className="primary-action-button  align-items-center mt-4"
                 >
                     Saber Mais
                 </Button>
             </div>
            </Container>
        </section>
    );
}

export default ProductsPage;
