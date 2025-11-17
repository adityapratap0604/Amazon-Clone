import React from "react";
import styled from "styled-components";
import Navbar from "./Navbar";
import Card from "./Card";

const Home = () => {
  return (
    <Container>
      <Navbar />
      <BannerDesktop>
        <img src="banner.jpg" alt="Banner" />
      </BannerDesktop>
      <BannerMobile>
        <img src="mobile_banner.jpg" alt="Mobile Banner" />
      </BannerMobile>
      <Main>
        <Card 
          image="https://m.media-amazon.com/images/I/619xMvtqClL._SY879_.jpg"
          title="Windsitter Jacket"
          price={30}
          rating={1}
        />
        <Card 
          image="https://m.media-amazon.com/images/I/61KD-4cyR9L._AC_SY290_AIweblab1228328%2CT1_.jpg"
          title="Mivi Earbuds"
          price={300}
          rating={2.5}
        />
        <Card 
          image="https://images-eu.ssl-images-amazon.com/images/G/31/img24/MSO5/Boat_PC_CC_758x608_2x._SY608_CB564383870_.jpg"
          title="Boat Nirvana 510"
          price={300}
          rating={2.5}
        />
        <Card 
          image="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/dharshini/PC-CC_WM_2x._SY608_CB778392529_.jpg"
          title="LG Washing Machine"
          price={300}
          rating={4}
        />
      </Main>
    </Container>
  );
}

const Container = styled.div`

  width: 100%;
  background-color: rgb(234, 237, 237);
`;

const BannerDesktop = styled.div`
  width: 100%;
  position: relative;
  z-index: 0;

  img {
    width: 100%;
    -webkit-mask-image: linear-gradient(to bottom,
      rgba(0,0,0,1),
      rgba(0,0,0,0.95),
      rgba(0,0,0,0.85),
      rgba(0,0,0,0.75),
      rgba(0,0,0,0.55),
      rgba(0,0,0,0)
    );
  }

  @media (max-width: 767px) {
    display: none;
  }
`;


const BannerMobile = styled.div`
  width: 100%;
  display: none;

  @media (max-width: 767px) {
    display: block;
  }

  img {
    width: 100%;
  }
`;

const Main = styled.div`
  display: grid;
  justify-content: center;
  place-items: center;
  width: 100%;
  
  grid-auto-rows: 420px;
  grid-template-columns: repeat(4, 320px);
  grid-gap: 20px;

  @media only screen and (max-width: 767px) {
    grid-template-columns: repeat(2, 50%);
    grid-gap: 0;
  }

  @media only screen and (min-width: 767px) and (max-width: 1200px) {
    grid-template-columns: repeat(3, 30%);
  }

  @media only screen and (min-width: 767px) {
    margin-top: -190px;
    padding: 10px 0;
  }

`;


export default Home;
