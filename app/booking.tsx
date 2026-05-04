import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function BookingScreen() {
  const router = useRouter();
  
  // State untuk menyimpan pilihan user
  const [selectedSlot, setSelectedSlot] = useState('10:00');
  const [selectedTopic, setSelectedTopic] = useState('thesis');
  const [notes, setNotes] = useState('');

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 pb-12 flex-col gap-6">
        
        {/* Profil Dosen Pembimbing */}
        <View className="bg-white border border-slate-200 p-6 rounded-md shadow-sm relative overflow-hidden items-center">
          <View className="absolute top-0 left-0 w-full h-1 bg-amber-500" />
          <View className="w-24 h-24 rounded-full border-2 border-slate-200 p-1 mb-4">
            <Image 
              source={{ uri: 'https://i.pravatar.cc/300?img=5' }} 
              className="w-full h-full rounded-full"
            />
          </View>
          <Text className="text-[10px] font-bold text-amber-600 mb-1 tracking-widest">FACULTY ADVISOR</Text>
          <Text className="text-xl font-bold text-blue-950">Dr. Helena Wijaya</Text>
          <Text className="text-sm text-slate-500">Senior Researcher in Humanities</Text>
          <View className="mt-4 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            <Text className="text-xs font-bold text-blue-900">80% Response Rate</Text>
          </View>
        </View>

        {/* Aturan Konsultasi */}
        <View className="bg-white border border-slate-200 p-5 rounded-md">
          <Text className="text-xs font-bold text-slate-500 mb-4 tracking-widest">CONSULTATION RULES</Text>
          <View className="flex-col gap-3">
            <View className="flex-row items-start gap-2">
              <MaterialIcons name="info-outline" size={16} color="#d97706" />
              <Text className="text-sm text-slate-700 flex-1">Maksimum 30 menit per sesi.</Text>
            </View>
            <View className="flex-row items-start gap-2">
              <MaterialIcons name="info-outline" size={16} color="#d97706" />
              <Text className="text-sm text-slate-700 flex-1">Harap membawa draf penelitian jika diperlukan.</Text>
            </View>
            <View className="flex-row items-start gap-2">
              <MaterialIcons name="info-outline" size={16} color="#d97706" />
              <Text className="text-sm text-slate-700 flex-1">Pembatalan minimal 2 jam sebelum.</Text>
            </View>
          </View>
        </View>

        {/* Pemilihan Jadwal Header */}
        <View className="border-b border-slate-200 pb-2">
          <Text className="text-2xl font-bold text-blue-950">Pilih Jadwal Bimbingan</Text>
          <Text className="text-sm text-slate-500 mt-1">Silakan tentukan waktu dan topik konsultasi Anda.</Text>
        </View>

        {/* Slot Waktu (Hanya menampilkan hari Rabu, 14 Okt sesuai desain) */}
        <View className="bg-white border border-slate-200 rounded-md">
          <View className="bg-slate-100 p-3 border-b border-slate-200">
             <Text className="text-[11px] font-bold text-slate-500 tracking-widest text-center">
               WED, OCT 14
             </Text>
          </View>
          
          <View className="p-5">
            <Text className="text-xs font-bold text-slate-500 mb-4 tracking-widest">AVAILABLE SLOTS</Text>
            <View className="flex-row flex-wrap gap-3">
              
              {/* Slot 08:00 */}
              <TouchableOpacity 
                onPress={() => setSelectedSlot('08:00')}
                className={`flex-1 min-w-[30%] items-center justify-center p-3 border rounded-md ${selectedSlot === '08:00' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
              >
                <MaterialIcons name="schedule" size={20} color={selectedSlot === '08:00' ? '#172554' : '#64748b'} />
                <Text className={`text-base font-bold mt-1 ${selectedSlot === '08:00' ? 'text-blue-950' : 'text-slate-700'}`}>08:00</Text>
              </TouchableOpacity>

              {/* Slot 10:00 */}
              <TouchableOpacity 
                onPress={() => setSelectedSlot('10:00')}
                className={`flex-1 min-w-[30%] items-center justify-center p-3 border rounded-md ${selectedSlot === '10:00' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
              >
                {selectedSlot === '10:00' && (
                  <View className="absolute top-1 right-1">
                    <MaterialIcons name="check-circle" size={16} color="#172554" />
                  </View>
                )}
                <MaterialIcons name="schedule" size={20} color={selectedSlot === '10:00' ? '#172554' : '#64748b'} />
                <Text className={`text-base font-bold mt-1 ${selectedSlot === '10:00' ? 'text-blue-950' : 'text-slate-700'}`}>10:00</Text>
              </TouchableOpacity>

              {/* Slot 14:00 */}
              <TouchableOpacity 
                onPress={() => setSelectedSlot('14:00')}
                className={`flex-1 min-w-[30%] items-center justify-center p-3 border rounded-md ${selectedSlot === '14:00' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
              >
                <MaterialIcons name="schedule" size={20} color={selectedSlot === '14:00' ? '#172554' : '#64748b'} />
                <Text className={`text-base font-bold mt-1 ${selectedSlot === '14:00' ? 'text-blue-950' : 'text-slate-700'}`}>14:00</Text>
              </TouchableOpacity>
              
            </View>
          </View>
        </View>

        {/* Pemilihan Topik (Radio Buttons buatan) */}
        <View className="bg-white border border-slate-200 p-5 rounded-md">
          <Text className="text-xs font-bold text-slate-500 mb-4 tracking-widest">TOPIC OF DISCUSSION</Text>
          <View className="flex-col gap-3">
            
            <TouchableOpacity 
              onPress={() => setSelectedTopic('thesis')}
              className={`flex-row items-center p-4 border rounded-md ${selectedTopic === 'thesis' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
            >
              <MaterialIcons name="history-edu" size={24} color="#d97706" />
              <View className="ml-3">
                <Text className="text-base font-bold text-blue-950">Thesis</Text>
                <Text className="text-xs text-slate-500">Final project supervision</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => setSelectedTopic('academic')}
              className={`flex-row items-center p-4 border rounded-md ${selectedTopic === 'academic' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
            >
              <MaterialIcons name="school" size={24} color="#d97706" />
              <View className="ml-3">
                <Text className="text-base font-bold text-blue-950">Academic Advisory</Text>
                <Text className="text-xs text-slate-500">Course selection & strategy</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => setSelectedTopic('research')}
              className={`flex-row items-center p-4 border rounded-md ${selectedTopic === 'research' ? 'border-blue-950 bg-blue-50' : 'border-slate-200 bg-white'}`}
            >
              <MaterialIcons name="biotech" size={24} color="#d97706" />
              <View className="ml-3">
                <Text className="text-base font-bold text-blue-950">Research</Text>
                <Text className="text-xs text-slate-500">Independent study review</Text>
              </View>
            </TouchableOpacity>

          </View>
        </View>

        {/* Catatan Tambahan */}
        <View className="bg-white border border-slate-200 p-5 rounded-md">
          <Text className="text-xs font-bold text-slate-500 mb-2 tracking-widest">ADDITIONAL NOTES (OPTIONAL)</Text>
          <TextInput
            className="w-full border border-slate-200 rounded-md p-3 text-slate-700 bg-slate-50 h-24"
            placeholder="Explain briefly what you would like to discuss..."
            placeholderTextColor="#94a3b8"
            multiline={true}
            textAlignVertical="top"
            value={notes}
            onChangeText={setNotes}
          />
        </View>

        {/* Tombol Konfirmasi (Diperbarui) */}
        <TouchableOpacity 
          className="bg-blue-950 py-4 rounded-md items-center shadow-sm"
          onPress={() => router.push('/confirmation' as any)} 
        >
          <Text className="text-white text-xs font-bold tracking-widest">LANJUT KE KONFIRMASI</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
}