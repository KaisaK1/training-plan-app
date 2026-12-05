import { StyleSheet } from "react-native";
import { Colors } from "@/constants";

export const styles = StyleSheet.create({
  addRaceButton: {
    height: 38,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: Colors.ink,
    alignItems: "center",
    justifyContent: "center",
  },

  addRaceText: {
    color: Colors.background,
    fontSize: 13,
    fontWeight: "700",
  },

  upcomingRacesSection: {
    marginTop: 24,
    gap: 10,
  },

  upcomingRacesHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 0,
  },

  upcomingRacesTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.ink,
    letterSpacing: -0.3,
  },

  raceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 17,
    padding: 14,
    gap: 12,
    minHeight: 90,
  },

  raceIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: Colors.raceBackground,
    alignItems: "center",
    justifyContent: "center",
  },

  raceFlag: {
    fontSize: 25,
    color: Colors.race,
  },

  raceInfo: {
    flex: 1,
    gap: 4,
  },

  raceTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  },

  raceName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.ink,
    flexShrink: 1,
  },

  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 7,
  },

  priorityA: {
    backgroundColor: Colors.ink,
  },

  priorityB: {
    backgroundColor: Colors.subtitle,
  },

  priorityC: {
    backgroundColor: Colors.track,
  },

  priorityBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.white,
  },

  priorityCText: {
    color: Colors.ink,
  },

  raceDetails: {
    fontSize: 13,
    color: Colors.subtitle,
  },

  raceGoal: {
    fontSize: 13,
    color: Colors.subtitle,
  },

  raceCountdown: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 55,
  },

  raceCountdownNumber: {
    fontSize: 18,
    fontWeight: "800",
    color: Colors.ink,
  },

  raceCountdownLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.subtitle,
  },

  emptyRaces: {
    backgroundColor: Colors.card,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    alignItems: "center",
  },

  emptyRacesText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.ink,
  },

  emptyRacesSubtext: {
    marginTop: 5,
    fontSize: 13,
    color: Colors.subtitle,
    textAlign: "center",
  },

  emptyAddRaceButton: {
    marginTop: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.ink,
    borderRadius: 10,
  },

  emptyAddRaceText: {
    color: Colors.background,
    fontWeight: "600",
    fontSize: 13,
  },

  swipeActions: {
    flexDirection: "row",
    marginBottom: 0,
    borderRadius: 14,
    overflow: "hidden",
  },

  editAction: {
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    width: 75,
  },

  cancelAction: {
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
    width: 85,
  },

  actionText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});
