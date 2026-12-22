import * as motion from "motion/react-client";
interface Props {
  right?: boolean;
}
export default function UnderLine({ right = false }: Props) {
  return (
    <motion.div
    
      className={`w-[70%] h-1 rounded-full mt-5 
        ${right ? 
          'bg-[linear-gradient(15deg,transparent_0%,var(--btn-color)_100%)]' : 
          'bg-[linear-gradient(15deg,var(--btn-color)_0%,transparent_100%)]'}`
        }
      style={{ originX: 0 }}
    />
  );
}
