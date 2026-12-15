import { CSSProperties, useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function Char({ char, progress, range }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {char}
      </span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wordIdx) => {
        const wordStartIndex = charIndex;
        charIndex += word.length;
        if (wordIdx < words.length - 1) {
          charIndex += 1;
        }

        return (
          <span key={wordIdx}>
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((char, cIdx) => {
                const idx = wordStartIndex + cIdx;
                const start = idx / totalChars;
                const end = (idx + 1) / totalChars;
                return (
                  <Char
                    key={idx}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
