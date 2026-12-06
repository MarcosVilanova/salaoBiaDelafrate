

// ========================== IMAGENS =============================
import salonBackgroundImage from "../../assets/backgrounds/salon-background.jpeg";
import biaPortrait from "../../assets/backgrounds/bia-portrait.jpeg";
import blackSalonLogo from "../../assets/logos-icons/salon-logo-black.png";

import {customerReviews, serviceSlides, transformations,} from "./home-data";

// ======================== BIBLIOTECAS ===========================
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { useEffect } from "react";

// ======================== ANIMAÇÕES =============================
import AOS from "aos";
import "aos/dist/aos.css";

// ======================== SWIPER STYLES =========================
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "./home-page.css";

function HomePage() {
    // Inicializa a biblioteca AOS para animações
    useEffect(() => {
        AOS.init({ duration: 1300, once: true });
    }, []);

    return (
        <>
            {/* Seção de Início com imagem de fundo e botões de ação */}
            <section className="card home-hero">
                <img
                    src={salonBackgroundImage}
                    alt="Imagem Salão Bia Delefrate"
                    className="salon-background-image"
                    fetchPriority="high"
                    width={1200}
                    height={800}
                />
                <div
                    className="container card-img-overlay d-flex flex-column justify-content-center mt-5"
                    data-aos="fade-right"
                >
                    <h1 className="card-title display-2">
                        Seu cabelo,
                        <span className="d-block d-md-inline"> sua confiança</span>
                    </h1>
                    <p className="card-text mt-2">
                        Excelência em alisamento para um cabelo saudável, brilhante e sem
                        esforço.
                    </p>
                    <div className="d-flex flex-md-row flex-column gap-4 mt-2">
                        <Button
                            href="https://dottovip.com.br/biadelefratelisoperfeito"
                            target="_blank"
                            className="primary-action-button"
                        >
                            Agendar Agora
                        </Button>
                        <Button
                            href="https://wa.me/5517988245969?text=Ol%C3%A1%2C%20gostaria%20de%20tirar%20uma%20d%C3%BAvida%20ou%20pedir%20um%20or%C3%A7amento%20sobre%20os%20servi%C3%A7os%20do%20sal%C3%A3o."
                            target="_blank"
                            className="primary-action-button"
                        >
                            Orçamento / Duvidas
                        </Button>
                        <Button as={Link} to="/Contato" className="primary-action-button">
                            Localização
                        </Button>
                    </div>
                </div>
            </section>

            {/* ============================= SERVIÇOS ============================= */}
            <Container className="section-container" data-aos="fade-up">
                <h2 className="section-title mb-4 display-5">Serviços</h2>
                <Swiper
                    slidesPerView={4}
                    pagination={{ clickable: true }}
                    lazy={true}
                    preloadImages={false}
                    modules={[Pagination]}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        576: { slidesPerView: 2, spaceBetween: 10 },
                        992: { slidesPerView: 3, spaceBetween: 10 },
                        1200: { slidesPerView: 4, spaceBetween: 10 },
                    }}
                >
                    {serviceSlides.map((service) => (
                        <SwiperSlide key={service.id}>
                            <Card className="service-card">
                                <Card.Img
                                    loading="lazy"
                                    className="service-image"
                                    src={service.image}
                                    alt={service.altText}
                                />
                                <Card.Body className="service-card-body">
                                    <Card.Title className="mb-3 service-card-title">
                                        {service.title}
                                    </Card.Title>
                                </Card.Body>
                            </Card>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>

            <hr className="section-divider" />

            {/* Seção Sobre Nós com texto e imagens */}
            <Container className="section-container" data-aos="fade-up">
                <Row className="justify-content-center">
                    <Col
                        xs={10}
                        sm={9}
                        md={7}
                        lg={6}
                        xl={4}
                        xxl={4}
                        className="mb-3 mx-auto mx-md-5"
                    >
                        <h2 className="mb-3 mt-4 display-5 section-title">Sobre Nós</h2>
                        <p className="about-description">
                            O Bia Delefrate Liso Perfeito nasceu de um propósito: transformar
                            não só cabelos, mas também a autoestima e a confiança de cada
                            mulher que passa por aqui. Mais do que um salão de beleza, somos
                            um espaço de cuidado, escuta e transformação onde cada detalhe é
                            pensado com carinho, desde o atendimento até o resultado final no
                            espelho. A trajetória da Bia sempre foi guiada pelo amor em
                            realçar a beleza natural de cada cliente, respeitando o tempo, o
                            tipo e a saúde dos fios. Com anos de experiência em alisamentos
                            capilares, ela desenvolveu um olhar sensível e técnico que
                            valoriza o que há de mais bonito em cada mulher: sua essência.
                            Aqui, acreditamos que beleza é leveza. Por isso, cada serviço é
                            feito com produtos seguros, técnicas modernas e um toque pessoal
                            que faz toda diferença para que você se sinta confiante, linda e
                            acolhida em cada visita. Bia Delefrate Liso Perfeito: um espaço
                            onde o cuidado é verdadeiro e a transformação começa de dentro pra
                            fora.
                        </p>
                    </Col>
                    <Col
                        xs={9}
                        sm={8}
                        md={6}
                        lg={4}
                        xl={4}
                        xxl={3}
                        className="d-flex flex-column align-items-center justify-content-center"
                    >
                        <img
                            src={blackSalonLogo}
                            loading="lazy"
                            className="black-salon-logo"
                            alt="Logo Salao Bia Delefrate"
                        />
                        <img
                            src={biaPortrait}
                            loading="lazy"
                            alt="Imagem da Bia Delefrate"
                            className="img-fluid bia-portrait"
                        />
                    </Col>
                </Row>
            </Container>

            <hr className="section-divider" />

            {/* Seção Antes e Depois com carrossel de imagens */}
            <Container className="section-container" data-aos="fade-up">
                <h2 className="section-title mb-4 display-5">Antes e Depois</h2>
                <Swiper
                    modules={[Pagination]}
                    slidesPerView={4}
                    spaceBetween={30}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        995: { slidesPerView: 3 },
                        1200: { slidesPerView: 4 },
                    }}
                    className="transformation-carousel"
                >
                    {transformations.map((transformation) => (
                        <SwiperSlide key={transformation.id}>
                            <Card className="transformation-card">
                                <Swiper
                                    slidesPerView={1}
                                    navigation
                                    pagination={{ clickable: true }}
                                    modules={[Navigation, Pagination]}
                                    className="transformation-image-carousel"
                                >
                                    {transformation.images.map((transformationImage, imageIndex) => (
                                        <SwiperSlide key={imageIndex}>
                                            <Card.Img
                                                src={transformationImage.imageSource}
                                                alt="Card Antes/Depois"
                                                className="transformation-image"
                                                loading="lazy"
                                            />
                                            <div className="transformation-image-title">{transformationImage.title}</div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </Card>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>

            <hr className="section-divider" />

            {/* Seção de Avaliações das clientes */}
            <Container className="section-container mb-5" data-aos="fade-up">
                <h2 className="display-5 mb-4 section-title">
                    O que dizem nossas clientes
                </h2>
                <Swiper
                    slidesPerView={4}
                    pagination={{ clickable: true }}
                    modules={[Pagination]}
                    breakpoints={{
                        0: { slidesPerView: 1, spaceBetween: 15 },
                        320: { slidesPerView: 1, spaceBetween: 15 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 4, spaceBetween: 10 },
                        1440: { slidesPerView: 4, spaceBetween: 40 },
                    }}
                >
                    {customerReviews.map((review) => (
                        <SwiperSlide key={review.id}>
                            <Card className="review-card">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="review-quote-mark">❝</span>
                                        <span className="h4">{review.star.repeat(5)}</span>
                                    </div>
                                    <Card.Text className="text-muted">
                                        {review.comment}
                                    </Card.Text>
                                    <div>
                                        <h3 className="mb-0">{review.customerName}</h3>
                                        <p className="customer-status mb-0 text-success">
                                            Cliente Verificada
                                        </p>
                                    </div>
                                </Card.Body>
                            </Card>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </Container>
        </>
    );
}

export default HomePage;
