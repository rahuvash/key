// src/components/features/settings/Settings.jsx
import { useState } from 'react';
import PersonalInfo from './PersonalInfo';
import ChangePassword from './ChangePassword';
import {
  UserIcon,
  KeyIcon,
  BuildingStorefrontIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('personal');

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: UserIcon },
    { id: 'password', label: 'Change Password', icon: KeyIcon },
    { id: 'business', label: 'Business Settings', icon: BuildingStorefrontIcon },
    { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheckIcon }
  ];

  return (
    <div className="max-w-6xl mx-auto ">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
        <p className="text-gray-600 mt-2">Manage your account settings and preferences</p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="border-b">
          <nav className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-4 text-sm font-medium ${
                  activeTab === tab.id
                    ? 'border-b-2 border-[#b98f76] text-[#b98f76]'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'personal' && <PersonalInfo />}
          {activeTab === 'password' && <ChangePassword />}
          {activeTab === 'business' && (
            <div className="text-center py-12">
              <BuildingStorefrontIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Business Settings</h3>
              <p className="text-gray-600">Business settings will be available soon.</p>
            </div>
          )}
          {activeTab === 'privacy' && (
            <div className="text-center py-12">
              <ShieldCheckIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Privacy Policy</h3>
              <p className="text-gray-600">Privacy policy information will be available soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;