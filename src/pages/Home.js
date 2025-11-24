import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Rice Farming Guide",
      subtitle: "Complete cultivation guide",
      items: "12 Topics",
      image:
        "https://images.pexels.com/photos/2804327/pexels-photo-2804327.jpeg",
      link: "/guide/rice",
      color: "rgba(0, 0, 0, 0.4)",
    },
    {
      title: "Maize Crop Guide",
      subtitle: "Climate, soil & irrigation",
      items: "8 Topics",
      image:
        "https://img.freepik.com/premium-photo/maize-field-hd-8k-wallpaper-stock-photographic_1064748-31752.jpg?w=1060",
      link: "/guide/maize",
      color: "rgba(0, 0, 0, 0.4)",
    },
    {
      title: "Vegetable Farming",
      subtitle: "Short-duration crops",
      items: "10 Topics",
      image: "https://smesouthafrica.co.za/wp-content/uploads/2022/05/shutterstock_1502024066-scaled.jpg",
      link: "/guide/vegetables",
      color: "rgba(0, 0, 0, 0.4)",
    },
    {
      title: "Weather Guide",
      subtitle: "Season & climate planning",
      items: "6 Topics",
      image: "https://images.pexels.com/photos/1107717/pexels-photo-1107717.jpeg",
      link: "/guide/weather",
      color: "rgba(0, 0, 0, 0.4)",
    },
    {
      title: "Fertilizer Guide",
      subtitle: "NPK, compost, micronutrients",
      items: "7 Topics",
      image: "https://wallpaperaccess.com/full/7150983.jpg",
      link: "/guide/fertilizer",
      color: "rgba(0, 0, 0, 0.4)",
    },
    {
      title: "Soil Preparation",
      subtitle: "pH, tillage & composting",
      items: "5 Topics",
      image: "https://gardenerbible.com/wp-content/uploads/2025/05/Fertilizer.jpg",
      link: "/guide/soil",
      color: "rgba(0, 0, 0, 0.4)",
    },
  ];

  return (
    <div className="home-bg">
      <div className="hero-banner">
        <h1>Smart Farming Guides</h1>
        <p>Learn modern cultivation techniques & improve your crop yield</p>
      </div>

      <h2 className="section-title">Explore Guides</h2>

      <div className="card-container">
        {cards.map((card) => (
          <div
            className="explore-card"
            key={card.title}
            style={{ backgroundImage: `url(${card.image})` }}
            onClick={() => navigate(card.link)}
          >
            <div className="overlay"></div>
            <div className="card-text">
              <h3>{card.title}</h3>
              <p>{card.subtitle}</p>
              <span className="items-count">{card.items}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
