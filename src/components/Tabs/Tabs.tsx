import { NativeTabs } from 'expo-router/native-tabs';
import { Colors } from '@/constants/theme';

export default function Tabs() {

  return (
    <NativeTabs
      backgroundColor={Colors.background}
      indicatorColor={Colors.tabsElement}
      labelStyle={{ selected: { color: Colors.text } }}>
      <NativeTabs.Trigger name="dashboard">
        <NativeTabs.Trigger.Label>Dashboard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar.fill"/>
      </NativeTabs.Trigger>

        <NativeTabs.Trigger name="training">
            <NativeTabs.Trigger.Label>Training</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="figure.run"/>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="calendar">
            <NativeTabs.Trigger.Label>Calendar</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="calendar"/>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="strength">
            <NativeTabs.Trigger.Label>Strength</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="dumbbell.fill"/>
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="profile">
            <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
            <NativeTabs.Trigger.Icon sf="person.fill"/>
        </NativeTabs.Trigger>
    </NativeTabs>
  );
}
