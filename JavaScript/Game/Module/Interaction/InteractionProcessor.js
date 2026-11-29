"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LongPressInteractionProcessor = exports.InstantInteractionProcessor = exports.InteractionProcessor = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GamepadController_1 = require("../Gamepad/GamepadController");
class InteractionProcessor
{
    constructor(t, s, e)
    {
        this.InteractionType = "Instant";
        this.IsPressing = !1;
        this.IsCompleteInternal = !1;
        this.Index = 0;
        this.Entity = void 0;
        this.InteractionType = e;
        this.Entity = t;
        this.Index = s
    }
    get IsLongPressing()
    {
        return this.IsLongPressType && this.IsPressing
    }
    get IsLongPressType()
    {
        return "LongPress" === this.InteractionType
    }
    IsCompleted()
    {
        return this.IsCompleteInternal
    }
    Reset()
    {
        this.IsCompleteInternal = !1;
        this.OnReset()
    }
    async LoadAsset()
    {
        return Promise.resolve(!0)
    }
    TriggerComplete()
    {
        this.IsCompleteInternal = !0
    }
}
class InstantInteractionProcessor extends(exports.InteractionProcessor = InteractionProcessor)
{
    constructor(t, s)
    {
        super(t, s, "Instant")
    }
    OnPress()
    {}
    OnRelease()
    {
        this.TriggerComplete()
    }
    OnReset()
    {}
}
exports.InstantInteractionProcessor = InstantInteractionProcessor;
class LongPressInteractionProcessor extends InteractionProcessor
{
    constructor(t, s, e, i)
    {
        super(t, s, "LongPress");
        this.ntp = 0;
        this.xXt = 0;
        this.Yxn = -1;
        this.r1t = 0;
        this.stp = void 0;
        this.rE0 = void 0;
        this.g_h = void 0;
        this.cdv = void 0;
        this.oE0 = !1;
        this.atp = void 0;
        this.htp = void 0;
        this.git = void 0;
        this.nE0 = void 0;
        this.QSp = void 0;
        this.XSp = void 0;
        this.YSp = void 0;
        this.LWv = [];
        this.VXv = void 0;
        this.bWv = !1;
        this.PWv = [];
        this.HXv = void 0;
        this.uGv = void 0;
        this.cGv = void 0;
        this.DFy = void 0;
        this.AzS = void 0;
        this.dGv = !1;
        this.ofE = !1;
        this.a8S = void 0;
        this.h8S = void 0;
        this.sE0 = () =>
        {
            this.ntp = Math.max(0; this.ntp - TimerSystem_1.MIN_TIME);
            this.xXt = MathUtils_1.MathUtils.Clamp(this.ntp / this.r1t, 0, 1);
            this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.xXt);
            this.xXt <= 0 && this.aE0()
        };
        this.sUf = () =>
        {
            var t;
            this.IsPressing && (t = this.xXt; this.ntp += TimerSystem_1.MIN_TIME; this.xXt = MathUtils_1.MathUtils.Clamp(this.ntp / this.r1t, 0, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnLongPressTick", ["Duration";
this.r1t], ["Progress";
this.xXt]); this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.xXt); this.UzS(t; this.xXt), 1 <= this.xXt) && (this._8S(); this.ofE = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=等待完成校验")
        };
        this.Yxn = i;
        this.r1t = e.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.stp = e.PressEffect;
        this.rE0 = e.Style?.Type, "TimeBackInteract" === e.Style?.Type && (this.g_h = e.Style.TidContent; this.cdv = e.Style.StartProgress);
        this.oE0 = e.ResetFromCurrentProgress ?? !1;
        this.uGv = e.LongPressStartActions;
        this.cGv = e.LongPressInterruptedActions;
        this.DFy = e.LongPressSuccessActions;
        this.AzS = e.LongPressProgressActions, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] Init")
    }
    get StyleType()
    {
        return this.rE0
    }
    get TidContent()
    {
        return this.g_h
    }
    get StartProgress()
    {
        return this.cdv
    }
    ActivateRestriction(t, s)
    {
        this.a8S === t && this.h8S === s || (this.ExitRestriction(); this.a8S = t, (this.h8S = s).Enter(t))
    }
    ExitRestriction()
    {
        var t, s;
        this.h8S && (t = this.a8S; s = this.h8S; this.a8S = void 0; this.h8S = void 0, s.Exit(t))
    }
    OnPress()
    {
        !this.bWv || this.IsPressing || this.IsCompleteInternal || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=开始"); this.dGv = !0; this.mGv(this.uGv); this.IsPressing = !0; this.h8S?.Press(this.a8S); this.aE0(); this.oE0 || (this.ntp = 0; this.xXt = 0); this.git = TimerSystem_1.GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME); this.atp?.IsValid() && void 0 === this.htp && (this.htp = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.atp, ControllerHolder_1.ControllerHolder.CameraController.MainModel.ShakeModify, void 0, void 0, !0, !0)); this.eMp(); this.tMp(); this.$Xv(); this.AWv(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnPress"))
    }
    OnRelease()
    {
        this.ofE || (this.oE0 ? this.hE0() : this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnRelease", ["Reset", !this.oE0]))
    }
    hE0()
    {
        this.gGv();
        this.l8S(), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this._8S();
        this.zSp();
        this.JSp();
        this.jXv();
        this.DWv();
        this.xXt <= 0 || this.r1t <= 0 || this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) || (this.nE0 = TimerSystem_1.GameplayTimerSystem.Forever(this.sE0, TimerSystem_1.MIN_TIME))
    }
    aE0()
    {
        this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) && (TimerSystem_1.GameplayTimerSystem.Remove(this.nE0); this.nE0 = void 0)
    }
    OnReset()
    {
        this.ofE = !1;
        this.gGv();
        this.l8S();
        this.ntp = 0;
        this.xXt = 0;
        this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this._8S();
        this.aE0();
        this.zSp();
        this.JSp();
        this.jXv();
        this.DWv()
    }
    nfE()
    {
        var t = this.Entity;
        return !!t && ModelManager_1.ModelManager.InteractionModel.GetInteractEntityIds().includes(t.Id)
    }
    ResolvePendingSuccessAfterEntityUpdate()
    {
        this.ofE && (this.nfE() ? (this.ofE = !1; this.dGv = !1; this.TriggerComplete(); this.mGv(this.DFy); this.l8S(); this._8S(), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0); this.zSp(); this.JSp(); this.jXv(); this.DWv(); this.ZSp(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=完成校验通过")) : this.Reset())
    }
    UzS(t, s)
    {
        if (this.AzS?.length)
            for (const i of this.AzS)
            {
                var e = i.Percentage / 100;
                t < e && e <= s && this.mGv(i.Actions)
            }
    }
    mGv(t)
    {
        var s;
        t?.length && this.Entity && ((s = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id, Protocol_1.Aki.Protocol.TOs.Proto_LongPressInteract)).AddSubParam(0; this.Yxn), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, s, () =>
        {}))
    }
    gGv()
    {
        this.dGv && (this.dGv = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=打断"); this.mGv(this.cGv))
    }
    l8S()
    {
        this.IsPressing && (this.IsPressing = !1; this.h8S?.Release(this.a8S))
    }
    _8S()
    {
        this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git); this.git = void 0)
    }
    async LoadAsset()
    {
        var t = [];
        s = (t.push(this.UWv()); this.stp?.CameraShakeBpPath);
        s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.ltp(s)); this.stp?.LongPressScreenEffect);
        s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.WXv(s)); this.stp?.GamePadVibration?.LongPressingEffect);
        s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.iMp(s; t =>
        {
            this.XSp = t
        }, "长按过程手柄震动效果加载失败")); this.stp?.GamePadVibration?.LongPressFinishedEffect);
        return s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.iMp(s; t =>
        {
            this.YSp = t
        }, "长按完成手柄震动效果加载失败")), (await Promise.all(t)).every(t => t)
    }
    async ltp(s)
    {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s + "_C", UE.Class; t =>
        {
            t?.IsValid() ? (this.atp = t; e.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 80, "长按交互震屏效果加载失败", ["BpPath", s]); e.SetResult(!1))
        }, 100), e.Promise
    }
    async iMp(s, e, i)
    {
        const o = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.KuroForceFeedbackEffect; t =>
        {
            t?.IsValid() ? (e(t); o.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 80, i, ["EffectPath", s]); o.SetResult(!1))
        }, 100), o.Promise
    }
    eMp()
    {
        var t = this.stp?.LongPressSound;
        t && !StringUtils_1.StringUtils.IsEmpty(t) && (t = (0, AudioSystem_1.parseAudioEventPath)(t); this.QSp = AudioSystem_1.AudioSystem.PostEvent(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] PlayLongPressingSound", ["WwiseEvent", t])
    }
    zSp()
    {
        void 0 !== this.QSp && (AudioSystem_1.AudioSystem.ExecuteAction(this.QSp, 0); this.QSp = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] StopLongPressingSound")
    }
    tMp()
    {
        Info_1.Info.IsInGamepad() && this.XSp?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.XSp, void 0, !0, !1, !1, "LongPressInteraction"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] PlayLongPressingForceFeedback")
    }
    JSp()
    {
        Info_1.Info.IsInGamepad() && this.XSp?.IsValid() && (GamepadController_1.GamepadController.StopKuroForceFeedback(this.XSp, void 0), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] StopLongPressingForceFeedback")
    }
    async UWv()
    {
        var t = this.stp?.PlayEffects?.filter(t => !StringUtils_1.StringUtils.IsEmpty(t)) ?? [];
        return 0 !== t.length && (this.bWv = !1; this.PWv.length = 0, await Promise.all(t.map(async t => this.xWv(t))));
        this.bWv = !0
    }
    async xWv(s)
    {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.EffectModelBase; t =>
        {
            t?.IsValid() ? this.PWv.push(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 预加载特效DA失败", ["Path", s]);
            e.SetResult()
        }, 100), e.Promise
    }
    async WXv(s)
    {
        const e = new CustomPromise_1.CustomPromise;
        return this.HXv = void 0, ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.EffectScreenPlayData_C; t =>
        {
            t?.IsValid() ? this.HXv = t : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "长按交互屏幕特效预加载失败", ["EffectPath", s]);
            e.SetResult(!0)
        }, 102), e.Promise
    }
    $Xv()
    {
        var t;
        s = this.stp?.LongPressScreenEffect;
        s && !StringUtils_1.StringUtils.IsEmpty(s) && (this.HXv?.IsValid() ? (t = ModelManager_1.ModelManager.ScreenEffectModel) ? (this.jXv(); this.VXv = t.PlayScreenEffect(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressInteractionProcessor] PlayLongPressingScreenEffect", ["ScreenEffect", s])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 屏幕特效未播放: ScreenEffectModel 不可用", ["ScreenEffect", s]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 屏幕特效资源未就绪，跳过播放", ["ScreenEffect", s]))
    }
    jXv()
    {
        var t;
        void 0 !== this.VXv && ((t = ModelManager_1.ModelManager.ScreenEffectModel) ? (t.EndScreenEffect(this.VXv); this.VXv = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressInteractionProcessor] StopLongPressingScreenEffect")) : this.VXv = void 0)
    }
    AWv()
    {
        var t = this.stp?.PlayEffects;
        if (t?.length)
        {
            this.DWv();
            var s;
            e = Global_1.Global.BaseCharacter;
            if (e?.IsValid())
                for (const i of t) StringUtils_1.StringUtils.IsEmpty(i) || (s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, i, "[LongPressInteractionProcessor] PlayEffects", new EffectContext_1.EffectContext(void 0, e)), EffectSystem_1.EffectSystem.IsValid(s) && (this.LWv.push(s), EffectSystem_1.EffectSystem.GetEffectActor(s)?.K2_AttachToActor(e, void 0, 2, 2, 2, !1)));
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 播放长按特效失败: 取不到玩家")
        }
    }
    DWv()
    {
        if (0 !== this.LWv.length)
        {
            for (const t of this.LWv) EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[LongPressInteractionProcessor] StopEffects", !1);
            this.LWv.length = 0
        }
    }
    ZSp()
    {
        Info_1.Info.IsInGamepad() && this.YSp?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.YSp, void 0, !1, !1, !1, "LongPressInteractionFinished"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] PlayLongPressFinishedForceFeedback")
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map
