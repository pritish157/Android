import Colors from "@/constants/Colors";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

type FilterKey = "All" | "Done" | "In Progress" | "To-do";

type FilterOption = {
  key: FilterKey;
  label: string;
};

const FILTERS: FilterOption[] = [
  { key: "All", label: "All" },
  { key: "Done", label: "Done" },
  { key: "In Progress", label: "In Progress" },
  { key: "To-do", label: "To-do" },
];

export default function Filterstab() {
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>("All");

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {FILTERS.map((filter) => {
        const isSelected = selectedFilter === filter.key;

        return (
          <TouchableOpacity
            key={filter.key}
            activeOpacity={0.8}
            style={[styles.tab, isSelected && styles.selectedTab]}
            onPress={() => setSelectedFilter(filter.key)}
          >
            <Text style={[styles.tabText, isSelected && styles.selectedTabText]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  tab: {
    minWidth: 72,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  selectedTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  tabText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: "600",
  },

  selectedTabText: {
    color: "#FFFFFF",
  },
});
