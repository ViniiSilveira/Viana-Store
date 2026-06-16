import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Produtos } from './components/Produtos';
import Slider from './components/Slider';
import { SwiperSlide } from 'swiper/react';
import { Carrinho } from './components/Carrinho';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { products } from './data/produtos';
import banner from './assets/banner.jpg';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import './App.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('dash');
  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto) {
    toast.success(`${produto.title} adicionado ao carrinho 🛒`);

    setCarrinho((prev) => [...prev, produto]);
  }

  const filteredProducts = products
    .filter(
      (p) =>
        activeTab === 'dash' ||
        p.category.toLowerCase() === activeTab.toLowerCase()
    )
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

  const sliderSettings = {
    slidesPerView: 1,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  };

  return (
    <BrowserRouter>
      <ToastContainer />

      <Routes>
        <Route
          path="/"
          element={
            <div className="app-container">
              <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />

              <main className="main-content">
                <header className="topbar">
                  <div className="pesquisar-container">
                    <input
                      type="text"
                      placeholder="Search"
                      className="pesquisar-input"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>

                  <div className="header-actions">
                    <div className="login-container">
                      <span className="user-icon">👤</span>

                      <div className="login-text">
                        <p>
                          Olá, <strong>faça login</strong>
                        </p>

                        <span>Ou cadastre-se</span>
                      </div>
                    </div>

                    <Link
                      to="/carrinho"
                      className="carrinho-container"
                    >
                      🛒 ({carrinho.length})
                    </Link>
                  </div>
                </header>

                <div className="content-inner">
                  {!search && (
                    <div
                      className="slider-section"
                      style={{ marginBottom: '40px' }}
                    >
                      <Slider settings={sliderSettings}>
                        <SwiperSlide key="banner">
                          <div className="slide-content">
                            <img
                              src={banner}
                              alt="Banner Viana Store"
                              className="slider-image"
                            />
                          </div>
                        </SwiperSlide>

                        {products.map((slide) => (
                          <SwiperSlide key={slide.id}>
                            <div className="slide-content">
                              <img
                                src={slide.Image}
                                alt={slide.title}
                                className="slider-image"
                              />

                              <div className="slide-overlay">
                                <span>{slide.title}</span>
                              </div>
                            </div>
                          </SwiperSlide>
                        ))}
                      </Slider>
                    </div>
                  )}

                  <div className="h1-home">
                    {search
                      ? `Resultados para: ${search}`
                      : 'Em Alta!'}
                  </div>

                  <div className="products-container">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((p) => (
                        <Produtos
                          key={p.id}
                          title={p.title}
                          preco={p.preco}
                          Image={p.Image}
                          category={p.category}
                          adicionarAoCarrinho={() =>
                            adicionarAoCarrinho(p)
                          }
                          onPlay={() => {}}
                        />
                      ))
                    ) : (
                      <p
                        style={{
                          padding: '20px',
                          color: 'white',
                        }}
                      >
                        Nenhum resultado encontrado.
                      </p>
                    )}
                  </div>
                </div>

                <footer className="main-footer">
                  <div className="footer-content">
                    <div className="footer-section">
                      <h3>Viana Store</h3>

                      <p>
                        As melhores roupas com os melhores
                        preços.
                      </p>
                    </div>

                    <div className="footer-section">
                      <h4>Links</h4>

                      <ul>
                        <li>
                          <Link to="/">Home</Link>
                        </li>

                        <li>
                          <Link to="/carrinho">
                            Carrinho
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="footer-bottom">
                    <p>&copy; 2024 Viana Store</p>
                  </div>
                </footer>
              </main>
            </div>
          }
        />

        <Route
          path="/carrinho"
          element={
            <Carrinho
              carrinho={carrinho}
              setCarrinho={setCarrinho}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}