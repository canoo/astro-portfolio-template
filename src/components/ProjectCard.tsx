import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Tooltip,
  Dialog,
  DialogBody,
  Carousel,
} from "@material-tailwind/react";
import type { Project } from '../lib/projects';
import { TechIcon } from "./TechIcon";
import { siGumroad } from 'simple-icons';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [open, setOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const handleOpen = () => setOpen(!open);

  return (
    <>
      <Card className="w-full shadow-lg mt-6 cursor-pointer" onClick={handleOpen}>
        <CardHeader floated={false} color="blue-gray" className="relative">
          <div className="relative w-full aspect-video overflow-hidden rounded-md" aria-busy={!imageLoaded}>
            {!imageLoaded && (
              <div className="h-full w-full animate-pulse bg-gray-200 dark:bg-gray-700" />
            )}
            <img
              src={project.mainImage}
              alt={`${project.title} thumbnail`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              className={`h-full w-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
          </div>
          <div className="to-bg-black-10 absolute inset-0 h-full w-full bg-gradient-to-tr from-transparent via-transparent to-black/60 " />
        </CardHeader>
        <CardBody>
          <div className="mb-3 flex items-center justify-between">
            <Typography variant="h5" color="blue-gray" className="font-medium dark:text-white">
              {project.title}
            </Typography>
            <Typography
              color="blue-gray"
              className="flex items-center gap-1.5 font-normal dark:text-white/80"
            >
              {project.category}
            </Typography>
          </div>
          <Typography color="gray" className="dark:text-gray-400">
            {project.description}
          </Typography>
          <div className="group mt-4 inline-flex flex-wrap items-center gap-3">
            {project.techStack.map((tech) => (
              <Tooltip key={tech} content={tech}>
                <span className="cursor-pointer rounded-full border border-gray-900/5 bg-gray-900/5 p-3 text-gray-900 transition-colors hover:border-gray-900/10 hover:bg-gray-900/10 hover:!opacity-100 group-hover:opacity-70 dark:border-white/20 dark:bg-white/20 dark:text-white">
                  <TechIcon tech={tech} />
                </span>
              </Tooltip>
            ))}
          </div>
        </CardBody>
        <CardFooter className="pt-3 flex flex-col gap-2">
          {project.link && (
            <Button as="a" href={project.link} target="_blank" size="lg" fullWidth={true}>
              Visit Site
            </Button>
          )}
          {project.gumroadLink && (
            <Button 
              as="a" 
              href={project.gumroadLink} 
              target="_blank" 
              size="lg" 
              fullWidth={true}
              className="bg-pink-500 hover:bg-pink-600 flex items-center justify-center gap-2"
            >
              <svg role="img" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d={siGumroad.path} />
              </svg>
              Get Template
            </Button>
          )}
        </CardFooter>
      </Card>

      <Dialog size="xl" open={open} handler={handleOpen} className="max-w-screen-lg w-[95vw] bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md">
        <DialogBody className="p-0">
          <Carousel loop={true} autoplay={true} className="rounded-xl max-h-[50vh] md:max-h-[70vh] lg:max-h-[80vh]">
            {project.galleryImages.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`${project.title} gallery image ${index + 1}`}
                loading="lazy"
                className="max-h-[50vh] md:max-h-[70vh] lg:max-h-[80vh] w-auto max-w-full object-contain mx-auto"
              />
            ))}
          </Carousel>
        </DialogBody>
      </Dialog>
    </>
  );
}