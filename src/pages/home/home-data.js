// =========================== IMPORTS ===========================
// Serviços
import hairStraighteningImage from "../../assets/service-images/hair-straightening.webp";
import haircutImage from "../../assets/service-images/haircut.webp";
import styledBlowoutImage from "../../assets/service-images/styled-blowout.webp";
import hairMoisturizingImage from "../../assets/service-images/hair-moisturizing.webp";
import straighteningAndCutImage from "../../assets/service-images/straightening-and-cut.webp";

// Antes e Depois
import beforeImage01 from "../../assets/before-after/before-01.webp";
import afterImage01 from "../../assets/before-after/after-01.webp";
import beforeImage02 from "../../assets/before-after/before-02.webp";
import afterImage02 from "../../assets/before-after/after-02.webp";
import beforeImage03 from "../../assets/before-after/before-03.webp";
import afterImage03 from "../../assets/before-after/after-03.webp";
import beforeImage04 from "../../assets/before-after/before-04.webp";
import afterImage04 from "../../assets/before-after/after-04.webp";
import beforeImage05 from "../../assets/before-after/before-05.webp";
import afterImage05 from "../../assets/before-after/after-05.webp";
import beforeImage06 from "../../assets/before-after/before-06.webp";
import afterImage06 from "../../assets/before-after/after-06.webp";

// =========================== DADOS ===========================

// --------- Serviços ---------
const serviceSlides = [
    {
        id: 1,
        image: hairStraighteningImage,
        title: "Alisamento",
        altText: "Serviço de alisamento capilar profissional",
    },
    {
        id: 2,
        image: haircutImage,
        title: "Corte",
        altText: "Serviço de corte capilar profissional",
    },
    {
        id: 3,
        image: styledBlowoutImage,
        title: "Escova modelada",
        altText: "Serviço de escova modelada capilar profissional",
    },
    {
        id: 4,
        image: hairMoisturizingImage,
        title: "Hidratação",
        altText: "Serviço de hidratação capilar profissional",
    },
    {
        id: 5,
        image: straighteningAndCutImage,
        title: "Alisamento + Corte",
        altText: "Serviço de hidratação capilar profissional",
    },
];

// --------- Antes e Depois ---------
const transformations = [
    {
        id: 1,
        images: [
            { imageSource: afterImage01, title: "Depois" },
            { imageSource: beforeImage01, title: "Antes" },
        ],
    },
    {
        id: 2,
        images: [
            { imageSource: afterImage02, title: "Depois" },
            { imageSource: beforeImage02, title: "Antes" },
        ],
    },
    {
        id: 3,
        images: [
            { imageSource: afterImage03, title: "Depois" },
            { imageSource: beforeImage03, title: "Antes" },
        ],
    },
    {
        id: 4,
        images: [
            { imageSource: afterImage04, title: "Depois" },
            { imageSource: beforeImage04, title: "Antes" },
        ],
    },
    {
        id: 5,
        images: [
            { imageSource: afterImage05, title: "Depois" },
            { imageSource: beforeImage05, title: "Antes" },
        ],
    },
    {
        id: 6,
        images: [
            { imageSource: afterImage06, title: "Depois" },
            { imageSource: beforeImage06, title: "Antes" },
        ],
    },
];

// --------- Comentários ---------
const customerReviews = [
    {
        id: 1,
        customerName: "Geisibel Paulino",
        star: "★",
        comment: "O trabalho dela é impecável, não troco por nenhuma outra, a dona do Liso perfeitooo tem nome Bia Delefrate, super indico!",
    },
    {
        id: 2,
        customerName: "Jéssica Bolsoni",
        star: "★",
        comment: "A melhor de Barretos, com certeza!!! Entrega realmente o liso perfeito. Salão acolhedor, profissionais maravilhosas, tanto no cabelo, quanto na unha e sobrancelha também. Elas arrasam",
    },
    {
        id: 3,
        customerName: "Jessica Borges",
        star: "★",
        comment: "Ambiente aconchegante, atendimento maravilhoso e a Bia é uma excelente profissional, com certeza voltarei mais vezes e indico pra todas minhas amigas. Aqui somos muitoooo bem tratadas",
    },
    {
        id: 4,
        customerName: "Tamires Xavier",
        star: "★",
        comment: "Ambiente acolhedor.... cafezinho na mão hahaha.. muitas risadas. Alisamento impecável, meu cabelo natural é bem cacheado e a Bia deixou lisérrimo. Amei.",
    },
    {
        id: 5,
        customerName: "Jeniffer Oliveira",
        star: "★",
        comment: "Uma experiência maravilhosa, um ambiente gostoso de se estar ao qual você da muitas risadas, fora o trabalho maravilhoso não troco por nada, estão de parabéns desde ao atendimento até os produtos de qualidade",
    },
    {
        id: 6,
        customerName: "Dayse Santos",
        star: "★",
        comment: "A Bia é Maravilhosa, uma profissional Ímpar, atendimento top! O trabalho dela é profissionalismo conquistou meu coração!",
    },
    {
        id: 7,
        customerName: "Gabyy Pereira",
        star: "★",
        comment: "Eu fui muito bem recepcionada, a Bia arrasa muito sem dúvidas. Agora estou livre da chapinha!",
    },
    {
        id: 8,
        customerName: "Francine SilvSilva",
        star: "★",
        comment: "O melhor atendimento que já tive muito atenciosa o serviço excepcional não tenho nada pra reclamar só a agradecer pelo carinho",
    },
    {
        id: 9,
        customerName: "Ana Carolina Alves Barbosa",
        star: "★",
        comment: "Excelente atendimento\nProfissional nota mil não troco por nada\nEspecialista em alisamento",
    },
];

// =========================== EXPORT ===========================
export {serviceSlides, transformations, customerReviews};
