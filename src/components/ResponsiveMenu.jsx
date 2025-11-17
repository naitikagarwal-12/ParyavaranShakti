import { motion, AnimatePresence } from "framer-motion";
import { NavbarMenu } from "./NavbarMenu";

const ResponsiveMenu = ({ open }) => {
  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.4 }}
          className="absolute top-20 left-0 w-full h-screen z-20"
        >
          <div className="text-xl font-semibold uppercase  bg-[#004D40] md:rounded-xl py-6 mt-4 shadow-xl">
            <ul className="flex flex-col justify-center items-center gap-6">
              {NavbarMenu.map((menu) => {
                return (
                  <li key={menu.id} className="px-2 py-1 hover:bg-yellow-100 rounded-xl hover:text-green-900">
                    <a href={menu.link}>{menu.title}</a>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
