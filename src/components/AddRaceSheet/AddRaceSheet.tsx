import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Modal,
  Switch,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { RaceCreateRequest, RaceResponse } from "@/client";
import { styles } from "@/components/AddRaceSheet/AddRaceSheet.styles";
import { Colors } from "@/constants";

interface AddRaceSheetProps {
  visible: boolean;
  saving?: boolean;
  initial?: RaceResponse;
  onClose: () => void;
  onSave: (race: RaceCreateRequest) => void;
}

const PRIORITIES: {
  id: RaceResponse.priority;
  hint: string;
}[] = [
  { id: RaceResponse.priority.A, hint: "Peak for it" },
  { id: RaceResponse.priority.B, hint: "Train through" },
  { id: RaceResponse.priority.C, hint: "Just for fun" },
];

const pad = (n: number) => String(n).padStart(2, "0");

const startOfToday = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

const defaultDate = () => {
  const d = startOfToday();
  d.setDate(d.getDate() + 30);
  return d;
};

// Parse YYYY-MM-DD as a local date to avoid timezone shifts.
const parseLocalDate = (value: string): Date => {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);

  return new Date(year, month - 1, day);
};

export const toLocalDateString = (d: string | Date) => {
  const date = d instanceof Date ? d : parseLocalDate(d);

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// Convert MM:SS or HH:MM:SS into seconds.
export const parseGoalTime = (text: string): number | undefined => {
  if (!text) return undefined;

  const parts = text.split(":").map(Number);

  if (parts.length === 2) {
    const [minutes, seconds] = parts;

    if (
      !Number.isInteger(minutes) ||
      !Number.isInteger(seconds) ||
      minutes < 0 ||
      seconds < 0 ||
      seconds > 59
    ) {
      return undefined;
    }

    return minutes * 60 + seconds;
  }

  if (parts.length === 3) {
    const [hours, minutes, seconds] = parts;

    if (
      !parts.every(Number.isInteger) ||
      hours < 0 ||
      minutes < 0 ||
      minutes > 59 ||
      seconds < 0 ||
      seconds > 59
    ) {
      return undefined;
    }

    return hours * 3600 + minutes * 60 + seconds;
  }

  return undefined;
};

// Restore goal time from seconds or a formatted duration.
const formatGoalTime = (value?: number | string | null) => {
  if (value == null || value === "") {
    return {
      hours: "",
      minutes: "",
      seconds: "",
    };
  }

  let totalSeconds: number | undefined;

  if (typeof value === "number") {
    totalSeconds = value;
  } else if (/^\d+$/.test(value)) {
    totalSeconds = Number(value);
  } else {
    totalSeconds = parseGoalTime(value);
  }

  if (
    totalSeconds === undefined ||
    !Number.isFinite(totalSeconds) ||
    totalSeconds < 0
  ) {
    return {
      hours: "",
      minutes: "",
      seconds: "",
    };
  }

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return {
    hours: hours > 0 ? String(hours) : "",
    minutes: hours > 0 ? pad(minutes) : String(minutes),
    seconds: pad(seconds),
  };
};

export default function AddRaceSheet({
  visible,
  saving = false,
  initial,
  onClose,
  onSave,
}: AddRaceSheetProps) {
  const [name, setName] = useState("");
  const [date, setDate] = useState<Date>(defaultDate());

  const [showPicker, setShowPicker] = useState(false);

  const [sport, setSport] = useState<RaceResponse.type>(
    RaceResponse.type.RUNNING,
  );

  const [sportOpen, setSportOpen] = useState(false);

  const [distance, setDistance] = useState("");

  const [priority, setPriority] = useState<RaceResponse.priority>(
    RaceResponse.priority.A,
  );

  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  const [adaptPlan, setAdaptPlan] = useState(true);

  const isEditing = !!initial;

  // Initialize fields whenever the sheet opens or the selected race changes.
  useEffect(() => {
    if (!visible) return;

    setName(initial?.name ?? "");

    setDate(initial?.date ? parseLocalDate(initial.date) : defaultDate());

    setSport(initial?.type ?? RaceResponse.type.RUNNING);

    setDistance(
      initial?.distance != null ? String(initial.distance / 1000) : "",
    );

    setPriority(initial?.priority ?? RaceResponse.priority.A);

    setAdaptPlan(initial?.adaptTrainingPlan ?? true);

    const goal = formatGoalTime(initial?.goalTime);

    setHours(goal.hours);
    setMinutes(goal.minutes);
    setSeconds(goal.seconds);

    setShowPicker(false);
    setSportOpen(false);
  }, [visible, initial]);

  const selectedSport = RaceResponse.type[sport] ?? "Running";

  const distanceValue = Number(distance.replace(",", "."));

  const distanceKm =
    distance.trim() !== "" &&
    Number.isFinite(distanceValue) &&
    distanceValue > 0
      ? distanceValue
      : null;

  const goalTime =
    hours || minutes || seconds
      ? hours
        ? `${Number(hours)}:${pad(Number(minutes || 0))}:${pad(Number(seconds || 0))}`
        : `${Number(minutes || 0)}:${pad(Number(seconds || 0))}`
      : "";

  const parsedGoalTime = goalTime ? parseGoalTime(goalTime) : undefined;

  const goalTimeInvalid =
    (hours !== "" && !/^\d{1,2}$/.test(hours)) ||
    (minutes !== "" && (!/^\d{1,2}$/.test(minutes) || Number(minutes) > 59)) ||
    (seconds !== "" && (!/^\d{1,2}$/.test(seconds) || Number(seconds) > 59)) ||
    (goalTime !== "" && parsedGoalTime === undefined);

  const datePast = date < startOfToday();

  const distanceInvalid = distance.trim() !== "" && distanceKm === null;

  const canSave =
    name.trim().length > 0 &&
    distanceKm !== null &&
    !distanceInvalid &&
    !goalTimeInvalid &&
    !datePast &&
    !saving;

  const dateLabel = date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const onDateChange = (event: DateTimePickerEvent, selected?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (event.type === "set" && selected) {
      setDate(selected);
    }
  };

  const submit = () => {
    if (!canSave || distanceKm === null) return;

    onSave({
      name: name.trim(),
      date: toLocalDateString(date),
      type: sport,
      distance: distanceKm * 1000,
      priority,
      goalTime: parsedGoalTime,
      adaptTrainingPlan: adaptPlan,
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalRoot}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

        <View style={styles.sheet}>
          <View style={styles.handle} />

          <ScrollView
            contentContainerStyle={{
              gap: 18,
              paddingBottom: 12,
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}

            <View style={styles.header}>
              <Text style={styles.title}>
                {isEditing ? "Edit race" : "Add race"}
              </Text>

              <Pressable style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeText}>✕</Text>
              </Pressable>
            </View>

            {/* Race name */}

            <View>
              <Text style={styles.label}>Race name</Text>

              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="e.g. Winter 10K"
                placeholderTextColor={Colors.subtitle}
                maxLength={80}
              />
            </View>

            {/* Race date */}

            <View>
              <Text style={styles.label}>Race date</Text>

              <Pressable
                style={[styles.input, styles.inputRow]}
                onPress={() => setShowPicker(!showPicker)}
              >
                <Text style={styles.inputText}>{dateLabel}</Text>

                <Text style={styles.secondaryText}>Change date</Text>
              </Pressable>

              {datePast && (
                <Text style={styles.error}>Pick a date in the future</Text>
              )}

              {showPicker && (
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "inline" : "default"}
                  minimumDate={startOfToday()}
                  onChange={onDateChange}
                />
              )}
            </View>

            <View>
              <Text style={styles.label}>Sport</Text>

              {isEditing ? (
                <View style={[styles.input, styles.dropdown, styles.editMode]}>
                  <Text style={styles.editModeText}>{selectedSport}</Text>
                </View>
              ) : (
                <>
                  <Pressable
                    style={[styles.input, styles.dropdown]}
                    onPress={() => setSportOpen(!sportOpen)}
                  >
                    <Text style={styles.inputText}>{selectedSport}</Text>
                    <Text style={styles.dropdownArrow}>
                      {sportOpen ? "⌃" : "⌄"}
                    </Text>
                  </Pressable>

                  {sportOpen && (
                    <View style={styles.dropdownMenu}>
                      {Object.entries(RaceResponse.type).map(([id, label]) => {
                        const selected = id === sport;

                        return (
                          <Pressable
                            key={id}
                            style={[
                              styles.dropdownItem,
                              selected && styles.dropdownItemSelected,
                            ]}
                            onPress={() => {
                              setSport(id as RaceResponse.type);
                              setSportOpen(false);
                            }}
                          >
                            <Text
                              style={[
                                styles.dropdownText,
                                selected && styles.dropdownTextSelected,
                              ]}
                            >
                              {label}
                            </Text>
                            {selected && (
                              <Text style={styles.checkmark}>✓</Text>
                            )}
                          </Pressable>
                        );
                      })}
                    </View>
                  )}
                </>
              )}
            </View>

            {/* Distance */}

            <View>
              <Text style={styles.label}>Distance</Text>

              <View style={styles.distanceRow}>
                <TextInput
                  style={[styles.input, styles.distanceInput]}
                  value={distance}
                  onChangeText={(text) =>
                    setDistance(text.replace(/[^0-9.,]/g, ""))
                  }
                  placeholder="e.g. 10"
                  placeholderTextColor={Colors.subtitle}
                  keyboardType="decimal-pad"
                />

                <View style={styles.unitBox}>
                  <Text style={styles.unitText}>km</Text>
                </View>
              </View>

              {distanceInvalid && (
                <Text style={styles.error}>
                  Enter a valid distance greater than zero
                </Text>
              )}

              <Text style={styles.helper}>
                Enter the race distance in kilometres
              </Text>
            </View>

            {/* Priority */}

            <View>
              <Text style={styles.label}>Race priority</Text>

              <View style={styles.priorityRow}>
                {PRIORITIES.map((p) => {
                  const selected = p.id === priority;

                  return (
                    <Pressable
                      key={p.id}
                      style={[styles.priority, selected && styles.priorityOn]}
                      onPress={() => setPriority(p.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                    >
                      <Text
                        style={[
                          styles.priorityLetter,
                          selected && styles.priorityTextOn,
                        ]}
                      >
                        {p.id}
                      </Text>

                      <Text
                        style={[
                          styles.priorityHint,
                          selected && styles.priorityTextOn,
                        ]}
                      >
                        {p.hint}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Goal time */}

            <View>
              <Text style={styles.label}>Goal time (optional)</Text>

              <View style={styles.timePicker}>
                <View style={styles.timeField}>
                  <TextInput
                    style={styles.timeInput}
                    value={hours}
                    onChangeText={(text) =>
                      setHours(text.replace(/\D/g, "").slice(0, 2))
                    }
                    placeholder="00"
                    placeholderTextColor={Colors.subtitle}
                    keyboardType="number-pad"
                    maxLength={2}
                  />

                  <Text style={styles.timeUnit}>Hours</Text>
                </View>

                <Text style={styles.timeColon}>:</Text>

                <View style={styles.timeField}>
                  <TextInput
                    style={styles.timeInput}
                    value={minutes}
                    onChangeText={(text) =>
                      setMinutes(text.replace(/\D/g, "").slice(0, 2))
                    }
                    placeholder="00"
                    placeholderTextColor={Colors.subtitle}
                    keyboardType="number-pad"
                    maxLength={2}
                  />

                  <Text style={styles.timeUnit}>Minutes</Text>
                </View>

                <Text style={styles.timeColon}>:</Text>

                <View style={styles.timeField}>
                  <TextInput
                    style={styles.timeInput}
                    value={seconds}
                    onChangeText={(text) =>
                      setSeconds(text.replace(/\D/g, "").slice(0, 2))
                    }
                    placeholder="00"
                    placeholderTextColor={Colors.subtitle}
                    keyboardType="number-pad"
                    maxLength={2}
                  />

                  <Text style={styles.timeUnit}>Seconds</Text>
                </View>
              </View>

              {goalTimeInvalid && (
                <Text style={styles.error}>
                  Minutes and seconds must be between 00 and 59
                </Text>
              )}

              <Text style={styles.helper}>
                Example: 00 hours, 48 minutes, 00 seconds
              </Text>
            </View>

            {/* Adapt training plan */}

            <View style={styles.toggleBox}>
              <View style={{ flex: 1 }}>
                <Text style={styles.toggleTitle}>
                  Adapt my AI plan to this race
                </Text>

                <Text style={styles.toggleSub}>
                  Adds build, taper and recovery weeks around it
                </Text>
              </View>

              <Switch
                value={adaptPlan}
                onValueChange={setAdaptPlan}
                trackColor={{
                  true: Colors.badgeText,
                  false: Colors.chip,
                }}
              />
            </View>

            {/* Submit */}

            <Pressable
              style={[styles.primaryButton, !canSave && styles.disabled]}
              disabled={!canSave}
              onPress={submit}
            >
              {saving ? (
                <ActivityIndicator color={Colors.background} />
              ) : (
                <Text style={styles.primaryButtonText}>
                  {isEditing ? "Save changes" : "Save race"}
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
