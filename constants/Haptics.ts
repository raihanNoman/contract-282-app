import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
const isWeb = false || Platform.OS == "web"; // should apply for web with the new packages - vibrations api

const { Heavy, Medium, Light, Rigid } = Haptics.ImpactFeedbackStyle;
const { Success, Error, Warning } = Haptics.NotificationFeedbackType;

const Haptic = {
    select: () => (isWeb ? null : Haptics.selectionAsync()),

    heavy: () => (isWeb ? null : Haptics.impactAsync(Heavy)),
    mid: () => (isWeb ? null : Haptics.impactAsync(Medium)),
    lite: () => (isWeb ? null : Haptics.impactAsync(Light)),
    rigid: () => (isWeb ? null : Haptics.impactAsync(Rigid)),

    success: () => (isWeb ? null : Haptics.notificationAsync(Success)),
    err: () => (isWeb ? null : Haptics.notificationAsync(Error)),
    warn: () => (isWeb ? null : Haptics.notificationAsync(Warning)),
};

export default Haptic;
