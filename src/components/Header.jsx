import React, { useState } from "react";
import { ShoppingCart, Menu, X, ChevronRight } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = {
    "Протеїн": ["Ізолят", "Концентрат", "Казеїн", "Яєчний"],
    "Амінокислоти": ["BCAA", "EAA", "Глютамін"],
    "Креатин": ["Моногідрат", "Мікронізований", "Кре-Алкалін"],
    "Вітаміни": ["Комплекси", "Омега-3", "Вітамін D3"],
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Ліва частина */}
        <div className="flex items-center space-x-6">
          {/* Логотип */}
          <span className="text-2xl font-bold text-gray-800">SportFuel</span>

          {/* Каталог товарів */}
          <div
            className="relative"
            onMouseEnter={() => setCatalogOpen(true)}
            onMouseLeave={() => {
              setCatalogOpen(false);
              setActiveCategory(null);
            }}
          >
            <button className="text-gray-700 font-medium hover:text-black transition">
              Каталог товарів
            </button>

            {catalogOpen && (
              <div className="absolute left-0 top-full mt-2 bg-white border border-gray-200 shadow-lg rounded-lg flex transition-all duration-150">
                {/* Основні категорії */}
                <div className="w-56">
                  {Object.keys(categories).map((cat) => (
                    <div
                      key={cat}
                      onMouseEnter={() => setActiveCategory(cat)}
                      className={`px-4 py-2 cursor-pointer flex justify-between items-center hover:bg-gray-100 ${
                        activeCategory === cat ? "bg-gray-100" : ""
                      }`}
                    >
                      {cat}
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </div>
                  ))}
                </div>

                {/* Підкатегорії */}
                {activeCategory && (
                  <div className="w-48 border-l border-gray-200 bg-white rounded-r-lg">
                    {categories[activeCategory].map((sub) => (
                      <div
                        key={sub}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Права частина — телефони + корзина */}
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex flex-col text-sm text-gray-700 text-right">
            <a href="tel:+380671234567" className="hover:text-black">
              +38 (067) 123-45-67
            </a>
            <a href="tel:+380931234567" className="hover:text-black">
              +38 (093) 123-45-67
            </a>
          </div>
          <ShoppingCart className="w-6 h-6 text-gray-800 cursor-pointer hover:text-black" />
        </div>

        {/* Мобільне меню */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Мобільна версія меню */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
          <button
            onClick={() => setCatalogOpen(!catalogOpen)}
            className="w-full text-left px-4 py-3 border-b border-gray-100 font-medium text-gray-700 hover:bg-gray-50"
          >
            Каталог товарів
          </button>

          {catalogOpen && (
            <div className="pl-4 pb-3">
              {Object.keys(categories).map((cat) => (
                <div key={cat} className="py-2">
                  <div
                    onClick={() =>
                      setActiveCategory(activeCategory === cat ? null : cat)
                    }
                    className="flex justify-between items-center cursor-pointer text-gray-700 hover:text-black"
                  >
                    {cat}
                    <ChevronRight
                      className={`w-4 h-4 transform transition ${
                        activeCategory === cat ? "rotate-90" : ""
                      }`}
                    />
                  </div>
                  {activeCategory === cat && (
                    <div className="pl-4 mt-1">
                      {categories[cat].map((sub) => (
                        <div
                          key={sub}
                          className="py-1 text-sm text-gray-600 hover:text-black cursor-pointer"
                        >
                          {sub}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="px-4 py-3 border-t border-gray-100">
            <a href="tel:+380671234567" className="block text-gray-700 hover:text-black">
              +38 (067) 123-45-67
            </a>
            <a href="tel:+380931234567" className="block text-gray-700 hover:text-black">
              +38 (093) 123-45-67
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
