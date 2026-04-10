import { CarCard, CustomFilter, Hero, Searchbar } from "@/components";
import Image from "next/image";
import allCars from "@/utils/MOCK_DATA.json";

export default function Home({
  searchParams,
}: {
  searchParams: { manufacturer?: string };
}) {
  const manufacturer = searchParams.manufacturer?.toLowerCase() || "";

  const filteredCars = manufacturer
    ? allCars.filter((car) => car.make?.toLowerCase().includes(manufacturer))
    : allCars;

  const isDataEmpty = !Array.isArray(filteredCars) || filteredCars.length < 1;
  return (
    <main className="overflow-hidden">
      <Hero />
      <div className="mt-12 padding-x padding-y max-width" id="discover">
        <div className="home__text-container">
          <h1 className="text-4xl font-extrabold">Car Catalogue</h1>
          <p>Explore the cars you might like</p>
        </div>
        <div className="home__filters">
          <Searchbar />
          {/* <div className="home__filter-container">
            <CustomFilter title="fuel" />
            <CustomFilter title="year" />
          </div> */}
        </div>
        {!isDataEmpty ? (
          <section>
            <div className="home__cars-wrapped">
              {filteredCars?.slice(0, 7).map((car) => (
                <CarCard car={car} key={car.make} />
              ))}
            </div>
          </section>
        ) : (
          <div className="home__container-error">
            <h2 className="text-black text-xl font-bold">Oops, no results</h2>
          </div>
        )}
      </div>
    </main>
  );
}
