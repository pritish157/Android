import Colors from "@/constants/Colors";
import type { Task, TaskStatus } from "@/constants/Tasks";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

type IoniconName = keyof typeof Ionicons.glyphMap;

type TaskCardProps = {
  task: Task;
};

const STATUS_COLOR: Record<TaskStatus, string> = {
  Done: Colors.statusDone,
  "In Progress": Colors.statusInProgress,
  "To-do": Colors.statusTodo,
};

const TaskCard = ({ task }: TaskCardProps) => {
  const statusColor = STATUS_COLOR[task.status];

  return (
    <View style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: task.icon.backgroundColor }]}>
        <Ionicons name={task.icon.name as IoniconName} size={22} color="#FFFFFF" />
      </View>

      <View style={styles.content}>
        <Text style={styles.category} numberOfLines={1}>
          {task.category}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {task.title}
        </Text>

        <View style={styles.footer}>
          <View style={styles.timeRow}>
            <Ionicons name="time-outline" size={15} color={Colors.textSecondary} />
            <Text style={styles.time}>{task.time}</Text>
          </View>

          <View style={[styles.statusBadge, { backgroundColor: `${statusColor}22` }]}>
            <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
            <Text style={[styles.statusText, { color: statusColor }]}>{task.status}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
  },

  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  content: {
    flex: 1,
  },

  category: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginBottom: 5,
  },

  title: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 14,
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  time: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: "500",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
});
