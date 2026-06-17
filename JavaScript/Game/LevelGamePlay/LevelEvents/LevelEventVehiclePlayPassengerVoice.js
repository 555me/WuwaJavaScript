"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventVehiclePlayPassengerVoice = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventVehiclePlayPassengerVoice extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        var l = e;
        if (l) {
            switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 42,
                    "[LevelEventVehiclePlayPassengerVoice] 进入触发器"), Global_1.Global.BaseCharacter
                ?.CharacterActorComponent?.Entity.GetComponent(246)
                ?.VehicleType) {
                case "Gongduola":
                    if (ModelManager_1.ModelManager.GameAudioModel?.CheckRideSharingState()) return this.gZm(
                        l) ? (ModelManager_1.ModelManager.GameAudioModel?.PlayRideSharingPlotAudio(l
                            .TriggerType), void this.FinishExecute(!0)) : void this.FinishExecute(!1);
                    break;
                case "Motorcycle":
                    if (ModelManager_1.ModelManager.GameAudioModel?.CheckMotorState()) return this.gZm(l) ? (
                        ModelManager_1.ModelManager.GameAudioModel?.PlayMotorPlotAudio(l.TriggerType),
                        void this.FinishExecute(!0)) : void this.FinishExecute(!1)
            }
            ModelManager_1.ModelManager.FishingModel?.GetShipData()
                .IsShipDriving() ? (ModelManager_1.ModelManager.GameAudioModel?.PlayFishingAudio(l.TriggerType),
                    this.FinishExecute(!0)) : (this.FinishExecute(!1), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Vehicle", 42, "[LevelEventVehiclePlayPassengerVoice] 不在共乘状态，执行播放共乘语音失败"))
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 42,
            "[LevelEventVehiclePlayPassengerVoice] 参数异常，执行播放共乘语音失败"), this.FinishExecute(!1)
    }
    gZm(e) {
        if (e.TriggerPassengers?.Passengers && 0 < e.TriggerPassengers.Passengers.length) {
            var a = ModelManager_1.ModelManager.VehicleModel.RideSharingInfoMap.values()
                .next()
                .value.RoleId;
            if ((e.TriggerPassengers.MatchNone ?? !1) === e.TriggerPassengers.Passengers.includes(a))
            return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Vehicle", 42,
                    "[LevelEventVehiclePlayPassengerVoice] 播放共乘语音取消，角色不在触发列表中"), !1
        }
        return !0
    }
}
exports.LevelEventVehiclePlayPassengerVoice = LevelEventVehiclePlayPassengerVoice;
//# sourceMappingURL=LevelEventVehiclePlayPassengerVoice.js.map
