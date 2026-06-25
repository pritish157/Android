import Colors from "@/constants/Colors";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

type DateItem = {
  date: string;
  day: number;
  month: string;
  key: string;
  weekday: string;
};

const generateDates = (): DateItem[] => {
  const base = new Date(2026, 3, 23);

  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(base);

    date.setDate(base.getDate() + i);

    return {
      date: date.toISOString(),
      month: date.toLocaleDateString("en-US", {
        month: "short",
      }),
      day: date.getDate(),
      weekday: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      key: date.toISOString(),
    };
  });
};

const DATES = generateDates();
const DEFAULT_SELECTED_DATE = DATES[2].key;

const DateSelectors = () => {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DATE);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {DATES.map((item) => {
        const isSelected = item.key === selectedDate;
        const textStyle = isSelected && styles.selectedText;

        return (
          <TouchableOpacity
            key={item.key}
            activeOpacity={0.8}
            style={[styles.dateItem, isSelected && styles.dateItemSelected]}
            onPress={() => setSelectedDate(item.key)}
          >
            <Text style={[styles.month, textStyle]}>{item.month}</Text>
            <Text style={[styles.day, textStyle]}>{item.day}</Text>
            <Text style={[styles.weekday, textStyle]}>{item.weekday}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default DateSelectors;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    gap: 8,
    paddingHorizontal: 16,
  },

  dateItem: {
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    minWidth: 64,
  },

  dateItemSelected: {
    backgroundColor: Colors.primary,
  },

  month: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },

  day: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 6,
  },

  weekday: {
    fontSize: 12,
    color: Colors.textSecondary,
  },

  selectedText: {
    color: "#FFFFFF",
  },
});
