import React, { useEffect, useState, useRef } from 'react';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  maxIterations?: number;
  revealDelay?: number;
}

const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

const DecryptedText: React.FC<DecryptedTextProps> = ({ 
  text, 
  className = "", 
  speed = 30, 
  maxIterations = 10,
  revealDelay = 0
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    let iteration = 0;
    
    const startAnimation = () => {
        setIsAnimating(true);
        // @ts-ignore
        intervalRef.current = window.setInterval(() => {
        setDisplayText(prev => 
            text
            .split("")
            .map((letter, index) => {
                if (index < iteration) {
                return text[index];
                }
                return characters[Math.floor(Math.random() * characters.length)];
            })
            .join("")
        );

        if (iteration >= text.length) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsAnimating(false);
        }

        iteration += 1 / 3;
        }, speed);
    };

    const timeout = setTimeout(startAnimation, revealDelay);

    return () => {
        clearTimeout(timeout);
        if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [text, speed, revealDelay]);

  return (
    <span className={className}>
      {displayText}
    </span>
  );
};

export default DecryptedText;