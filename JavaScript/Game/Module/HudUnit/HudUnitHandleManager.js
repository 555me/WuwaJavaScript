"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HudUnitHandleManager = void 0;
const AimHandle_1 = require("./HudUnitHandle/AimHandle"),
    AiMiSiHudHandle_1 = require("./HudUnitHandle/AiMiSiHudHandle"),
    CameraAimHandle_1 = require("./HudUnitHandle/CameraAimHandle"),
    FlyRaceStrengthHandle_1 = require("./HudUnitHandle/FlyRaceStrengthHandle"),
    FollowShootAimHandle_1 = require("./HudUnitHandle/FollowShootAimHandle"),
    FollowShootAutoAimHandle_1 = require("./HudUnitHandle/FollowShootAutoAimHandle"),
    LockCursorHandle_1 = require("./HudUnitHandle/LockCursorHandle"),
    LockExecutionHandle_1 = require("./HudUnitHandle/LockExecutionHandle"),
    LockPredictedHandle_1 = require("./HudUnitHandle/LockPredictedHandle"),
    LuPaAimHandle_1 = require("./HudUnitHandle/LuPaAimHandle"),
    ManipulateAimHandle_1 = require("./HudUnitHandle/ManipulateAimHandle"),
    ManipulateCursorHandle_1 = require("./HudUnitHandle/ManipulateCursorHandle"),
    MigrationStrengthHandle_1 = require("./HudUnitHandle/MigrationStrengthHandle"),
    MonsterCursorHandle_1 = require("./HudUnitHandle/MonsterCursorHandle"),
    RoleSideEnergyHandle_1 = require("./HudUnitHandle/RoleSideEnergyHandle"),
    SlowTimeHandle_1 = require("./HudUnitHandle/SlowTimeHandle"),
    StrengthHandle_1 = require("./HudUnitHandle/StrengthHandle"),
    TDFollowShootAimHandle_1 = require("./HudUnitHandle/TDFollowShootAimHandle"),
    TreasureCompassHandle_1 = require("./HudUnitHandle/TreasureCompassHandle"),
    WeeklyRogueHandle_1 = require("./HudUnitHandle/WeeklyRogueHandle"),
    HudUnitManager_1 = require("./HudUnitManager");
class HudUnitHandleManager {
    static Init() {
        HudUnitManager_1.HudUnitManager.HudUnitHandleClassArray = [LockCursorHandle_1.LockCursorHandle,
            StrengthHandle_1.StrengthHandle, AimHandle_1.AimHandle, MonsterCursorHandle_1.MonsterCursorHandle,
            ManipulateCursorHandle_1.ManipulateCursorHandle, ManipulateAimHandle_1.ManipulateAimHandle,
            LockExecutionHandle_1.LockExecutionHandle, CameraAimHandle_1.CameraAimHandle, LockPredictedHandle_1
            .LockPredictedHandle, RoleSideEnergyHandle_1.RoleSideEnergyHandle, SlowTimeHandle_1.SlowTimeHandle
        ], HudUnitManager_1.HudUnitManager.HudUnitHandleClassMap = new Map([
            [0, MigrationStrengthHandle_1.MigrationStrengthHandle],
            [1, FollowShootAimHandle_1.FollowShootAimHandle],
            [2, FollowShootAutoAimHandle_1.FollowShootAutoAimHandle],
            [4, FollowShootAutoAimHandle_1.FollowShootAutoAimHandle],
            [3, FollowShootAutoAimHandle_1.FollowShootAutoAimHandle],
            [5, TreasureCompassHandle_1.TreasureCompassHandle],
            [6, FlyRaceStrengthHandle_1.FlyRaceStrengthHandle],
            [7, LuPaAimHandle_1.LuPaAimHandle],
            [8, WeeklyRogueHandle_1.WeeklyRogueHandle],
            [9, TDFollowShootAimHandle_1.TDFollowShootAimHandle],
            [10, AiMiSiHudHandle_1.AiMiSiHudHandle],
            [11, FollowShootAutoAimHandle_1.FollowShootAutoAimHandle]
        ])
    }
}
exports.HudUnitHandleManager = HudUnitHandleManager;
//# sourceMappingURL=HudUnitHandleManager.js.map
