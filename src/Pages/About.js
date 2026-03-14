import React from "react";

function About() {
  return (
    <>

{/* HERO */}

<div className="about-hero">

<img src="/img/car dealer.webp" alt="car dealer" />

<div className="about-overlay"></div>

<div className="about-text">

<h1>About Our Car Dealership</h1>

<p>Trusted Car Marketplace In India</p>

</div>

</div>



{/* ABOUT COMPANY */}

<div className="container about-section">

<div className="row align-items-center">

<div className="col-md-6">

<img
src="/img/Mahindra thar.webp"
className="about-img"
alt="car"
/>

</div>

<div className="col-md-6">

<h2>Who We Are</h2>

<p>
We are one of India's trusted online car marketplaces helping customers
buy their dream cars at the best price. Our platform offers a wide
collection of vehicles from hatchbacks to luxury SUVs.
</p>

<p>
We partner with verified dealers across India to ensure you get
high-quality cars with transparent pricing and reliable service.
</p>

</div>

</div>

</div>



{/* WHY CHOOSE US */}

<div className="why-us">

<div className="container text-center">

<h2>Why Choose Us</h2>

<div className="row mt-4">

<div className="col-md-4">

<div className="why-card">

<h4>🚗 Huge Collection</h4>

<p>500+ cars available from top brands</p>

</div>

</div>

<div className="col-md-4">

<div className="why-card">

<h4>💰 Best Deals</h4>

<p>Affordable pricing and great offers</p>

</div>

</div>

<div className="col-md-4">

<div className="why-card">

<h4>🔒 Trusted Dealers</h4>

<p>100% verified and trusted sellers</p>

</div>

</div>

</div>

</div>

</div>



{/* STATS */}

<div className="stats">

<div className="container">

<div className="row text-center">

<div className="col-md-3">

<h2>500+</h2>
<p>Cars Available</p>

</div>

<div className="col-md-3">

<h2>200+</h2>
<p>Dealers</p>

</div>

<div className="col-md-3">

<h2>10K+</h2>
<p>Happy Customers</p>

</div>

<div className="col-md-3">

<h2>15+</h2>
<p>Brands</p>

</div>

</div>

</div>

</div>

    </>
  );
}

export default About;