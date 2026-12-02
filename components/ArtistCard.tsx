/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem } from '../types';
import DesignSystemVisual from './DesignSystemVisual';

interface ArtistCardProps {
  project: ProjectItem;
  onClick: () => void;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ project, onClick }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.button
      type="button"
      className="group relative h-[400px] md:h-[500px] w-full overflow-hidden border-b md:border-r border-white/10 bg-[#1a1b3b] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8fbd3]"
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      animate="rest"
      data-hover="true"
      onClick={onClick}
    >
      {/* Visual Background */}
      <div className="absolute inset-0 overflow-hidden">
        {project.visualType === 'specimen' ? (
          <motion.div
            className="h-full w-full will-change-transform"
            variants={{
              rest: { scale: 1, opacity: 0.9 },
              hover: { scale: 1.04, opacity: 1 },
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <DesignSystemVisual />
          </motion.div>
        ) : project.image && !imageError ? (
          <motion.img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover will-change-transform"
            variants={{
              rest: { scale: 1, opacity: 0.72, filter: 'grayscale(35%)' },
              hover: { scale: 1.05, opacity: 0.96, filter: 'grayscale(0%)' },
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#31326f] via-[#28295c] to-[#1a1b3b] flex flex-col items-center justify-center p-6 text-center">
            <Layers className="w-10 h-10 text-[#a8fbd3]/80 mb-3" />
            <span className="font-heading text-lg font-bold text-white/90">
              {project.title}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 group-hover:from-black/80 group-hover:via-[#31326f]/25 transition-colors duration-300" />
      </div>

      {/* Overlay Info */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between pointer-events-none">
        <div className="flex justify-between items-start gap-4">
          <span className="text-xs font-mono text-[#a8fbd3] tracking-wider uppercase tabular-nums">
            {project.year} · {project.category}
          </span>
          <motion.div
            variants={{
              rest: { opacity: 0, x: 12, y: -12 },
              hover: { opacity: 1, x: 0, y: 0 },
            }}
            transition={{ duration: 0.2 }}
            className="bg-white text-black rounded-full p-2 will-change-transform shrink-0"
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.div>
        </div>

        <div>
          <div className="overflow-hidden">
            <motion.h3
              className="font-heading text-2xl md:text-3xl font-bold uppercase text-white leading-tight will-change-transform"
              variants={{
                rest: { y: 0 },
                hover: { y: -4 },
              }}
              transition={{ duration: 0.2 }}
            >
              {project.title}
            </motion.h3>
          </div>
          <motion.p
            className="text-xs md:text-sm font-medium tracking-wider text-[#a8fbd3] mt-2 will-change-transform"
            variants={{
              rest: { opacity: 0.85, y: 4 },
              hover: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.2 }}
          >
            {project.stack.join(' · ')}
          </motion.p>
        </div>
      </div>
    </motion.button>
  );
};

export default ArtistCard;