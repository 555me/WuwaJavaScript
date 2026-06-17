"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.LongPressInteractionProcessor = exports.InstantInteractionProcessor = exports.InteractionProcessor =
    void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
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
    constructor(t, s, e) {
        this.InteractionType = "Instant", this.IsPressing = !1, this.IsCompleteInternal = !1, this.Index = 0, this
            .Entity = void 0, this.InteractionType = e, this.Entity = t, this.Index = s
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
    constructor(t, s) {
        super(t, s, "Instant")
    }
    OnPress() {}
    OnRelease() {
        this.TriggerComplete()
    }
    OnReset() {}
}
exports.InstantInteractionProcessor = InstantInteractionProcessor;
class LongPressInteractionProcessor extends InteractionProcessor {
    constructor(t, s, e) {
        super(t, s, "LongPress"), this.ntp = 0, this.xXt = 0, this.r1t = 0, this.stp = void 0, this.YM0 = void 0,
            this.g_h = void 0, this.zM0 = !1, this.atp = void 0, this.htp = void 0, this.git = void 0, this.JM0 =
            void 0, this.QSp = void 0, this.XSp = void 0, this.YSp = void 0, this.ZM0 = () => {
                this.ntp = Math.max(0, this.ntp - TimerSystem_1.MIN_TIME), this.xXt = MathUtils_1.MathUtils.Clamp(
                        this.ntp / this.r1t, 0, 1), this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this
                        .Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, this.xXt), this
                    .xXt <= 0 && this.eE0()
            }, this.sUf = () => {
                this.IsPressing && (this.ntp += TimerSystem_1.MIN_TIME, this.xXt = MathUtils_1.MathUtils.Clamp(this
                    .ntp / this.r1t, 0, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79,
                    "[LongPressInteractionProcessor] OnLongPressTick", ["Duration", this.r1t], ["Progress",
                        this.xXt
                    ]), this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1
                    .EEventName.OnInteractionLongPressProgressChange, this.xXt), 1 <= this.xXt) && (this
                    .TriggerComplete(), this.IsPressing = !1, void 0 !== this.htp && (ControllerHolder_1
                        .ControllerHolder.CameraController.StopCameraShake(this.htp), this.htp = void 0), this
                    .zSp(), this.JSp(), this.ZSp())
            }, this.r1t = e.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond, this.stp = e.PressEffect, this
            .YM0 = e.Style?.Type, "TimeBackInteract" === e.Style?.Type && (this.g_h = e.Style.TidContent), this
            .zM0 = e.ResetFromCurrentProgress ?? !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79,
                "[LongPressInteractionProcessor] Init")
    }
    get StyleType() {
        return this.YM0
    }
    get TidContent() {
        return this.g_h
    }
    OnPress() {
        this.IsPressing = !0, this.eE0(), this.zM0 || (this.ntp = 0, this.xXt = 0), this.git = TimerSystem_1
            .GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME), this.atp?.IsValid() && void 0 === this
            .htp && (this.htp = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.atp,
                ControllerHolder_1.ControllerHolder.CameraController.MainModel.ShakeModify, void 0, void 0, !0,
                !0)), this.eMp(), this.tMp(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79,
                "[LongPressInteractionProcessor] OnPress")
    }
    OnRelease() {
        this.zM0 ? this.tE0() : this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 79,
            "[LongPressInteractionProcessor] OnRelease", ["Reset", !this.zM0])
    }
    tE0() {
        this.IsPressing = !1, void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController
                .StopCameraShake(this.htp), this.htp = void 0), this.git && TimerSystem_1.GameplayTimerSystem.Has(
                this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git), this.git = void 0), this.zSp(),
            this.JSp(), this.xXt <= 0 || this.r1t <= 0 || this.JM0 && TimerSystem_1.GameplayTimerSystem.Has(this
                .JM0) || (this.JM0 = TimerSystem_1.GameplayTimerSystem.Forever(this.ZM0, TimerSystem_1.MIN_TIME))
    }
    eE0() {
        this.JM0 && TimerSystem_1.GameplayTimerSystem.Has(this.JM0) && (TimerSystem_1.GameplayTimerSystem.Remove(
            this.JM0), this.JM0 = void 0)
    }
    OnReset() {
        this.IsPressing = !1, this.ntp = 0, this.xXt = 0, this.Entity && EventSystem_1.EventSystem.EmitWithTarget(
                this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this
            .htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp), this.htp =
                void 0), this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1
                .GameplayTimerSystem.Remove(this.git), this.git = void 0), this.eE0(), this.zSp(), this.JSp()
    }
    async LoadAsset() {
        var t = [],
            s = this.stp?.CameraShakeBpPath,
            s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.ltp(s)), this.stp?.GamePadVibration
                ?.LongPressingEffect),
            s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.iMp(s, t => {
                this.XSp = t
            }, "长按过程手柄震动效果加载失败")), this.stp?.GamePadVibration?.LongPressFinishedEffect);
        return s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.iMp(s, t => {
                this.YSp = t
            }, "长按完成手柄震动效果加载失败")), 0 === t.length ? Promise.resolve(!0) : (await Promise.all(t))
            .every(t => t)
    }
    async ltp(s) {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s + "_C", UE.Class, t => {
            t?.IsValid() ? (this.atp = t, e.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Interaction", 79, "长按交互震屏效果加载失败", ["BpPath", s]), e.SetResult(!1))
        }, 100), e.Promise
    }
    async iMp(s, e, i) {
        const o = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.KuroForceFeedbackEffect, t => {
            t?.IsValid() ? (e(t), o.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                "Interaction", 79, i, ["EffectPath", s]), o.SetResult(!1))
        }, 100), o.Promise
    }
    eMp() {
        var t = this.stp?.LongPressSound;
        t && !StringUtils_1.StringUtils.IsEmpty(t) && (t = (0, AudioSystem_1.parseAudioEventPath)(t), this.QSp =
            AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction",
            79, "[LongPressInteractionProcessor] PlayLongPressingSound", ["WwiseEvent", t])
    }
    zSp() {
        void 0 !== this.QSp && (AudioSystem_1.AudioSystem.ExecuteAction(this.QSp, 0), this.QSp = void 0, Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("Interaction", 79,
            "[LongPressInteractionProcessor] StopLongPressingSound")
    }
    tMp() {
        Info_1.Info.IsInGamepad() && this.XSp?.IsValid() && (GamepadController_1.GamepadController
            .PlayKuroForceFeedback(this.XSp, void 0, !0, !1, !1, "LongPressInteraction"), Log_1.Log.CheckDebug()
            ) && Log_1.Log.Debug("Interaction", 79,
            "[LongPressInteractionProcessor] PlayLongPressingForceFeedback")
    }
    JSp() {
        Info_1.Info.IsInGamepad() && this.XSp?.IsValid() && (GamepadController_1.GamepadController
            .StopKuroForceFeedback(this.XSp, void 0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction",
            79, "[LongPressInteractionProcessor] StopLongPressingForceFeedback")
    }
    ZSp() {
        Info_1.Info.IsInGamepad() && this.YSp?.IsValid() && (GamepadController_1.GamepadController
            .PlayKuroForceFeedback(this.YSp, void 0, !1, !1, !1, "LongPressInteractionFinished"), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("Interaction", 79,
            "[LongPressInteractionProcessor] PlayLongPressFinishedForceFeedback")
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map
