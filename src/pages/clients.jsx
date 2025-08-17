import React, { useState } from "react";
import { 
  MagnifyingGlassIcon, 
  PhoneIcon, 
  MapPinIcon, 
  EllipsisVerticalIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
  UserIcon,
  EnvelopeIcon,
  CalendarIcon,
  PlusIcon
} from "@heroicons/react/24/outline";

export default function Clients() {
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [showClientList, setShowClientList] = useState(false);
  const [newClient, setNewClient] = useState({
    companyName: "",
    managerName: "",
    department: "Development",
    email: "",
    primaryPhone: "",
    secondaryPhone: "",
    joinDate: "",
    address: ""
  });

  const clients = [
    {
      id: 1,
      company: "Acme Corporation",
      email: "john@acme.com",
      phone: "+1 555-123-4567",
      manager: "John Smith",
      location: "New York, USA",
      status: "active",
      contractStart: "2023-01-15",
      contractEnd: "2024-01-14",
      totalAmount: 120000,
      contractAmount: 100000,
      paidAmount: 75000,
      installments: { paid: 3, total: 4 },
      avatar: "Acm"
    },
    {
      id: 2,
      company: "Tech Solutions Inc.",
      email: "sarah@techsolutions.com",
      phone: "+1 555-987-6543",
      manager: "Sarah Johnson",
      location: "Los Angeles, USA",
      status: "active",
      contractStart: "2023-03-10",
      contractEnd: "2024-03-09",
      totalAmount: 85000,
      contractAmount: 75000,
      paidAmount: 50000,
      installments: { paid: 2, total: 3 },
      avatar: "Tech"
    },
    {
      id: 3,
      company: "Green Foods Market",
      email: "michael@greenfoods.com",
      phone: "+1 555-234-5678",
      manager: "Michael Brown",
      location: "Chicago, USA",
      status: "active",
      contractStart: "2023-02-20",
      contractEnd: "2024-02-19",
      totalAmount: 95000,
      contractAmount: 85000,
      paidAmount: 85000,
      installments: { paid: 4, total: 4 },
      avatar: "Gre"
    },
    {
      id: 4,
      company: "BuildRight Construction",
      email: "emily@buildright.com",
      phone: "+1 555-345-6789",
      manager: "Emily Davis",
      location: "Houston, USA",
      status: "active",
      contractStart: "2023-04-05",
      contractEnd: "2024-04-04",
      totalAmount: 150000,
      contractAmount: 120000,
      paidAmount: 60000,
      installments: { paid: 2, total: 5 },
      avatar: "Bui"
    }
  ];

  const tabs = [
    { id: "all", name: "All Clients" },
    { id: "today", name: "Today's Entries" },
    { id: "inactive", name: "Inactive Clients" },
    { id: "call", name: "Call History" }
  ];

  const handleAddClient = () => {
    if (newClient.companyName && newClient.email) {
      const client = {
        id: Date.now(),
        company: newClient.companyName,
        email: newClient.email,
        phone: newClient.primaryPhone,
        manager: newClient.managerName,
        location: newClient.address,
        status: "active",
        contractStart: newClient.joinDate,
        contractEnd: "",
        totalAmount: 0,
        contractAmount: 0,
        paidAmount: 0,
        installments: { paid: 0, total: 0 },
        avatar: newClient.companyName.substring(0, 3)
      };
      console.log("New client:", client);
      setNewClient({
        companyName: "",
        managerName: "",
        department: "Development",
        email: "",
        primaryPhone: "",
        secondaryPhone: "",
        joinDate: "",
        address: ""
      });
      setShowModal(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressPercentage = (paid, total) => {
    return Math.round((paid / total) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-red-600">Client Management</h1>
          <p className="text-gray-600">Overview of all corporate clients</p>
        </div>
        <button 
          onClick={() => setShowClientList(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          Add Client
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Client Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sales Team
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contract Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amounts
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Progress
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {clients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">{client.avatar}</span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{client.company}</div>
                        <div className="text-sm text-gray-500">{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{client.manager}</div>
                      <div className="text-sm text-gray-500">{client.phone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    -
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>Start: {client.contractStart}</div>
                      <div>End: {client.contractEnd}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>Total: {formatCurrency(client.totalAmount)}</div>
                      <div>Contract: {formatCurrency(client.contractAmount)}</div>
                      <div>Paid: {formatCurrency(client.paidAmount)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          {getProgressPercentage(client.paidAmount, client.contractAmount)}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${getProgressPercentage(client.paidAmount, client.contractAmount)}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {client.installments.paid} of {client.installments.total} installments paid
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <EllipsisVerticalIcon className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center">
        <nav className="flex items-center space-x-2">
          <button className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50">
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md">
            1
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 rounded-md">
            2
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 rounded-md">
            3
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </nav>
      </div>

      {/* Client List Modal */}
      {showClientList && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-4xl transform transition-all max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Select Client from Database</h3>
              <button 
                onClick={() => setShowClientList(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {clients.map((client) => (
                <div 
                  key={client.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => {
                    setNewClient({
                      companyName: client.company,
                      managerName: client.manager,
                      department: "Development",
                      email: client.email,
                      primaryPhone: client.phone,
                      secondaryPhone: "",
                      joinDate: client.contractStart,
                      address: client.location
                    });
                    setShowClientList(false);
                    setShowModal(true);
                  }}
                >
                  <div className="flex items-center mb-3">
                    <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
                      <span className="text-xs font-medium text-gray-700">{client.avatar}</span>
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{client.company}</div>
                      <div className="text-sm text-gray-500">{client.manager}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <div>{client.email}</div>
                    <div>{client.phone}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      Contract: {formatCurrency(client.contractAmount)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4">
              <button
                onClick={() => {
                  setShowClientList(false);
                  setShowModal(true);
                }}
                className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Create New Client Instead
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl transform transition-all max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Add New Client</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-8">
              {/* CLIENT INFORMATION Section */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">CLIENT INFORMATION</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={newClient.companyName}
                        onChange={(e) => setNewClient({...newClient, companyName: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Company Name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Manager Name
                    </label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={newClient.managerName}
                        onChange={(e) => setNewClient({...newClient, managerName: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Manager Name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Department
                    </label>
                    <select
                      value={newClient.department}
                      onChange={(e) => setNewClient({...newClient, department: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    >
                      <option value="Development">Development</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Sales">Sales</option>
                      <option value="HR">HR</option>
                      <option value="Finance">Finance</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* CONTACT INFORMATION Section */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">CONTACT INFORMATION</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email address
                    </label>
                    <div className="relative">
                      <EnvelopeIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        value={newClient.email}
                        onChange={(e) => setNewClient({...newClient, email: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Client@company.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Phone
                    </label>
                    <div className="relative">
                      <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={newClient.primaryPhone}
                        onChange={(e) => setNewClient({...newClient, primaryPhone: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Secondary Phone
                    </label>
                    <div className="relative">
                      <PhoneIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        value={newClient.secondaryPhone}
                        onChange={(e) => setNewClient({...newClient, secondaryPhone: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="+1 (555) 987-6543"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Join Date
                    </label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="date"
                        value={newClient.joinDate}
                        onChange={(e) => setNewClient({...newClient, joinDate: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <div className="relative">
                      <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={newClient.address}
                        onChange={(e) => setNewClient({...newClient, address: e.target.value})}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        placeholder="Street, City, Country"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-8">
              <button
                onClick={handleAddClient}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Add Client
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 