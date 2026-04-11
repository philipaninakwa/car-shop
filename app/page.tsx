import { CarCard, CustomFilter, Hero, Searchbar } from "@/components";
import Image from "next/image";
import allCars from "@/utils/MOCK_DATA.json";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ manufacturer?: string }>;
}) {
  const { manufacturer } = await searchParams;
  const manufacturerLower = manufacturer?.toLowerCase() || "";

  const filteredCars = manufacturerLower
    ? allCars.filter((car) => car.make?.toLowerCase().includes(manufacturerLower))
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
        </div>
        {!isDataEmpty ? (
          <section key={manufacturer}>
            <div className="home__cars-wrapper">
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
