"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadPsFeedbackModule = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Global_1 = require("../../Global");
class GamepadPsFeedbackModule {
    constructor() {
        this.e1d = ResourceSystem_1.ResourceSystem.InvalidId
    }
    t1d() {
        this.e1d !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(
            this.e1d), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("PsGamepadFeedback", 10, "资源加载取消", ["路径", this
            .e1d
        ])
    }
    async PlayFeedback(o, e) {
        if (Global_1.Global.CharacterController) {
            this.t1d();
            const a = new CustomPromise_1.CustomPromise;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("PsGamepadFeedback", 10, "资源加载开始", ["路径", e]);
            e = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.KuroTriggerEffect, (e, s) => {
                UE.TriggerEffectBPLibrary.Play(Global_1.Global.CharacterController, o, e), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("PsGamepadFeedback", 10, "资源加载完成", ["路径", s]), this
                    .e1d = ResourceSystem_1.ResourceSystem.InvalidId, a.SetResult()
            }, 102, "Ui.GamepadUi");
            e !== ResourceSystem_1.ResourceSystem.InvalidId && (this.e1d = e), await a.Promise, this.e1d =
                ResourceSystem_1.ResourceSystem.InvalidId
        }
    }
    StopFeedback() {
        this.t1d(), UE.TriggerEffectBPLibrary.TriggerEffectSetOffMode(Global_1.Global.CharacterController, 2, 0)
    }
    Clear() {
        this.t1d(), UE.TriggerEffectBPLibrary.TriggerEffectSetOffMode(Global_1.Global.CharacterController, 2, 0)
    }
}
exports.GamepadPsFeedbackModule = GamepadPsFeedbackModule;
//# sourceMappingURL=GamepadPsFeedbackModule.js.map
