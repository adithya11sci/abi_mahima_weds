import { motion } from 'framer-motion';
import { wedding } from '../../config/wedding';
import { cn } from '../../lib/utils';

/** Animated wedding crest: a self-drawing gold ring with interlaced initials. */
export function Monogram({ className, light = true }: { className?: string; light?: boolean }) {
  const { left, right } = wedding.monogram;
  const stroke = light ? '#DEC08A' : '#B88F4E';
  return (
    <motion.div
      className={cn('relative aspect-square', className)}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      role="img"
      aria-label={`${wedding.bride.shortName} and ${wedding.groom.shortName} monogram`}
    >
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <motion.circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke={stroke}
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="100"
          cy="100"
          r="84"
          fill="none"
          stroke={stroke}
          strokeWidth="0.6"
          strokeDasharray="2 5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.4 }}
        />
        {[0, 90, 180, 270].map((deg) => (
          <motion.path
            key={deg}
            d="M100 2 l5 6 -5 6 -5 -6z"
            fill={stroke}
            transform={`rotate(${deg} 100 100)`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 + deg / 400 }}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          className={cn('font-display text-[2.6em] font-medium italic', light ? 'text-gold-200' : 'text-wine-700')}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          {left}
        </motion.span>
        <motion.span
          className={cn('mx-[0.12em] font-script text-[1.6em]', light ? 'text-gold-300' : 'text-gold-500')}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          &amp;
        </motion.span>
        <motion.span
          className={cn('font-display text-[2.6em] font-medium italic', light ? 'text-gold-200' : 'text-wine-700')}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          {right}
        </motion.span>
      </div>
    </motion.div>
  );
}
