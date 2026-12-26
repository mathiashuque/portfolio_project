import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import OrangeFrame from "@/components/OrangeFrame";

type DragBadgeProps = {
  dragKey: number;
  constraintsRef: React.RefObject<HTMLDivElement | null>;
};

export default function DragBadge({ dragKey, constraintsRef }: DragBadgeProps) {
  const t = useTranslations("Home");

  return (
    // give it a bit more room so centering looks natural
    <div className="relative h-16 w-full">
      <motion.div
        key={dragKey}
        className="
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          z-40 cursor-grab active:cursor-grabbing
        "
        drag
        dragConstraints={constraintsRef}
        dragMomentum
        dragElastic={0.1}
        whileDrag={{ scale: 1.02 }}
        style={{ touchAction: "none" }}
        initial={{ x: 0, y: 0 }}
      >
        <OrangeFrame className="animate-fade-down animate-duration-1000 bg-bg px-6 py-3 text-base font-medium sm:px-5 sm:text-lg">
          {t("badge")}
        </OrangeFrame>
      </motion.div>
    </div>
  );
}
