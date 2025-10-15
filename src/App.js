// src/App.jsx
import { motion } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";



export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-pink-200 flex flex-col items-center justify-center text-center relative overflow-hidden">
      <FloatingHearts />
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold text-pink-600 mb-6 drop-shadow-lg"
      >
        Dear Minh Thư 💖
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="text-lg md:text-xl text-pink-700 px-6 max-w-lg leading-relaxed"
      >
        Hôm nay là 20/10 💐  
        Anh chỉ muốn gửi đến em một điều nhỏ bé —  
        cảm ơn em vì đã luôn đáng yêu, rực rỡ,  
        và khiến thế giới của anh trở nên vui tươi hơn mỗi ngày 🌈
      </motion.p>

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 100 }}
        className="mt-10"
      >
        <a
          href="https://youtu.be/dQw4w9WgXcQ"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-all duration-300"
        >
          Nhấn vào đây nè 💝
        </a>
      </motion.div>
    </div>
  );
}
