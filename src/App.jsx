import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

function App() {
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProfile() {
      try {
        const response = await fetch("/data-json/sajeel.json", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Could not load profile (${response.status}).`);
        }

        setProfile(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") {
          setProfileError(err.message || "Something went wrong while loading the profile.");
        }
      }
    }

    loadProfile();
    return () => controller.abort();
  }, []);

  return (
    <>
      <Navbar name={profile?.name} />
      {profileError ? (
        <p role="alert" className="px-6 py-8 text-center text-red-700">{profileError}</p>
      ) : (
        <Hero profile={profile} />
      )}
      <Skills />
      <Footer profile={profile} />
    </>
  );
}

export default App;
