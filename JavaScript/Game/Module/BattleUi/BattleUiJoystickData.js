"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiJoystickData = void 0;
const CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager"),
    ModelManager_1 = require("../../Manager/ModelManager");
class BattleUiJoystickData {
    constructor() {
        this.kzC = [], this.qzC = (e, a) => {
            let t = a;
            t = t || 0 === GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.MotorMobileButtonLayout), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.SetIsRoundJoystick(t)
        }
    }
    Init() {}
    Clear() {
        this.GzC()
    }
    OnLeaveLevel() {
        this.GzC()
    }
    EnterVehicle(e) {
        if (e.IsRolePassenger(!0)) {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.VehicleEntity?.Id ?? 0);
            if (e?.Valid) {
                var a = e.Entity.GetComponent(220);
                for (const i of CommonParamById_1.configCommonParamById.GetStringArrayConfig("VehicleRoundJoystickTriggerTags")) {
                    var t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i),
                        t = (a.HasTag(t) && this.qzC(t, !0), a.ListenForTagAddOrRemove(t, this.qzC));
                    this.kzC.push(t)
                }
            }
        }
    }
    LeaveVehicle(e) {
        this.GzC()
    }
    GzC() {
        for (const e of this.kzC) e.EndTask();
        this.kzC.length = 0
    }
}
exports.BattleUiJoystickData = BattleUiJoystickData;
//# sourceMappingURL=BattleUiJoystickData.js.map