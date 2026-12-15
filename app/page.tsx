"use client";
import Header from "./components/header/Header";
import MainMenu from "./components/mainMenu/Menu";
export default function Home() {
  return (
    <div className="container m-auto pl-4 md:pl-30 md:pt-10 pr-4 md:pr-10 py-5 w-full">
      <Header/>
      <MainMenu />
    </div>
  );
}
