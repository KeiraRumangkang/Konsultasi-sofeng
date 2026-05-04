import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LecturerProfileScreen() {
  const router = useRouter();
  
  // State untuk kalender dan sesi (contoh statis)
  const [selectedDate, setSelectedDate] = useState(6);
  const [selectedSession, setSelectedSession] = useState('11:00');

  // Array dummy untuk render kalender Oktober (agar kode lebih bersih)
  const calendarDays = [
    { day: 28, isCurrentMonth: false }, { day: 29, isCurrentMonth: false }, { day: 30, isCurrentMonth: false },
    { day: 1, isCurrentMonth: true }, { day: 2, isCurrentMonth: true }, { day: 3, isCurrentMonth: true, isToday: true }, { day: 4, isCurrentMonth: true },
    { day: 5, isCurrentMonth: true }, { day: 6, isCurrentMonth: true }, { day: 7, isCurrentMonth: true }, { day: 8, isCurrentMonth: true },
    { day: 9, isCurrentMonth: true }, { day: 10, isCurrentMonth: true }, { day: 11, isCurrentMonth: true }, { day: 12, isCurrentMonth: true },
    { day: 13, isCurrentMonth: true }, { day: 14, isCurrentMonth: true }, { day: 15, isCurrentMonth: true }, { day: 16, isCurrentMonth: true },
    { day: 17, isCurrentMonth: true }, { day: 18, isCurrentMonth: true },
  ];

  return (
    <ScrollView className="flex-1 bg-slate-100">
      <View className="p-4 md:p-6 pb-12 flex-col gap-6">
        
        {/* Breadcrumbs */}
        <View className="flex-row items-center gap-1 flex-wrap">
          <Text className="text-[10px] font-bold uppercase text-slate-500">Portal</Text>
          <MaterialIcons name="chevron-right" size={14} color="#64748b" />
          <Text className="text-[10px] font-bold uppercase text-slate-500">Dosen</Text>
          <MaterialIcons name="chevron-right" size={14} color="#64748b" />
          <Text className="text-[10px] font-bold uppercase text-blue-950">Profil Dosen</Text>
        </View>

        {/* Profile Hero */}
        <View className="bg-white border border-slate-200 p-5 rounded-md border-t-2 border-t-amber-700 shadow-sm">
          <View className="flex-col md:flex-row gap-5 items-center md:items-start">
            <View className="relative">
              <Image 
                source={{ uri: 'https://i.pravatar.cc/300?img=7' }} 
                className="w-32 h-32 md:w-48 md:h-48 rounded-md border-4 border-slate-100"
              />
              <View className="absolute -bottom-2 -right-2 bg-amber-700 p-1 rounded-full border-2 border-white">
                <MaterialIcons name="verified" size={20} color="white" />
              </View>
            </View>
            
            <View className="flex-1 items-center md:items-start text-center md:text-left mt-2 md:mt-0">
              <Text className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Senior Lecturer</Text>
              <Text className="text-2xl font-bold text-blue-950 mt-1 text-center md:text-left">Prof. Dr. Sarah K. Wijaya</Text>
              <Text className="text-sm text-slate-500 text-center md:text-left mt-1">Department of Artificial Intelligence & Computer Ethics</Text>
              
              {/* Stats Grid */}
              <View className="flex-row flex-wrap justify-between md:justify-start w-full gap-4 border-t border-b border-slate-100 py-3 mt-4">
                <View className="flex-col items-center md:items-start">
                  <Text className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Publications</Text>
                  <Text className="text-lg font-bold text-blue-950">42</Text>
                </View>
                <View className="flex-col items-center md:items-start">
                  <Text className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">H-Index</Text>
                  <Text className="text-lg font-bold text-blue-950">18</Text>
                </View>
                <View className="flex-col items-center md:items-start">
                  <Text className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Students</Text>
                  <Text className="text-lg font-bold text-blue-950">120+</Text>
                </View>
                <View className="flex-col items-center md:items-start">
                  <Text className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Experience</Text>
                  <Text className="text-lg font-bold text-blue-950">15 Yrs</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Info Akademik (Publikasi & Edukasi) */}
        <View className="flex-col gap-6">
          
          {/* Publications Summary */}
          <View className="bg-white border border-slate-200 p-5 rounded-md border-t-2 border-t-amber-700 shadow-sm">
            <View className="flex-row items-center gap-2 mb-4">
              <MaterialIcons name="menu-book" size={20} color="#172554" />
              <Text className="text-lg font-bold text-blue-950">Publications Summary</Text>
            </View>
            <View className="flex-col gap-3">
              <View className="p-3 bg-slate-50 border-l-4 border-amber-700 rounded-r-md">
                <Text className="text-sm font-bold text-blue-950">Neural Ethics: A Framework for Responsible AI in Higher Education</Text>
                <Text className="text-[11px] text-slate-500 mt-1">Journal of Academic Integrity, 2023 • 124 Citations</Text>
              </View>
              <View className="p-3 bg-white border border-slate-200 rounded-md">
                <Text className="text-sm font-bold text-blue-950">Algorithmic Bias in Student Assessment Systems</Text>
                <Text className="text-[11px] text-slate-500 mt-1">Global Tech Review, 2022 • 89 Citations</Text>
              </View>
              <View className="p-3 bg-slate-50 border-l-4 border-amber-700 rounded-r-md">
                <Text className="text-sm font-bold text-blue-950">Machine Learning in Curriculum Design</Text>
                <Text className="text-[11px] text-slate-500 mt-1">Education Science Quarterly, 2021 • 210 Citations</Text>
              </View>
            </View>
            <TouchableOpacity className="mt-4 flex-row items-center gap-1">
              <Text className="text-xs font-bold text-amber-700 uppercase tracking-wider">View All Publications</Text>
              <MaterialIcons name="arrow-forward" size={14} color="#b45309" />
            </TouchableOpacity>
          </View>

          {/* Education Background */}
          <View className="bg-white border border-slate-200 p-5 rounded-md border-t-2 border-t-amber-700 shadow-sm">
            <View className="flex-row items-center gap-2 mb-4">
              <MaterialIcons name="school" size={20} color="#172554" />
              <Text className="text-lg font-bold text-blue-950">Education Background</Text>
            </View>
            <View className="flex-col gap-4">
              <View className="flex-row gap-3">
                <View className="w-1 h-10 bg-slate-200 mt-1 rounded-full" />
                <View>
                  <Text className="text-sm font-bold text-blue-950">Ph.D. in Computer Science</Text>
                  <Text className="text-xs text-slate-500 mt-1">Stanford University, 2012</Text>
                </View>
              </View>
              <View className="flex-row gap-3">
                <View className="w-1 h-10 bg-slate-200 mt-1 rounded-full" />
                <View>
                  <Text className="text-sm font-bold text-blue-950">M.Sc. in Data Ethics</Text>
                  <Text className="text-xs text-slate-500 mt-1">University of Oxford, 2008</Text>
                </View>
              </View>
            </View>
          </View>

        </View>

        {/* Booking System (Kalender & Sesi) */}
        <View className="bg-white border border-slate-200 p-5 rounded-md border-t-2 border-t-amber-700 shadow-sm">
          <View className="flex-row items-center gap-2 mb-4">
            <MaterialIcons name="event-available" size={20} color="#172554" />
            <Text className="text-lg font-bold text-blue-950">Select Date & Time</Text>
          </View>

          {/* Kalender Header */}
          <View className="flex-row justify-between items-center mb-3">
            <Text className="font-bold text-blue-950">October 2023</Text>
            <View className="flex-row gap-2">
              <TouchableOpacity className="p-1 border border-slate-200 rounded">
                <MaterialIcons name="chevron-left" size={20} color="#172554" />
              </TouchableOpacity>
              <TouchableOpacity className="p-1 border border-slate-200 rounded">
                <MaterialIcons name="chevron-right" size={20} color="#172554" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Kalender Hari (S, M, T, W, T, F, S) */}
          <View className="flex-row justify-between mb-2 px-1">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
              <Text key={i} className="text-[11px] font-bold text-slate-400 w-[12%] text-center">{day}</Text>
            ))}
          </View>

          {/* Kalender Grid */}
          <View className="flex-row flex-wrap justify-between mb-4">
            {calendarDays.map((item, index) => {
              const isSelected = selectedDate === item.day && item.isCurrentMonth;
              const isToday = item.isToday;
              
              let bgClass = "bg-transparent";
              let textClass = "text-slate-700";
              
              if (!item.isCurrentMonth) textClass = "text-slate-300";
              if (isToday && !isSelected) { bgClass = "bg-amber-700"; textClass = "text-white font-bold"; }
              if (isSelected) { bgClass = "bg-blue-950"; textClass = "text-white font-bold"; }

              return (
                <TouchableOpacity 
                  key={index}
                  onPress={() => item.isCurrentMonth && setSelectedDate(item.day)}
                  className={`w-[13%] aspect-square items-center justify-center rounded-md mb-1 ${bgClass}`}
                  disabled={!item.isCurrentMonth}
                >
                  <Text className={`text-sm ${textClass}`}>{item.day}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Kalender Legends */}
          <View className="flex-row gap-4 mb-6">
            <View className="flex-row items-center gap-1">
              <View className="w-2 h-2 rounded-full bg-amber-700" />
              <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Today</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <View className="w-2 h-2 rounded-full bg-blue-950" />
              <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Selected</Text>
            </View>
          </View>

          {/* Available Sessions */}
          <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Available Sessions</Text>
          <View className="flex-col gap-2 mb-6">
            
            {/* Slot 09:00 */}
            <TouchableOpacity 
              onPress={() => setSelectedSession('09:00')}
              className={`flex-row items-center justify-between p-4 border rounded-md ${selectedSession === '09:00' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
            >
              <View className="flex-row items-center gap-3">
                <MaterialIcons name={selectedSession === '09:00' ? "radio-button-checked" : "check-circle"} size={20} color={selectedSession === '09:00' ? "#172554" : "#059669"} />
                <Text className="text-sm font-bold text-blue-950">09:00 - 10:00 AM</Text>
              </View>
              <Text className={`text-[10px] font-bold uppercase tracking-wider ${selectedSession === '09:00' ? 'text-blue-950' : 'text-emerald-600'}`}>
                {selectedSession === '09:00' ? 'Selected' : 'Available'}
              </Text>
            </TouchableOpacity>

            {/* Slot 11:00 */}
            <TouchableOpacity 
              onPress={() => setSelectedSession('11:00')}
              className={`flex-row items-center justify-between p-4 border rounded-md ${selectedSession === '11:00' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
            >
              <View className="flex-row items-center gap-3">
                <MaterialIcons name={selectedSession === '11:00' ? "radio-button-checked" : "radio-button-unchecked"} size={20} color="#172554" />
                <Text className="text-sm font-bold text-blue-950">11:00 - 12:00 PM</Text>
              </View>
              <Text className={`text-[10px] font-bold uppercase tracking-wider ${selectedSession === '11:00' ? 'text-blue-950' : 'text-slate-500'}`}>
                {selectedSession === '11:00' ? 'Selected' : 'Available'}
              </Text>
            </TouchableOpacity>

            {/* Slot 14:00 (Booked) */}
            <View className="flex-row items-center justify-between p-4 border border-slate-200 bg-slate-100 rounded-md opacity-60">
              <View className="flex-row items-center gap-3">
                <MaterialIcons name="block" size={20} color="#94a3b8" />
                <Text className="text-sm font-bold text-slate-500">02:00 - 03:00 PM</Text>
              </View>
              <Text className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Booked</Text>
            </View>

          </View>

          {/* Konfirmasi Button */}
          <TouchableOpacity 
            className="bg-blue-950 py-4 rounded-md items-center active:opacity-80 shadow-sm"
            onPress={() => alert(`Lanjut ke konfirmasi untuk tanggal ${selectedDate} jam ${selectedSession}`)}
          >
            <Text className="text-white text-xs font-bold uppercase tracking-widest">Lanjut ke Konfirmasi</Text>
          </TouchableOpacity>
          <Text className="text-[9px] text-center mt-3 text-slate-400 uppercase tracking-widest">
            Note: Appointments must be made 24 hours in advance.
          </Text>

        </View>
      </View>
    </ScrollView>
  );
}