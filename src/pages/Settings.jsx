import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaMoon, FaSun, FaBell, FaEnvelope, FaGlobe, 
  FaPalette, FaCheck, FaUserCog, FaDatabase,
  FaShieldAlt, FaLanguage, FaSave
} from 'react-icons/fa';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    theme: 'dark',
    notifications: {
      email: true,
      push: true,
      sms: false,
      employeeUpdates: true,
      departmentUpdates: false,
    },
    language: 'en',
    timezone: 'UTC',
    security: {
      twoFactorAuth: false,
      sessionTimeout: 30,
    },
    display: {
      compactMode: false,
      showAvatars: true,
    },
  });

  const handleThemeChange = (theme) => {
    setSettings({ ...settings, theme });
    document.documentElement.classList.toggle('dark', theme === 'dark');
    toast.success(`Theme changed to ${theme}`);
  };

  const handleNotificationToggle = (key) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: !settings.notifications[key],
      },
    });
    toast.success(`Notification setting updated`);
  };

  const themes = [
    { id: 'light', label: 'Light', icon: FaSun, color: 'bg-white text-gray-900' },
    { id: 'dark', label: 'Dark', icon: FaMoon, color: 'bg-secondary-900 text-white' },
    { id: 'blue', label: 'Blue', icon: FaPalette, color: 'bg-blue-600 text-white' },
    { id: 'green', label: 'Green', icon: FaPalette, color: 'bg-green-600 text-white' },
  ];

  const notificationSettings = [
    { key: 'email', label: 'Email Notifications', icon: FaEnvelope },
    { key: 'push', label: 'Push Notifications', icon: FaBell },
    { key: 'sms', label: 'SMS Notifications', icon: FaEnvelope },
    { key: 'employeeUpdates', label: 'Employee Updates', icon: FaUserCog },
    { key: 'departmentUpdates', label: 'Department Updates', icon: FaDatabase },
  ];

  const handleSaveAll = () => {
    toast.success('All settings saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Customize your application preferences</p>
      </div>

      {/* Theme Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <FaPalette className="mr-2 w-5 h-5" />
          Theme Preferences
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeChange(theme.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                settings.theme === theme.id
                  ? 'border-primary-500 shadow-lg'
                  : 'border-gray-200 dark:border-secondary-700 hover:border-gray-300 dark:hover:border-secondary-600'
              }`}
            >
              <div className={`${theme.color} p-4 rounded-lg flex flex-col items-center space-y-2`}>
                <theme.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{theme.label}</span>
                {settings.theme === theme.id && (
                  <FaCheck className="w-4 h-4 text-green-400" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <FaBell className="mr-2 w-5 h-5" />
          Notification Preferences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notificationSettings.map((setting) => (
            <div key={setting.key} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
              <div className="flex items-center space-x-3">
                <setting.icon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                <span className="text-gray-700 dark:text-gray-300">{setting.label}</span>
              </div>
              <button
                onClick={() => handleNotificationToggle(setting.key)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.notifications[setting.key]
                    ? 'bg-primary-600'
                    : 'bg-gray-300 dark:bg-secondary-600'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.notifications[setting.key] ? 'transform translate-x-6' : ''
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Language & Timezone */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <FaLanguage className="mr-2 w-5 h-5" />
          Language & Region
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Language
            </label>
            <select className="input-field">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="zh">Chinese</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Timezone
            </label>
            <select className="input-field">
              <option value="UTC">UTC</option>
              <option value="EST">Eastern Time</option>
              <option value="CST">Central Time</option>
              <option value="MST">Mountain Time</option>
              <option value="PST">Pacific Time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Security Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <FaShieldAlt className="mr-2 w-5 h-5" />
          Security
        </h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300">Two-Factor Authentication</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security</p>
            </div>
            <button
              onClick={() => {
                setSettings({
                  ...settings,
                  security: {
                    ...settings.security,
                    twoFactorAuth: !settings.security.twoFactorAuth,
                  },
                });
                toast.success('2FA setting updated');
              }}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.security.twoFactorAuth
                  ? 'bg-primary-600'
                  : 'bg-gray-300 dark:bg-secondary-600'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.security.twoFactorAuth ? 'transform translate-x-6' : ''
                }`}
              />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Session Timeout (minutes)
            </label>
            <input
              type="number"
              value={settings.security.sessionTimeout}
              onChange={(e) => {
                setSettings({
                  ...settings,
                  security: {
                    ...settings.security,
                    sessionTimeout: parseInt(e.target.value),
                  },
                });
              }}
              className="input-field w-32"
              min="5"
              max="120"
            />
          </div>
        </div>
      </div>

      {/* Display Settings */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <FaGlobe className="mr-2 w-5 h-5" />
          Display Settings
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300">Compact Mode</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Reduce spacing for more content</p>
            </div>
            <button
              onClick={() => {
                setSettings({
                  ...settings,
                  display: {
                    ...settings.display,
                    compactMode: !settings.display.compactMode,
                  },
                });
                toast.success('Display setting updated');
              }}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.display.compactMode
                  ? 'bg-primary-600'
                  : 'bg-gray-300 dark:bg-secondary-600'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.display.compactMode ? 'transform translate-x-6' : ''
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-secondary-700/50 transition-colors">
            <div>
              <p className="font-medium text-gray-700 dark:text-gray-300">Show Avatars</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Display user avatars throughout the app</p>
            </div>
            <button
              onClick={() => {
                setSettings({
                  ...settings,
                  display: {
                    ...settings.display,
                    showAvatars: !settings.display.showAvatars,
                  },
                });
                toast.success('Display setting updated');
              }}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                settings.display.showAvatars
                  ? 'bg-primary-600'
                  : 'bg-gray-300 dark:bg-secondary-600'
              }`}
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  settings.display.showAvatars ? 'transform translate-x-6' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSaveAll}
          className="btn-primary flex items-center space-x-2"
        >
          <FaSave className="w-4 h-4" />
          <span>Save All Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;