"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";
import Image from "next/image";
import Lenis from "lenis";
import { useTransform, useScroll, motion, MotionValue } from "framer-motion";
import Projects from "@/components/Projects/Projects";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import CardNav, { CardNavItem } from "@/components/CardNav/CardNav";

const images: string[] = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
];

export default function Home() {
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  // const gallery = useRef<HTMLDivElement | null>(null);

  // const { scrollYProgress } = useScroll({
  //   target: gallery,
  //   offset: ["start end", "end start"],
  // });

  // const { height } = dimension;

  // const y = useTransform(scrollYProgress, [0, 1], [0, height * 2]);
  // const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3]);
  // const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25]);
  // const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);

  useEffect(() => {
    const lenis = new Lenis();

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    requestAnimationFrame(raf);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
      lenis.destroy(); // ✅ cleanup Lenis instance
    };
  }, []);

  // return (
  //   <ProjectCard
  //     id="al-meera-hypermarket"
  //     name="Al Meera Hypermarket"
  //     city="Muscat"
  //     year="2024"
  //     type="Commercial"
  //     region="Oman"
  //     images={[
  //       {
  //         src: "/images/1.jpg",
  //         alt: "Al Meera Hypermarket facade",
  //       },
  //       { src: "/images/2.jpg", alt: "Al Meera Interior" },
  //     ]}
  //     onViewGallery={(id) => console.log("Open lightbox for", id)}
  //   />
  // );

  const items: CardNavItem[] = [
    {
      label: "About",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Company", ariaLabel: "About Company", href: "" },
        { label: "Careers", ariaLabel: "About Careers", href: "" },
      ],
    },
    {
      label: "Projects",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Featured", ariaLabel: "Featured Projects", href: "" },
        { label: "Case Studies", ariaLabel: "Project Case Studies", href: "" },
      ],
    },
    {
      label: "Contact",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email us", href: "" },
        { label: "Twitter", ariaLabel: "Twitter", href: "" },
        { label: "LinkedIn", ariaLabel: "LinkedIn", href: "" },
      ],
    },
  ];

  // return (
  //   <CardNav
  //     logo={"/next.svg"}
  //     logoAlt="Company Logo"
  //     items={items}
  //     baseColor="#fff"
  //     menuColor="#000"
  //     buttonBgColor="#111"
  //     buttonTextColor="#fff"
  //     ease="power3.out"
  //   />
  // );

  return <Projects />;

  // return (
  //   <main className={styles.main}>
  //     <div className={styles.spacerAbs}>
  //       <div className="text-center mb-20">
  //         <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black">
  //           Our <span className="text-[#01adff]">Projects</span>
  //         </h2>
  //         <div className="mt-4 flex justify-center">
  //           <div className="w-24 h-0.5 bg-gradient-to-r from-[#01adff] to-transparent"></div>
  //         </div>
  //         <p className="mt-6 text-lg md:text-xl text-white max-w-3xl mx-auto">
  //           Interactive exploration of our facade projects across the GCC and
  //           India. Filter by region or project type and open images in a
  //           high‑resolution lightbox.
  //         </p>
  //       </div>
  //     </div>

  //     <div ref={gallery} className={styles.gallery}>
  //       <Column images={[images[0], images[1], images[2]]} y={y} />
  //       <Column images={[images[3], images[4], images[5]]} y={y2} />
  //       <Column images={[images[6], images[7], images[8]]} y={y3} />
  //       <Column images={[images[9], images[10], images[11]]} y={y4} />
  //     </div>

  //     <div className={styles.spacer}></div>
  //   </main>
  // );
}

interface ColumnProps {
  images: string[];
  y: MotionValue<number>;
}

const Column: React.FC<ColumnProps> = ({ images, y }) => {
  return (
    <motion.div className={styles.column} style={{ y }}>
      {images.map((src, i) => (
        <div key={i} className={styles.imageContainer}>
          <Image
            src={`/images/${src}`}
            alt={`Gallery image ${i + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      ))}
    </motion.div>
  );
};
