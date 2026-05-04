import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-slate-50 justify-center px-6">
      
      {/* Icon & Title */}
      <View className="items-center mb-8">
        <View className="w-24 h-24 bg-emerald-100 rounded-full items-center justify-center mb-6">
          <MaterialIcons name="check-circle" size={64} color="#10b981" />
        </View>
        <Text className="text-3xl font-bold text-blue-950 mb-3 text-center tracking-tight">
          Pengajuan Berhasil!
        </Text>
        <Text className="text-sm text-slate-600 text-center leading-relaxed px-4">
          Jadwal bimbingan Anda telah berhasil diajukan dan sedang menunggu persetujuan dari dosen pembimbing.
        </Text>
      </View>

      {/* Ringkasan Singkat */}
      <View className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mb-8 relative overflow-hidden">
        {/* Aksen Garis Hijau di Kiri */}
        <View className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
        
        <Text className="text-[10px] font-bold text-slate-500 mb-4 tracking-widest uppercase ml-1">
          RINGKASAN PENGAJUAN
        </Text>

        <View className="flex-col gap-3 ml-1">
          <View className="flex-row items-center gap-3">
            <MaterialIcons name="person" size={18} color="#64748b" />
            <Text className="text-sm text-slate-700 font-bold">Dr. Aris Setiawan, M.T.</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <MaterialIcons name="calendar-today" size={18} color="#64748b" />
            <Text className="text-sm text-slate-700">Senin, 14 Oktober 2024</Text>
          </View>
          <View className="flex-row items-center gap-3">
            <MaterialIcons name="schedule" size={18} color="#64748b" />
            <Text className="text-sm text-slate-700">10:00 - 11:30 WIB</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="flex-col gap-3">
        <TouchableOpacity 
          className="bg-blue-950 py-4 rounded-lg flex-row justify-center items-center gap-2 active:opacity-80 shadow-sm"
          onPress={() => {
            // Arahkan kembali ke halaman utama (Home / Dashboard)
            // Sesuaikan path '/' dengan route dashboard Anda
            router.push('/'); 
          }}
        >
          <Text className="text-white text-sm font-bold tracking-wider">KEMBALI KE BERANDA</Text>
          <MaterialIcons name="home" size={18} color="#ffffff" />
        </TouchableOpacity>

        <TouchableOpacity 
          className="py-4 border border-slate-200 rounded-lg justify-center items-center active:bg-slate-100 bg-white"
          onPress={() => console.log("Arahkan ke daftar jadwal / riwayat bimbingan")}
        >
          <Text className="text-blue-950 text-sm font-bold tracking-wider">LIHAT STATUS PENGAJUAN</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}