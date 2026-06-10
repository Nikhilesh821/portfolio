"use client";
import { motion } from "framer-motion";
import React from "react";
import Link from "next/link"
import { Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image"
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="container mx-auto px-4 pt-32 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-3">
            hi , I'm <span className="text-primary">Nikhilesh sahu</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            {" "}
            Fullstack Developer crafting web experiences{" "}
          </p>
          <div className="flex gap-4">
            <Button variant={"default"} className="gap-2">
              <Mail className="w-4 h-4" />
              Contact Me
            </Button>
            <Link href="https://github.com/Nikhilesh821" target="_blank">
              <Button variant={"outline"} className="gap-2">
                <FaGithub className="w-4 h-4" />
                View Github
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className = "flex justify-center"
          >
            <Image 
            src={"/hero.svg"}
            alt = "Developer Illustration" 
            width={500}
            height={500}
            priority />

        </motion.div>
      </div>
    </section>
  );
};

export default Hero; 
