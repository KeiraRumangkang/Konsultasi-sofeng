import React, { useState } from "react";
import { View, Text, TouchableOpacity, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function OTPScreen() {
  // State sementara untuk visualisasi input OTP (menyesuaikan desain HTML kamu)
  const [otp, setOtp] = useState(["4", "8", "0", "2", "", ""]);

  // Fungsi pura-pura untuk verifikasi OTP, lanjut ke halaman utama
  const handleVerify = () => {
    router.replace("/");
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      {/* Header Mobile */}
      <View className="px-6 py-4 border-b border-slate-200 bg-white flex-row justify-between items-center">
        <View className="flex-row items-center gap-4">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#0f172a" />
          </TouchableOpacity>
          <Text className="text-sm font-bold text-slate-900 tracking-widest uppercase">
            Academic Portal
          </Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="help-circle-outline" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View className="flex-1 px-6 pt-12 pb-8 items-center justify-between">
        <View className="w-full max-w-sm items-center">
          {/* Icon & Title */}
          <View className="mb-8 items-center">
            <View className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Ionicons name="shield-checkmark" size={32} color="#1e3a8a" />
            </View>
            <Text className="text-3xl font-bold text-blue-950 mb-2">
              Verifikasi Kode OTP
            </Text>
            <Text className="text-center text-slate-500 max-w-[280px]">
              Masukkan 6 digit kode yang telah kami kirimkan ke email Anda.
            </Text>
          </View>

          {/* OTP Boxes */}
          <View className="flex-row gap-2 mb-8 justify-center w-full">
            {otp.map((digit, index) => (
              <View
                key={index}
                className={`w-12 h-16 bg-white border rounded-lg flex items-center justify-center shadow-sm
                  ${
                    digit !== ""
                      ? "border-b-2 border-b-yellow-500 border-slate-300"
                      : "border-slate-200"
                  }`}
              >
                <Text className="text-2xl font-bold text-blue-950">
                  {digit}
                </Text>
              </View>
            ))}
          </View>

          {/* Resend Timer */}
          <View className="mb-8">
            <Text className="text-xs font-bold text-yellow-600 tracking-wider">
              Kirim ulang kode dalam <Text className="text-blue-950">00:59</Text>
            </Text>
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            onPress={handleVerify}
            className="w-full py-4 bg-blue-950 rounded-lg items-center shadow-md mb-8"
          >
            <Text className="text-white font-bold text-lg">Verifikasi</Text>
          </TouchableOpacity>
        </View>

        {/* Custom Keypad */}
        <View className="w-full max-w-[320px]">
          {/* Row 1 */}
          <View className="flex-row justify-between mb-4">
            {["1", "2", "3"].map((num) => (
              <TouchableOpacity key={num} className="w-20 h-14 bg-white rounded-lg items-center justify-center shadow-sm border border-slate-100 active:bg-slate-100">
                <Text className="text-2xl font-semibold text-blue-950">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* Row 2 */}
          <View className="flex-row justify-between mb-4">
            {["4", "5", "6"].map((num) => (
              <TouchableOpacity key={num} className="w-20 h-14 bg-white rounded-lg items-center justify-center shadow-sm border border-slate-100 active:bg-slate-100">
                <Text className="text-2xl font-semibold text-blue-950">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* Row 3 */}
          <View className="flex-row justify-between mb-4">
            {["7", "8", "9"].map((num) => (
              <TouchableOpacity key={num} className="w-20 h-14 bg-white rounded-lg items-center justify-center shadow-sm border border-slate-100 active:bg-slate-100">
                <Text className="text-2xl font-semibold text-blue-950">{num}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* Row 4 */}
          <View className="flex-row justify-between mb-2">
            <TouchableOpacity className="w-20 h-14 rounded-lg items-center justify-center active:bg-slate-200">
              <Ionicons name="finger-print" size={28} color="#1e3a8a" />
            </TouchableOpacity>
            <TouchableOpacity className="w-20 h-14 bg-white rounded-lg items-center justify-center shadow-sm border border-slate-100 active:bg-slate-100">
              <Text className="text-2xl font-semibold text-blue-950">0</Text>
            </TouchableOpacity>
            <TouchableOpacity className="w-20 h-14 rounded-lg items-center justify-center active:bg-slate-200">
              <Ionicons name="backspace-outline" size={28} color="#1e3a8a" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}