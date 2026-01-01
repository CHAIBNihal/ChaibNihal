import Image from "next/image";
import Nav from "./Ui/Nav/nav";
import Banner from "./Ui/banner/Banner";
import MyStack from "./Ui/Technology/MyStack";
import Projects from "./Ui/Projects/Projects";

export default function Home() {
  return (
    <>
    <Banner/>
    <MyStack/>
    <Projects/>
    </>
      
    
  );
}
