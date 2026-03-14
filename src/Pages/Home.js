import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>

{/* HERO */}

<section className="hero">

<img src="/img/car dealer.webp" className="hero-img" alt="car dealer"/>

<div className="hero-overlay"></div>

<div className="hero-text">

<h1>India's Trusted Car Marketplace</h1>

<p>Buy & Sell New Cars At Best Prices</p>

<Link to="/inventory" className="btn btn-warning btn-lg">
Explore Cars
</Link>

</div>

</section>



{/* FEATURED CARS */}

<div className="container mt-5">

<h2 className="title">Featured Cars</h2>

<div className="row g-4">

{/* Swift */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/564348Swift Background.webp"/>

<div className="car-info">

<h5>Maruti Swift</h5>

<p>₹6,00,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>



{/* Creta */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/Hyundai Creta.webp"/>

<div className="car-info">

<h5>Hyundai Creta</h5>

<p>₹11,00,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>



{/* Thar */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/Mahindra thar.webp"/>

<div className="car-info">

<h5>Mahindra Thar</h5>

<p>₹15,00,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>



{/* Nexon */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/Tata Nexon.webp"/>

<div className="car-info">

<h5>Tata Nexon</h5>

<p>₹8,50,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>



{/* Scorpio */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/mahindra-scorpio-classic-right-front-three-quarter3.avif"/>

<div className="car-info">

<h5>Mahindra Scorpio</h5>

<p>₹13,00,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>



{/* Fortuner */}

<div className="col-lg-4 col-md-6">

<div className="car-card">

<img src="/img/fortuner car.webp"/>

<div className="car-info">

<h5>Toyota Fortuner</h5>

<p>₹33,00,000</p>

<button className="btn btn-primary w-100">
View Details
</button>

</div>

</div>

</div>

</div>

</div>



{/* BRANDS */}

<div className="brands">

<h2>Top Car Brands</h2>

<div className="brand-row">

<img src="/img/maruti logo.webp"/>
<img src="/img/hyundai logo2.webp"/>
<img src="/img/tata logo.webp"/>
<img src="/img/mahindra logo.webp"/>
<img src="/img/toyota logo.webp"/>

</div>

</div>



{/* WHY US */}

<div className="why">

<h2>Why Choose Us</h2>

<div className="why-grid">

<div>
<h4>🚗 500+ Cars</h4>
<p>Huge collection of new cars</p>
</div>

<div>
<h4>💰 Best Deals</h4>
<p>Affordable prices guaranteed</p>
</div>

<div>
<h4>🔒 Trusted</h4>
<p>Verified car dealers</p>
</div>

</div>

</div>



{/* CTA */}

<div className="cta">

<h2>Ready To Buy Your Dream Car?</h2>

<Link to="/inventory" className="btn btn-warning btn-lg">
Browse Cars
</Link>

</div>

    </>
  );
}

export default Home;