"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventRestorePlayerCameraAdjustment = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    CameraModel_1 = require("../../Camera/CameraModel"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ConfigCurveUtils_1 = require("../../Utils/ConfigCurveUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventRestorePlayerCameraAdjustment extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    ExecuteNew(e, r) {
        e || this.FinishExecute(!1);
        var t, a, n, s = (this.OPt = e)
            ?.SubScreenKey ?? "",
            o = StringUtils_1.StringUtils.IsNothing(s) ? CameraModel_1.MAIN_CAMERA : s,
            i = ModelManager_1.ModelManager.CameraModel?.GetSeparateCameraModel(o);
        i ? ((t = Global_1.Global.BaseCharacter) && e?.ResetFocus && (a = e.ResetFocus.FadeInTime, n =
                ConfigCurveUtils_1.ConfigCurveUtils.CreateCurveByBaseCurve(e.ResetFocus.FadeInCurve), t
                .GetEntityNoBlueprint()
                .GetComponent(36)
                .ResetPitch(a, n, !0, 0, o)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Event", 57, "离开相机调整",
                ["subScreenParam", s], ["subScreenKey", o]), i.FightCamera.LogicComponent
            .RestoreCameraFromAdjust(e?.ResetFocus?.FadeInTime)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "Event", 57, "离开相机调整失败，因为非法的副屏相机", ["subScreenKey", o]), this.FinishExecute(!1))
    }
    OnUpdateGuarantee() {
        var e = {
            Name: "RestorePlayerCameraAdjustment",
            Params: {
                SubScreenKey: this.OPt?.SubScreenKey ?? ""
            }
        };
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemGuaranteeAction, this.Type, this.BaseContext,
            e, !0)
    }
}
exports.LevelEventRestorePlayerCameraAdjustment = LevelEventRestorePlayerCameraAdjustment;
//# sourceMappingURL=LevelEventRestorePlayerCameraAdjustment.js.map
