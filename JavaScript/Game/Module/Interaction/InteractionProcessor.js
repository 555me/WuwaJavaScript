"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LongPressInteractionProcessor = exports.InstantInteractionProcessor = exports.InteractionProcessor = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    GamepadController_1 = require("../Gamepad/GamepadController");
class InteractionProcessor {
    constructor(e, s, t) {
        this.InteractionType = "Instant", this.IsPressing = !1, this.IsCompleteInternal = !1, this.Index = 0, this.Entity = void 0, this.InteractionType = t, this.Entity = e, this.Index = s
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
    constructor(e, s) {
        super(e, s, "Instant")
    }
    OnPress() {}
    OnRelease() {
        this.TriggerComplete()
    }
    OnReset() {}
}
exports.InstantInteractionProcessor = InstantInteractionProcessor;
class LongPressInteractionProcessor extends InteractionProcessor {
    constructor(e, s, t) {
        super(e, s, "LongPress"), this.CQC = 0, this.xXt = 0, this.r1t = 0, this.pQC = void 0, this.vQC = void 0, this.yQC = void 0, this.git = void 0, this.C1p = void 0, this.p1p = void 0, this.v1p = void 0, this.sUf = () => {
            this.IsPressing && (this.CQC += TimerSystem_1.MIN_TIME, this.xXt = MathUtils_1.MathUtils.Clamp(this.CQC / this.r1t, 0, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnLongPressTick", ["Duration", this.r1t], ["Progress", this.xXt]), this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, this.xXt), 1 <= this.xXt) && (this.TriggerComplete(), this.IsPressing = !1, void 0 !== this.yQC && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.yQC), this.yQC = void 0), this.y1p(), this.S1p(), this.M1p())
        }, this.r1t = t.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond, this.pQC = t.PressEffect, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] Init")
    }
    OnPress() {
        this.IsPressing = !0, this.CQC = 0, this.xXt = 0, this.git = TimerSystem_1.GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME), this.vQC?.IsValid() && void 0 === this.yQC && (this.yQC = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.vQC, ControllerHolder_1.ControllerHolder.CameraController.Model.ShakeModify, void 0, void 0, !0, !0)), this.E1p(), this.I1p(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnPress")
    }
    OnRelease() {
        this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] OnRelease")
    }
    OnReset() {
        this.IsPressing = !1, this.CQC = 0, this.xXt = 0, this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this.yQC && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.yQC), this.yQC = void 0), this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git), this.git = void 0), this.y1p(), this.S1p()
    }
    async LoadAsset() {
        var e = [],
            s = this.pQC?.CameraShakeBpPath,
            s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && e.push(this.SQC(s)), this.pQC?.GamePadVibration?.LongPressingEffect),
            s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && e.push(this.T1p(s, e => {
                this.p1p = e
            }, "长按过程手柄震动效果加载失败")), this.pQC?.GamePadVibration?.LongPressFinishedEffect);
        return s && !StringUtils_1.StringUtils.IsEmpty(s) && e.push(this.T1p(s, e => {
            this.v1p = e
        }, "长按完成手柄震动效果加载失败")), 0 === e.length ? Promise.resolve(!0) : (await Promise.all(e)).every(e => e)
    }
    async SQC(s) {
        const t = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s + "_C", UE.Class, e => {
            e?.IsValid() ? (this.vQC = e, t.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 79, "长按交互震屏效果加载失败", ["BpPath", s]), t.SetResult(!1))
        }, 100), t.Promise
    }
    async T1p(s, t, o) {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.KuroForceFeedbackEffect, e => {
            e?.IsValid() ? (t(e), i.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 79, o, ["EffectPath", s]), i.SetResult(!1))
        }, 100), i.Promise
    }
    E1p() {
        var e = this.pQC?.LongPressSound;
        e && !StringUtils_1.StringUtils.IsEmpty(e) && (e = (0, AudioSystem_1.parseAudioEventPath)(e), this.C1p = AudioSystem_1.AudioSystem.PostEvent(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] PlayLongPressingSound", ["WwiseEvent", e])
    }
    y1p() {
        void 0 !== this.C1p && (AudioSystem_1.AudioSystem.ExecuteAction(this.C1p, 0), this.C1p = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] StopLongPressingSound")
    }
    I1p() {
        Info_1.Info.IsInGamepad() && this.p1p?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.p1p, void 0, !0, !1, !1, "LongPressInteraction"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] PlayLongPressingForceFeedback")
    }
    S1p() {
        Info_1.Info.IsInGamepad() && this.p1p?.IsValid() && (GamepadController_1.GamepadController.StopKuroForceFeedback(this.p1p, void 0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] StopLongPressingForceFeedback")
    }
    M1p() {
        Info_1.Info.IsInGamepad() && this.v1p?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.v1p, void 0, !1, !1, !1, "LongPressInteractionFinished"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 79, "[LongPressInteractionProcessor] PlayLongPressFinishedForceFeedback")
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map