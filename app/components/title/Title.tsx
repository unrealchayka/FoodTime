"use client";

import { stagger, useAnimate, useInView } from "motion/react";
import * as motion from "motion/react-client";
import { useEffect } from "react";

import UnderLine from "../underLine/UnderLine";


interface Props {
  title: string;
  text?: string;
  right?: boolean
  className?: string;
}

export default function Title({ title, text, right, className = "" }: Props) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const inView = useInView(scope, { once: true, amount: 0.3 });

  useEffect(() => {
  if (!inView || !scope.current) return;

  const chars = scope.current.querySelectorAll<HTMLSpanElement>("[data-char]");
  if (chars.length === 0) return;

  // Сброс — только если элементы есть
  animate(chars, { opacity: 0, y: 6 }, { duration: 0 });

  const reveal = scope.current.querySelectorAll("[data-reveal]");
  if (reveal.length) {
    animate(reveal, { opacity: 0, y: 10 }, { duration: 0 });
  }

  const underline = scope.current.querySelectorAll("[data-underline]");
  if (underline.length) {
    animate(underline, { opacity: 0, scaleX: 0 }, { duration: 0 });
  }

  animate(
    chars,
    { opacity: 1, y: 0 },
    { duration: 0.01, delay: stagger(0.03, { startDelay: 0.15 }) },
  );

  const typingDuration = 0.15 + chars.length * 0.03;

  if (reveal.length) {
    animate(
      reveal,
      { opacity: 1, y: 0 },
      { duration: 0.35, ease: "easeOut", delay: typingDuration },
    );
  }

  if (underline.length) {
    animate(
      underline,
      { opacity: 1, scaleX: 1 },
      { duration: 0.4, ease: "easeOut", delay: typingDuration },
    );
  }
}, [inView, animate, scope, title, text]);

  return (
    <div ref={scope} className={`${right ? 'flex flex-col items-end w-full' : 'tems-start'} `+className}>
      <h1 className={`mb-2 ${right ? 'md:mr-10 text-end' : 'md:ml-10'} text-(--btn-color) text-xl lg:text-4xl font-bold`}>
        {Array.from(title).map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            data-char
            style={{ display: "inline-block", opacity: 0, y: 6 }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </h1>

      {text && (
        <motion.p
          className={`${right ? 'md:mr-20 text-end' : 'md:ml-20'} text-(--text) font-medium`}
          data-reveal
          style={{ opacity: 0, y: 10 }}
        >
          {text}
        </motion.p>
      )}

      <motion.div
        className={right ? 'md:mr-30 w-full flex justify-end' : 'md:ml-30'}
        data-underline
        style={{ opacity: 0, y: 10}}
      >
        <UnderLine  right={right} />
      </motion.div>
    </div>
  );
}