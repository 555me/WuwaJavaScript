"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongPressInteractionProcessor = exports.InstantInteractionProcessor = exports.InteractionProcessor = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder");
class InteractionProcessor {
    constructor(s, t, e) {
        this.InteractionType = "Instant", this.IsPressing = !1, this.IsCompleteInternal = !1, this.Index = 0, this.Entity = void 0, this.InteractionType = e, this.Entity = s, this.Index = t
    }
    get IsLongPressing() {
        return this.IsLongPressType && this.IsPressing
    }
    get IsLongPressType() {
        return "LongPress" === this.InteractionType
    }
    IsCompleted() {
        return this.IsCompleteInternal
    }
    Reset() {
        this.IsCompleteInternal = !1, this.OnReset()
    }
    async LoadAsset() {
        return Promise.resolve(!0)
    }
    TriggerComplete() {
        this.IsCompleteInternal = !0
    }
}
class InstantInteractionProcessor extends(exports.InteractionProcessor = InteractionProcessor) {
    constructor(s, t) {
        super(s, t, "Instant")
    }
    OnPress() {}
    OnRelease() {
        this.TriggerComplete()
    }
    OnReset() {}
}
exports.InstantInteractionProcessor = InstantInteractionProcessor;
class LongPressInteractionProcessor extends InteractionProcessor {
    constructor(s, t, e) {
        super(s, t, "LongPress"), this.CQC = 0, this.xXt = 0, this.r1t = 0, this.pQC = void 0, this.vQC = void 0, this.yQC = void 0, this.git = void 0, this.sUf = () => {
            this.IsPressing && (this.CQC += TimerSystem_1.MIN_TIME, this.xXt = MathUtils_1.MathUtils.Clamp(this.CQC / this.r1t, 0, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnLongPressTick", ["Duration", this.r1t], ["Progress", this.xXt]), this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, this.xXt), 1 <= this.xXt) && (this.TriggerComplete(), this.IsPressing = !1, void 0 !== this.yQC) && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.yQC), this.yQC = void 0)
        }, this.r1t = e.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond, this.pQC = e.PressEffect, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] Init")
    }
    OnPress() {
        this.IsPressing = !0, this.CQC = 0, this.xXt = 0, this.git = TimerSystem_1.GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME), this.vQC?.IsValid() && void 0 === this.yQC && (this.yQC = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.vQC, ControllerHolder_1.ControllerHolder.CameraController.Model.ShakeModify, void 0, void 0, !0, !0)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnPress")
    }
    OnRelease() {
        this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnRelease")
    }
    OnReset() {
        this.IsPressing = !1, this.CQC = 0, this.xXt = 0, this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this.yQC && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.yQC), this.yQC = void 0), this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git), this.git = void 0)
    }
    async LoadAsset() {
        var s = this.pQC?.CameraShakeBpPath;
        return !s || StringUtils_1.StringUtils.IsEmpty(s) ? Promise.resolve(!0) : this.SQC(s)
    }
    async SQC(t) {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t + "_C", UE.Class, s => {
            s?.IsValid() ? (this.vQC = s, e.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 79, "长按交互震屏效果加载失败", ["bpPath", t]), e.SetResult(!1))
        }, 100), e.Promise
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map