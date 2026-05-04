import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ConfirmationScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 pb-12">
        
        {/* Breadcrumbs & Header */}
        <View className="mb-6">
          <View className="flex-row items-center gap-1 mb-2">
            <Text className="text-xs font-bold text-slate-500 uppercase">BIMBINGAN</Text>
            <MaterialIcons name="chevron-right" size={16} color="#64748b" />
            <Text className="text-xs font-bold text-blue-950 uppercase">KONFIRMASI</Text>
          </View>
          <Text className="text-3xl font-bold text-blue-950 mb-2 tracking-tight">
            Konfirmasi Bimbingan
          </Text>
          <Text className="text-sm text-slate-600 leading-relaxed">
            Periksa kembali rincian jadwal bimbingan Anda sebelum diajukan kepada dosen pembimbing.
          </Text>
        </View>

        {/* --- MAIN CONTENT --- */}
        <View className="flex-col gap-4">
          
          {/* Card 1: Dosen & Jadwal */}
          <View className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <View className="h-1 bg-amber-500 w-full" />
            <View className="p-5">
              
              {/* Info Dosen */}
              <View className="border-b border-slate-100 pb-4 mb-4">
                <Text className="text-[10px] font-bold text-amber-600 mb-3 tracking-widest">DOSEN PEMBIMBING</Text>
                <View className="flex-row items-center gap-4">
                  <Image 
                    source={{ uri: 'https://i.pravatar.cc/300?img=9' }} 
                    className="w-16 h-16 rounded-lg bg-slate-200"
                  />
                  <View className="flex-1">
                    <Text className="text-base font-bold text-blue-950">Dr. Aris Setiawan, M.T.</Text>
                    <Text className="text-xs text-slate-500 mt-1">NIP: 198203152010121004</Text>
                  </View>
                </View>
              </View>

              {/* Info Logistik */}
              <View>
                <Text className="text-[10px] font-bold text-amber-600 mb-3 tracking-widest">WAKTU & TEMPAT</Text>
                <View className="flex-col gap-3">
                  <View className="flex-row items-center gap-3">
                    <MaterialIcons name="calendar-today" size={18} color="#64748b" />
                    <Text className="text-sm text-slate-700">Senin, 14 Oktober 2024</Text>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <MaterialIcons name="schedule" size={18} color="#64748b" />
                    <Text className="text-sm text-slate-700">10:00 - 11:30 WIB</Text>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <MaterialIcons name="location-on" size={18} color="#64748b" />
                    <Text className="text-sm font-bold text-slate-700">Ruang Dosen 302 / Zoom</Text>
                  </View>
                </View>
              </View>

            </View>
          </View>

          {/* Card 2: Topik & Dokumen */}
          <View className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <Text className="text-[10px] font-bold text-amber-600 mb-3 tracking-widest">TOPIK BIMBINGAN</Text>
            
            <View className="bg-slate-50 p-4 border-l-4 border-blue-950 rounded-r-lg mb-4">
              <Text className="text-sm font-bold text-blue-950 mb-2">Review Metodologi Penelitian Skripsi</Text>
              <Text className="text-sm text-slate-600 italic leading-relaxed">
                "Pembahasan mengenai validasi instrumen penelitian dan kriteria pemilihan sampel pada bab 3."
              </Text>
            </View>

            <View className="flex-col gap-3">
              <View className="p-3 border border-slate-100 rounded-lg bg-slate-50">
                <Text className="text-[10px] font-bold text-slate-500 mb-1 tracking-wider">DOKUMEN TERLAMPIR</Text>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="description" size={18} color="#172554" />
                  <Text className="text-sm text-blue-950 font-bold underline">Draft_Bab3_Final.pdf</Text>
                </View>
              </View>
              
              <View className="p-3 border border-slate-100 rounded-lg bg-slate-50">
                <Text className="text-[10px] font-bold text-slate-500 mb-1 tracking-wider">JENIS PERTEMUAN</Text>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="videocam" size={18} color="#172554" />
                  <Text className="text-sm text-blue-950 font-bold">Hybrid (Tatap Muka/Online)</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Card 3: Status & Aksi */}
          <View className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mt-2">
            <Text className="text-[10px] font-bold text-amber-600 mb-4 tracking-widest">STATUS PENGAJUAN</Text>
            
            <View className="flex-row items-center gap-3 bg-amber-50 p-4 rounded-lg mb-4 border border-amber-100">
              <MaterialIcons name="pending" size={20} color="#d97706" />
              <Text className="text-sm text-amber-700 font-bold">Menunggu Persetujuan Dosen</Text>
            </View>

            <View className="flex-col gap-3 mb-6">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-500">Kuota Tersedia</Text>
                <Text className="text-sm font-bold text-blue-950">4 / 5</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-slate-500">Respon Rata-rata</Text>
                <Text className="text-sm font-bold text-blue-950">&lt; 24 Jam</Text>
              </View>
            </View>

            {/* Tombol Aksi (Diperbarui) */}
            <TouchableOpacity 
              className="bg-blue-950 py-4 rounded-lg flex-row justify-center items-center gap-2 active:opacity-80"
              onPress={() => router.push('/success' as any)}
            >
              <Text className="text-white text-sm font-bold tracking-wider">AJUKAN JADWAL</Text>
              <MaterialIcons name="send" size={16} color="#ffffff" />
            </TouchableOpacity>

            <TouchableOpacity 
              className="mt-3 py-3 border border-slate-200 rounded-lg justify-center items-center active:bg-slate-50"
              onPress={() => router.back()}
            >
              <Text className="text-slate-600 text-sm font-bold tracking-wider">UBAH DETAIL</Text>
            </TouchableOpacity>
          </View>

          {/* Info Policy */}
          <View className="bg-slate-100 border border-slate-200 rounded-xl p-4 flex-row gap-3">
            <MaterialIcons name="info-outline" size={20} color="#64748b" />
            <Text className="text-xs text-slate-600 flex-1 leading-relaxed">
              Harap hadir 10 menit sebelum jadwal dimulai. Pembatalan hanya dapat dilakukan maksimal 1 hari sebelum jadwal.
            </Text>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}