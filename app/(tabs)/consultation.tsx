import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ConsultationScreen() {
  const router = useRouter();
  
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#f8fafc' }} className="flex-1 bg-slate-50">
      {/* Container Utama */}
      <View className="p-6 pb-12">
        
        {/* Breadcrumbs & Header */}
        <View className="mb-6">
          <View className="flex-row items-center gap-1 mb-2">
            <Text className="text-xs font-bold text-slate-500 uppercase">DASHBOARD</Text>
            <MaterialIcons name="chevron-right" size={16} color="#64748b" />
            <Text className="text-xs font-bold text-blue-950 uppercase">REKOMENDASI PEMBIMBING</Text>
          </View>
          <Text className="text-3xl font-bold text-blue-950 mb-2">
            Rekomendasi Dosen Pembimbing
          </Text>
          <Text className="text-sm text-slate-600 leading-relaxed">
            Berdasarkan minat riset dan rekam jejak akademik Anda, berikut adalah dosen yang memiliki keselarasan kompetensi paling tinggi untuk membimbing tugas akhir Anda.
          </Text>
        </View>

        {/* Info & Panduan Section */}
        <View className="mb-6 flex-col gap-4">
          {/* Panduan Pengajuan */}
          <View className="bg-blue-950 p-5 rounded-md border-l-4 border-amber-400 shadow-sm">
            <Text className="text-xs font-bold text-amber-200 mb-3 tracking-widest">
              PANDUAN PENGAJUAN
            </Text>
            <View className="flex-col gap-3">
              <View className="flex-row items-center gap-3">
                <MaterialIcons name="info-outline" size={18} color="#fde68a" />
                <Text className="text-sm text-white flex-1">Pilih maksimal 3 dosen untuk prioritas pembimbingan.</Text>
              </View>
              <View className="flex-row items-center gap-3">
                <MaterialIcons name="article" size={18} color="#fde68a" />
                <Text className="text-sm text-white flex-1">Pastikan draf proposal Anda sudah mencapai minimal 60%.</Text>
              </View>
            </View>
          </View>

          {/* Status Kuota */}
          <View className="bg-white border border-slate-200 p-5 rounded-md">
            <Text className="text-lg font-bold text-blue-950 mb-1">Status Kuota</Text>
            <Text className="text-sm text-slate-500 mb-3">Pantau ketersediaan slot bimbingan dosen secara real-time.</Text>
            <View className="w-full bg-slate-200 rounded-full h-2 mb-2">
              <View className="bg-amber-600 h-2 rounded-full w-3/4" />
            </View>
            <Text className="text-[10px] font-bold text-slate-500 tracking-wider">75% PERIODE INI TERISI</Text>
          </View>
        </View>

        {/* Daftar Dosen Rekomendasi */}
        <View className="flex-col gap-4">
          
          {/* Card 1 */}
          <View className="bg-white border border-slate-200 border-t-2 border-t-amber-500 rounded-md overflow-hidden shadow-sm">
            <View className="flex-col md:flex-row">
              <Image 
                source={{ uri: 'https://i.pravatar.cc/300?img=11' }} 
                className="w-full h-40 md:w-32 md:h-auto bg-slate-200"
                resizeMode="cover"
              />
              <View className="p-5 flex-1">
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-blue-950">Prof. Dr. Ir. Budi Santoso, M.Sc.</Text>
                    <Text className="text-xs font-bold text-amber-600 mt-1">NIP: 197405122000031002</Text>
                  </View>
                  <View className="bg-slate-100 px-2 py-1 rounded border border-slate-200 ml-2">
                    <Text className="text-[10px] font-bold text-blue-950 tracking-wider">GURU BESAR</Text>
                  </View>
                </View>
                
                <View className="my-3 flex-col gap-3">
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">KEAHLIAN</Text>
                    <View className="flex-row flex-wrap gap-2">
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">DATA SCIENCE</Text>
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">AI</Text>
                    </View>
                  </View>
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">FOKUS RISET</Text>
                    <Text className="text-sm italic text-slate-700">"Optimasi Jaringan Syaraf Tiruan pada Sistem Transportasi Cerdas."</Text>
                  </View>
                </View>

                {/* Bagian Tombol Aksi Card 1 */}
                <View className="mt-2 pt-4 border-t border-slate-100">
                  <View className="flex-row items-center gap-1 mb-3">
                    <View className="w-2 h-2 rounded-full bg-green-500" />
                    <Text className="text-[11px] font-bold text-slate-600">KUOTA TERSEDIA: 2 SLOT</Text>
                  </View>
                  <View className="flex-row gap-2">
                    <TouchableOpacity 
                      onPress={() => router.push('/lecturer-profile' as any)}
                      className="flex-1 bg-white border border-blue-950 py-2 rounded-md items-center active:bg-slate-50"
                    >
                      <Text className="text-blue-950 text-[10px] font-bold tracking-wider">LIHAT PROFIL</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => router.push('/booking' as any)}
                      className="flex-1 bg-blue-950 py-2 rounded-md items-center active:opacity-80"
                    >
                      <Text className="text-white text-[10px] font-bold tracking-wider">AJUKAN BIMBINGAN</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            </View>
          </View>

          {/* Card 2 */}
          <View className="bg-white border border-slate-200 border-t-2 border-t-amber-500 rounded-md overflow-hidden shadow-sm">
            <View className="flex-col md:flex-row">
              <Image 
                source={{ uri: 'https://i.pravatar.cc/300?img=32' }} 
                className="w-full h-40 md:w-32 md:h-auto bg-slate-200"
                resizeMode="cover"
              />
              <View className="p-5 flex-1">
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-blue-950">Dr. Sarah Wijaya, M.T., Ph.D.</Text>
                    <Text className="text-xs font-bold text-amber-600 mt-1">NIP: 198210152008012001</Text>
                  </View>
                  <View className="bg-slate-100 px-2 py-1 rounded border border-slate-200 ml-2">
                    <Text className="text-[10px] font-bold text-blue-950 tracking-wider">LEKTOR KEPALA</Text>
                  </View>
                </View>
                
                <View className="my-3 flex-col gap-3">
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">KEAHLIAN</Text>
                    <View className="flex-row flex-wrap gap-2">
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">MACHINE LEARNING</Text>
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">CYBER SECURITY</Text>
                    </View>
                  </View>
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">FOKUS RISET</Text>
                    <Text className="text-sm italic text-slate-700">"Deteksi Intrusi berbasis Deep Learning pada Infrastruktur Kritis."</Text>
                  </View>
                </View>

                {/* Bagian Tombol Aksi Card 2 */}
                <View className="mt-2 pt-4 border-t border-slate-100">
                  <View className="flex-row items-center gap-1 mb-3">
                    <View className="w-2 h-2 rounded-full bg-green-500" />
                    <Text className="text-[11px] font-bold text-slate-600">KUOTA TERSEDIA: 1 SLOT</Text>
                  </View>
                  <View className="flex-row gap-2">
                    <TouchableOpacity 
                      onPress={() => router.push('/lecturer-profile' as any)}
                      className="flex-1 bg-white border border-blue-950 py-2 rounded-md items-center active:bg-slate-50"
                    >
                      <Text className="text-blue-950 text-[10px] font-bold tracking-wider">LIHAT PROFIL</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      onPress={() => router.push('/booking' as any)}
                      className="flex-1 bg-blue-950 py-2 rounded-md items-center active:opacity-80"
                    >
                      <Text className="text-white text-[10px] font-bold tracking-wider">AJUKAN BIMBINGAN</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            </View>
          </View>

          {/* Card 3 (Penuh) */}
          <View className="bg-white border border-slate-200 border-t-2 border-t-amber-500 rounded-md overflow-hidden shadow-sm opacity-80">
            <View className="flex-col md:flex-row">
              <Image 
                source={{ uri: 'https://i.pravatar.cc/300?img=15' }} 
                className="w-full h-40 md:w-32 md:h-auto bg-slate-200 grayscale"
                resizeMode="cover"
              />
              <View className="p-5 flex-1">
                <View className="flex-row justify-between items-start mb-2">
                  <View className="flex-1">
                    <Text className="text-lg font-bold text-blue-950">Hendra Pratama, S.Kom., M.T.</Text>
                    <Text className="text-xs font-bold text-amber-600 mt-1">NIP: 199002242018021001</Text>
                  </View>
                  <View className="bg-slate-100 px-2 py-1 rounded border border-slate-200 ml-2">
                    <Text className="text-[10px] font-bold text-blue-950 tracking-wider">ASISTEN AHLI</Text>
                  </View>
                </View>
                
                <View className="my-3 flex-col gap-3">
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">KEAHLIAN</Text>
                    <View className="flex-row flex-wrap gap-2">
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">CLOUD COMPUTING</Text>
                      <Text className="bg-slate-100 px-2 py-1 text-[11px] font-bold text-blue-950 border border-slate-200 rounded">DEVOPS</Text>
                    </View>
                  </View>
                  <View>
                    <Text className="text-[11px] font-bold text-slate-500 mb-1">FOKUS RISET</Text>
                    <Text className="text-sm italic text-slate-700">"Skalabilitas Mikroservis pada Arsitektur Serverless."</Text>
                  </View>
                </View>

                {/* Bagian Tombol Aksi Card 3 */}
                <View className="mt-2 pt-4 border-t border-slate-100">
                  <View className="flex-row items-center gap-1 mb-3">
                    <View className="w-2 h-2 rounded-full bg-slate-400" />
                    <Text className="text-[11px] font-bold text-slate-600">KUOTA PENUH</Text>
                  </View>
                  <View className="flex-row gap-2">
                    <TouchableOpacity 
                      onPress={() => router.push('/lecturer-profile' as any)}
                      className="flex-1 bg-white border border-blue-950 py-2 rounded-md items-center active:bg-slate-50"
                    >
                      <Text className="text-blue-950 text-[10px] font-bold tracking-wider">LIHAT PROFIL</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="flex-1 bg-slate-100 border border-slate-300 py-2 rounded-md items-center opacity-50" disabled>
                      <Text className="text-slate-500 text-[10px] font-bold tracking-wider">TIDAK TERSEDIA</Text>
                    </TouchableOpacity>
                  </View>
                </View>

              </View>
            </View>
          </View>

        </View>
      </View>
    </ScrollView>
  );
}