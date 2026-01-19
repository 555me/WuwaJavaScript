"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Global_1 = require("../../Global"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    GamepadPsFeedbackData_1 = require("./GamepadPsFeedbackData"),
    GamepadPsFeedbackListenTagModule_1 = require("./GamepadPsFeedbackListenTagModule"),
    GamepadPsFeedbackModule_1 = require("./GamepadPsFeedbackModule");
class GamepadController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("FKHitForceFeedbackPath")), this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("LightHitForceFeedbackPath")), this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("HeavyHitForceFeedbackPath")), this.xHm.Init(), !0
    }
    static OnClear() {
        return this.Q_d(), this.K_d.Clear(), this.xHm.Clear(), !0
    }
    static PlayForceFeedbackByHit(e) {
        var a;
        Info_1.Info.IsInGamepad() && ((a = this.$Kt[e]) ? GamepadController.PlayKuroForceFeedback(a, void 0, !1, !1, !1, "Hit") : (a = this.XKt[e], ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.KuroForceFeedbackEffect, e => {
            e && GamepadController.PlayKuroForceFeedback(e, void 0, !1, !1, !1, "Hit")
        }, 100, "Ui.GamepadUi")))
    }
    static X_d() {
        var e = this.Y_d.GetLastFeedbackInfo();
        e ? this.K_d.PlayFeedback(e.Mode, e.Path) : this.K_d.StopFeedback()
    }
    static z_d(e) {
        var r = InputSettings_1.InputSettings.GetActionMappings(e);
        if (!(r.Num() <= 0)) {
            let a = !1,
                t = !1;
            for (let e = r.Num() - 1; 0 <= e; e--) {
                var o = r.Get(e).Key.KeyName.toString();
                InputSettings_1.InputSettings.GetKey(o)?.IsGamepadKey && ("Gamepad_LeftTrigger" === o ? a = !0 : "Gamepad_RightTrigger" === o && (t = !0))
            }
            return a && t ? 2 : a ? 0 : t ? 1 : void 0
        }
    }
    static GZf(e) {
        var r = InputSettings_1.InputSettings.GetAxisMappings(e);
        if (!(r.Num() <= 0)) {
            let a = !1,
                t = !1;
            for (let e = r.Num() - 1; 0 <= e; e--) {
                var o = r.Get(e).Key.KeyName.toString(),
                    i = InputSettings_1.InputSettings.GetKey(o);
                i?.IsGamepadKey && ("Gamepad_LeftTriggerAxis" === o ? i.IsInputKeyDown() && (a = !0) : "Gamepad_RightTriggerAxis" === o && i.IsInputKeyDown() && (t = !0))
            }
            return a && t ? 2 : a ? 0 : t ? 1 : void 0
        }
    }
    static FZf(e, a) {
        if (Info_1.Info.IsInGamepad()) return a ? this.GZf(e) : this.z_d(e)
    }
    static TryAddFeedbackReason(e, a) {
        var t, a = ConfigManager_1.ConfigManager.GamepadConfig?.GetPsFeedbackReason(a);
        a && (void 0 === (t = this.FZf(a.ActionName, a.IsAxis)) ? this.RemoveFeedbackReason(e) : this.J_d(e, t, a.FeedbackPath))
    }
    static J_d(e, a, t) {
        this.Y_d.AddFeedbackReason(e, a, t), this.X_d()
    }
    static RemoveFeedbackReason(e) {
        this.Y_d.RemoveFeedbackReason(e) && this.X_d()
    }
    static Q_d() {
        this.Y_d.ClearFeedbackReason(), this.X_d()
    }
    static PlayKuroForceFeedback(e, a, t, r, o, i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 17, "PlayKuroForceFeedback", ["", e?.GetName()], ["bLooping", t], ["reason", i]), Global_1.Global.CharacterController.PlayKuroForceFeedback(e, a, t, r, o)
    }
    static StopKuroForceFeedback(e, a) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 17, "StopKuroForceFeedback", ["", e?.GetName()]), Global_1.Global.CharacterController.StopKuroForceFeedback(e, a)
    }
}(exports.GamepadController = GamepadController).XKt = [], GamepadController.$Kt = [], GamepadController.Y_d = new GamepadPsFeedbackData_1.GamepadPsFeedbackData, GamepadController.K_d = new GamepadPsFeedbackModule_1.GamepadPsFeedbackModule, GamepadController.xHm = new GamepadPsFeedbackListenTagModule_1.GamepadPsFeedbackListenTagModule;
//# sourceMappingURL=GamepadController.js.map