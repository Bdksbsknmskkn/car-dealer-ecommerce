function Inventory() {

  const cars = [
    { id: 1, name: 'Tata Nexon', price: 850000, year: 2022, mileage: 10000, fuelType: 'Petrol', description: 'Compact SUV popular in India with good mileage.', image: '/img/Tata Nexon.webp' },

    { id: 2, name: 'Mahindra Scorpio', price: 1300000, year: 2021, mileage: 20000, fuelType: 'Diesel', description: 'Rugged SUV suitable for Indian roads.', image: '/img/mahindra-scorpio-classic-right-front-three-quarter3.avif' },

    { id: 3, name: 'Hyundai Creta', price: 1100000, year: 2023, mileage: 5000, fuelType: 'Petrol', description: 'Stylish SUV with modern features.', image: '/img/Hyundai Creta.webp' },

    { id: 4, name: 'Kia Seltos', price: 1200000, year: 2022, mileage: 8000, fuelType: 'Petrol', description: 'Feature-rich SUV from Kia.', image: '/img/Kia Seltos.webp' },

    { id: 5, name: 'Maruti Suzuki Swift', price: 600000, year: 2021, mileage: 15000, fuelType: 'Petrol', description: 'Hatchback car known for reliability.', image:'/img/564348Swift Background.webp' },
  ];

  return (
    <div className="container mt-5">

      <h1 className="text-center mb-4">Car Inventory</h1>

      <div className="row g-4">

        {cars.map(car => (

          <div key={car.id} className="col-lg-4 col-md-6">

            <div className="inventory-card">

              <img
                src={car.image}
                alt={car.name}
                className="inventory-img"
              />

              <div className="inventory-body">

                <h5>{car.name}</h5>

                <p className="inventory-price">
                  ₹{car.price.toLocaleString()}
                </p>

                <p className="inventory-specs">
                  {car.year} • {car.fuelType} • {car.mileage} km
                </p>

                <p className="inventory-desc">
                  {car.description}
                </p>

                <button className="btn btn-primary w-100">
                  View Details
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Inventory;