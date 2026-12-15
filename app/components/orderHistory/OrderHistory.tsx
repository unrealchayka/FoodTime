"use client";
import { motion } from "framer-motion";
import { Clock, CheckCircle2, XCircle, Truck } from "lucide-react";
import { Order, OrderStatus } from "@/app/data/orderHistory";

const statusConfig: Record<OrderStatus, { label: string; icon: any; color: string; bg: string }> = {
  delivered: {
    label: "Доставлен",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  "on-way": {
    label: "В пути",
    icon: Truck,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  cancelled: {
    label: "Отменен",
    icon: XCircle,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 25 },
  },
};

export default function OrderHistory({ orders }: { orders: Order[] }) {
  return (
    <section className="w-full max-w-5xl mx-auto py-5 px-2">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-(--text)">История заказов</h2>
        <p className="text-(--text-muted) text-md md:text-xl mt-2">Все ваши прошлые заказы в одном месте</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-4"
      >
        {orders.map((order) => {
          const StatusIcon = statusConfig[order.status].icon;

          return (
            <motion.div
              key={order.id}
              variants={itemVariants}
              className="bg-(--background-second) border border-white/5 rounded-2xl p-5 md:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-5 border-b border-white/5">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <h3 className="text-md font-bold text-(--text)">{order.id}</h3>
                    <div className={`flex items-center gap-1.5 px-1.5 py-1 rounded-md text-xs font-semibold ${statusConfig[order.status].bg} ${statusConfig[order.status].color}`}>
                      <StatusIcon size={14} />
                      {statusConfig[order.status].label}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-(--text-muted)">
                    <Clock size={14} />
                    {order.date}
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-(--text-muted) mb-1">Итого</p>
                  <p className="text-xl font-bold text-(--btn-color)">
                    $ {order.total.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-(--background) shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-(--text) truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-(--text-muted)">{item.category}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-(--text)">
                        $ {(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-(--text-muted)">
                        {item.quantity} шт.
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="text-sm font-semibold text-(--btn-color) hover:text-(--text) transition-colors"
                >
                  Повторить заказ
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}