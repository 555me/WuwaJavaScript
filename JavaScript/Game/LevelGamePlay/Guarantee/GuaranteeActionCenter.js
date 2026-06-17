"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuaranteeActionCenter = void 0;
const GuaranteeActionBlackScreenFadeOut_1 = require("./GuaranteeActions/GuaranteeActionBlackScreenFadeOut"),
    GuaranteeActionDisableKey4Func_1 = require("./GuaranteeActions/GuaranteeActionDisableKey4Func"),
    GuaranteeActionDisableSplineMoveModel_1 = require("./GuaranteeActions/GuaranteeActionDisableSplineMoveModel"),
    GuaranteeActionEnablePlayerMoveControl_1 = require("./GuaranteeActions/GuaranteeActionEnablePlayerMoveControl"),
    GuaranteeActionExitMovieMode_1 = require("./GuaranteeActions/GuaranteeActionExitMovieMode"),
    GuaranteeActionExitOrbitalCamera_1 = require("./GuaranteeActions/GuaranteeActionExitOrbitalCamera"),
    GuaranteeActionPreload_1 = require("./GuaranteeActions/GuaranteeActionPreload"),
    GuaranteeActionRestorePlayerCameraAdjustment_1 = require(
        "./GuaranteeActions/GuaranteeActionRestorePlayerCameraAdjustment"),
    GuaranteeActionStopEffect_1 = require("./GuaranteeActions/GuaranteeActionStopEffect"),
    GuaranteeActionStopGamepadShake_1 = require("./GuaranteeActions/GuaranteeActionStopGamepadShake"),
    GuaranteeActionUnLimitPlayerOperation_1 = require("./GuaranteeActions/GuaranteeActionUnLimitPlayerOperation");
class GuaranteeActionCenter {
    static RegGuaranteeActions() {
        var e = GuaranteeActionCenter.tIe;
        e("RestorePlayerCameraAdjustment", GuaranteeActionRestorePlayerCameraAdjustment_1
            .GuaranteeActionRestorePlayerCameraAdjustment, 2), e("EnablePlayerMoveControl",
            GuaranteeActionEnablePlayerMoveControl_1.GuaranteeActionEnablePlayerMoveControl), e(
            "UnLimitPlayerOperation", GuaranteeActionUnLimitPlayerOperation_1
            .GuaranteeActionUnLimitPlayerOperation), e("ExitOrbitalCamera", GuaranteeActionExitOrbitalCamera_1
            .GuaranteeActionExitOrbitalCamera), e("ActionBlackScreenFadeOut",
            GuaranteeActionBlackScreenFadeOut_1.GuaranteeActionBlackScreenFadeOut), e("DisableSplineMoveModel",
            GuaranteeActionDisableSplineMoveModel_1.GuaranteeActionDisableSplineMoveModel), e("StopEffect",
            GuaranteeActionStopEffect_1.GuaranteeActionStopEffect, 2), e("Preload", GuaranteeActionPreload_1
            .GuaranteeActionPreload), e("DisableKey4Func", GuaranteeActionDisableKey4Func_1
            .GuaranteeActionDisableKey4Func), e("ActionExitMovieMode", GuaranteeActionExitMovieMode_1
            .GuaranteeActionExitMovieMode), e("StopGamepadShake", GuaranteeActionStopGamepadShake_1
            .GuaranteeActionStopGamepadShake)
    }
    static GetGuaranteeAction(e) {
        e = GuaranteeActionCenter.iIe.get(e);
        if (e) return new e
    }
    static GetActionFilterMode(e) {
        return this.oIe.get(e) ?? 0
    }
}(exports.GuaranteeActionCenter = GuaranteeActionCenter)
.iIe = new Map, GuaranteeActionCenter.oIe = new Map, GuaranteeActionCenter.tIe = (e, t, a = 1) => {
    GuaranteeActionCenter.iIe.has(e) || GuaranteeActionCenter.iIe.set(e, t), GuaranteeActionCenter.oIe.has(e) ||
        GuaranteeActionCenter.oIe.set(e, a)
};
//# sourceMappingURL=GuaranteeActionCenter.js.map
