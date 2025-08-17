import React, { useState } from "react";
import { CalendarIcon, PlusIcon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Calendar() {
  const [events, setEvents] = useState([
    { id: 1, date: 15, title: "Client Meeting", time: "10:00 AM", type: "meeting" },
    { id: 2, date: 18, title: "Project Deadline", time: "5:00 PM", type: "deadline" },
    { id: 3, date: 22, title: "Team Lunch", time: "12:30 PM", type: "event" },
    { id: 4, date: 25, title: "Review Session", time: "2:00 PM", type: "review" },
  ]);
  
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    type: "meeting"
  });

  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString('default', { month: 'long' });
  const currentYear = currentDate.getFullYear();

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.date && newEvent.time) {
      const event = {
        id: Date.now(),
        ...newEvent,
        date: parseInt(newEvent.date)
      };
      setEvents([...events, event]);
      setNewEvent({ title: "", date: "", time: "", type: "meeting" });
      setShowModal(false);
    }
  };

  // Generate calendar days (simplified)
  const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentDate.getMonth(), 1).getDay();
  
  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="h-24 bg-gray-50"></div>);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = events.filter(event => event.date === day);
    const isToday = day === currentDate.getDate();
    
    calendarDays.push(
      <div 
        key={day} 
        className={`h-24 p-2 border border-gray-200 ${
          isToday ? 'bg-red-50 border-red-300' : 'bg-white'
        }`}
      >
        <div className={`text-sm font-medium ${isToday ? 'text-red-600' : 'text-gray-900'}`}>
          {day}
        </div>
        <div className="mt-1 space-y-1">
          {dayEvents.map(event => (
            <div 
              key={event.id}
              className={`text-xs p-1 rounded truncate ${
                event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
                event.type === 'deadline' ? 'bg-red-100 text-red-800' :
                event.type === 'event' ? 'bg-green-100 text-green-800' :
                'bg-red-100 text-red-800'
              }`}
              title={`${event.title} - ${event.time}`}
            >
              {event.title}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <p className="text-gray-600">{currentMonth} {currentYear}</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          Add Event
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg shadow">
        {/* Calendar Header */}
        <div className="grid grid-cols-7 gap-px bg-gray-200 border-b">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-3 text-center text-sm font-medium text-gray-700 bg-white">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {calendarDays}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
        <div className="space-y-3">
          {events.slice(0, 3).map(event => (
            <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg border">
              <CalendarIcon className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <div className="font-medium text-gray-900">{event.title}</div>
                <div className="text-sm text-gray-500">{event.time}</div>
              </div>
              <div className={`px-2 py-1 text-xs rounded-full ${
                event.type === 'meeting' ? 'bg-blue-100 text-blue-800' :
                event.type === 'deadline' ? 'bg-red-100 text-red-800' :
                event.type === 'event' ? 'bg-green-100 text-green-800' :
                'bg-red-100 text-red-800'
              }`}>
                {event.type}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Event Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md transform transition-all">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Add New Event</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter event title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date (Day of month)
                </label>
                <input
                  type="number"
                  min="1"
                  max={daysInMonth}
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder={`1-${daysInMonth}`}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Type
                </label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                >
                  <option value="meeting">Meeting</option>
                  <option value="deadline">Deadline</option>
                  <option value="event">Event</option>
                  <option value="review">Review</option>
                </select>
              </div>
            </div>
            
            <div className="flex gap-3 mt-8">
              <button
                onClick={handleAddEvent}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
              >
                Add Event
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