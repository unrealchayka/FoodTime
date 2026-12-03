"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Palette,
  Bell,
  Globe,
  ShieldCheck,
  Check,
  Monitor,
  Smartphone,
  Mail,
  Lock,
  ChevronRight,
} from "lucide-react";
import { useTheme, themes, ThemeName } from "@/app/state/Theme";
import { SettingsTab, SettingsState } from "@/app/data/settings";

const tabs = [
  { id: "appearance", label: "Внешний вид", icon: Palette },
  { id: "notifications", label: "Уведомления", icon: Bell },
  { id: "language", label: "Язык и регион", icon: Globe },
  { id: "security", label: "Безопасность", icon: ShieldCheck },
] as const;

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("appearance");
  const [settings, setSettings] = useState<SettingsState>({
    theme: "midnight",
    language: "ru",
    currency: "RUB",
    emailNotifications: true,
    pushNotifications: true,
    orderUpdates: true,
    twoFactor: false,
  });

  const update = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <section className="w-full py-10">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-(--text)">Настройки</h2>
        <p className="text-(--text-muted) mt-2">Управляйте внешним видом, уведомлениями и безопасностью</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <nav className="w-full md:w-64 shrink-0">
          <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-(--background)"
                      : "text-(--text-muted) hover:text-(--text) hover:bg-white/5"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab"
                      className="absolute inset-0 bg-(--btn-color) rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon size={18} className="shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex-1 min-w-0 bg-(--background-second) border border-white/5 rounded-2xl p-6 min-h-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "appearance" && <AppearanceTab />}
              {activeTab === "notifications" && (
                <NotificationsTab settings={settings} update={update} />
              )}
              {activeTab === "language" && (
                <LanguageTab settings={settings} update={update} />
              )}
              {activeTab === "security" && (
                <SecurityTab settings={settings} update={update} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function AppearanceTab() {
  const theme = useTheme((s) => s.theme);
  const setTheme = useTheme((s) => s.setTheme);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-(--text) mb-1">Тема оформления</h3>
        <p className="text-sm text-(--text-muted) mb-4">
          Выберите цветовую схему интерфейса
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  xl:grid-cols-4 gap-3">
        {(Object.values(themes) as (typeof themes)[ThemeName][]).map((t) => {
          const isActive = theme === t.name;
          return (
            <button
              key={t.name}
              onClick={() => setTheme(t.name)}
              className={`relative p-3 rounded-xl border-2 text-left transition-all ${
                isActive
                  ? "border-(--btn-color)"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div
                className="w-full h-16 rounded-lg mb-2 flex items-center justify-center overflow-hidden"
                style={{ background: t.colors.background }}
              >
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ background: t.colors.btnColor }}
                />
                <div
                  className="w-8 h-8 rounded-full -ml-2"
                  style={{ background: t.colors.backgroundSecond }}
                />
              </div>
              <p className="text-sm font-medium text-(--text)">{t.label}</p>
              <p className="text-xs text-(--text-muted) capitalize">{t.mode}</p>

              {isActive && (
                <motion.div
                  layoutId="active-theme"
                  className="absolute top-2 right-2 w-5 h-5 rounded-full bg-(--btn-color) flex items-center justify-center"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  <Check size={12} className="text-(--background)" />
                </motion.div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function NotificationsTab({
  settings,
  update,
}: {
  settings: SettingsState;
  update: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}) {
  const items = [
    {
      key: "emailNotifications" as const,
      icon: Mail,
      title: "Email-уведомления",
      description: "Получать новости и акции на почту",
    },
    {
      key: "pushNotifications" as const,
      icon: Smartphone,
      title: "Push-уведомления",
      description: "Уведомления в браузере о новых событиях",
    },
    {
      key: "orderUpdates" as const,
      icon: Monitor,
      title: "Статусы заказов",
      description: "Сообщать о смене статуса доставки",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-(--text) mb-1">Уведомления</h3>
        <p className="text-sm text-(--text-muted) mb-4">
          Настройте, какие уведомления вы хотите получать
        </p>
      </div>

      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.key}
              className="flex items-center gap-4 p-4 rounded-xl bg-(--background) border border-white/5"
            >
              <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-(--btn-color) shrink-0">
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-(--text)">{item.title}</p>
                <p className="text-xs text-(--text-muted)">{item.description}</p>
              </div>
              <Toggle
                checked={settings[item.key]}
                onChange={(v) => update(item.key, v)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LanguageTab({
  settings,
  update,
}: {
  settings: SettingsState;
  update: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-(--text) mb-1">Язык и регион</h3>
        <p className="text-sm text-(--text-muted) mb-4">
          Выберите предпочтительный язык и валюту
        </p>
      </div>

      <div className="space-y-4">
        <SelectField
          label="Язык интерфейса"
          value={settings.language}
          onChange={(v) => update("language", v)}
          options={[
            { value: "ru", label: "Русский" },
            { value: "en", label: "English" },
            { value: "es", label: "Español" },
          ]}
        />
        <SelectField
          label="Валюта"
          value={settings.currency}
          onChange={(v) => update("currency", v)}
          options={[
            { value: "RUB", label: "Российский рубль (₽)" },
            { value: "USD", label: "Доллар США ($)" },
            { value: "EUR", label: "Евро (€)" },
          ]}
        />
      </div>
    </div>
  );
}

function SecurityTab({
  settings,
  update,
}: {
  settings: SettingsState;
  update: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-(--text) mb-1">Безопасность</h3>
        <p className="text-sm text-(--text-muted) mb-4">
          Защитите аккаунт и управляйте доступом
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-4 p-4 rounded-xl bg-(--background) border border-white/5">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-(--btn-color) shrink-0">
            <Lock size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-(--text)">Двухфакторная аутентификация</p>
            <p className="text-xs text-(--text-muted)">Дополнительная защита при входе</p>
          </div>
          <Toggle
            checked={settings.twoFactor}
            onChange={(v) => update("twoFactor", v)}
          />
        </div>

        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-(--background) border border-white/5 hover:border-white/20 transition-colors text-left">
          <div>
            <p className="text-sm font-medium text-(--text)">Сменить пароль</p>
            <p className="text-xs text-(--text-muted)">Обновите пароль для входа</p>
          </div>
          <ChevronRight size={18} className="text-(--text-muted)" />
        </button>

        <button className="w-full flex items-center justify-between p-4 rounded-xl bg-(--background) border border-white/5 hover:border-white/20 transition-colors text-left">
          <div>
            <p className="text-sm font-medium text-(--text)">Активные сессии</p>
            <p className="text-xs text-(--text-muted)">Просмотр устройств, где выполнен вход</p>
          </div>
          <ChevronRight size={18} className="text-(--text-muted)" />
        </button>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
        checked ? "bg-(--btn-color)" : "bg-white/10"
      }`}
      role="switch"
      aria-checked={checked}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm"
        style={{ x: checked ? 20 : 0 }}
      />
    </button>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-(--text) mb-2">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 px-4 rounded-xl bg-(--background) border border-white/10 text-(--text) outline-none focus:border-(--btn-color) transition-colors cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}