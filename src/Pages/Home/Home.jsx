import Hero from "../../Components/Hero/Hero";
import Work from "../../Components/Work/Work";
import Profile from "./Profile";
import Service from "./Service";
import Testimonials from "../../Components/Testimonials/Testimonials";
import LetsBuild from "../../Components/LetsBuild/LetsBuild";

export default function Home() {
  return (
    <>
      <Hero />
      <Profile />
      <Service />
      <Work />
      <LetsBuild />
      <Testimonials />
    </>
  );
}
