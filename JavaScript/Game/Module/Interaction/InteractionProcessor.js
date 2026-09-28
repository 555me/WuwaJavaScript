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
        this.EWv = [];
        this.KXv = void 0;
        this.IWv = !1;
        this.TWv = [];
        this.QXv = void 0;
        this.uGv = void 0;
        this.cGv = void 0;
        this.rxy = void 0;
        this.sRS = void 0;
        this.dGv = !1;
        this.JLM = !1;
        this.ISS = void 0;
        this.TSS = void 0;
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
this.xXt]); this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.xXt); this.aRS(t; this.xXt), 1 <= this.xXt) && (this.LSS(); this.JLM = !0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=等待完成校验")
        };
        this.Yxn = i;
        this.r1t = e.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.stp = e.PressEffect;
        this.rE0 = e.Style?.Type, "TimeBackInteract" === e.Style?.Type && (this.g_h = e.Style.TidContent; this.cdv = e.Style.StartProgress);
        this.oE0 = e.ResetFromCurrentProgress ?? !1;
        this.uGv = e.LongPressStartActions;
        this.cGv = e.LongPressInterruptedActions;
        this.rxy = e.LongPressSuccessActions;
        this.sRS = e.LongPressProgressActions, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] Init")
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
        this.ISS === t && this.TSS === s || (this.ExitRestriction(); this.ISS = t, (this.TSS = s).Enter(t))
    }
    ExitRestriction()
    {
        var t, s;
        this.TSS && (t = this.ISS; s = this.TSS; this.ISS = void 0; this.TSS = void 0, s.Exit(t))
    }
    OnPress()
    {
        !this.IWv || this.IsPressing || this.IsCompleteInternal || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=开始"); this.dGv = !0; this.mGv(this.uGv); this.IsPressing = !0; this.TSS?.Press(this.ISS); this.aE0(); this.oE0 || (this.ntp = 0; this.xXt = 0); this.git = TimerSystem_1.GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME); this.atp?.IsValid() && void 0 === this.htp && (this.htp = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.atp, ControllerHolder_1.ControllerHolder.CameraController.MainModel.ShakeModify, void 0, void 0, !0, !0)); this.eMp(); this.tMp(); this.YXv(); this.wWv(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnPress"))
    }
    OnRelease()
    {
        this.JLM || (this.oE0 ? this.hE0() : this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnRelease", ["Reset", !this.oE0]))
    }
    hE0()
    {
        this.gGv();
        this.RSS(), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this.LSS();
        this.zSp();
        this.JSp();
        this.XXv();
        this.RWv();
        this.xXt <= 0 || this.r1t <= 0 || this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) || (this.nE0 = TimerSystem_1.GameplayTimerSystem.Forever(this.sE0, TimerSystem_1.MIN_TIME))
    }
    aE0()
    {
        this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) && (TimerSystem_1.GameplayTimerSystem.Remove(this.nE0); this.nE0 = void 0)
    }
    OnReset()
    {
        this.JLM = !1;
        this.gGv();
        this.RSS();
        this.ntp = 0;
        this.xXt = 0;
        this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this.LSS();
        this.aE0();
        this.zSp();
        this.JSp();
        this.XXv();
        this.RWv()
    }
    ZLM()
    {
        var t = this.Entity;
        return !!t && ModelManager_1.ModelManager.InteractionModel.GetInteractEntityIds().includes(t.Id)
    }
    ResolvePendingSuccessAfterEntityUpdate()
    {
        this.JLM && (this.ZLM() ? (this.JLM = !1; this.dGv = !1; this.TriggerComplete(); this.mGv(this.rxy); this.RSS(); this.LSS(), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0); this.zSp(); this.JSp(); this.XXv(); this.RWv(); this.ZSp(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 102, "[LongPress] 阶段=完成校验通过")) : this.Reset())
    }
    aRS(t, s)
    {
        if (this.sRS?.length)
            for (const i of this.sRS)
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
    RSS()
    {
        this.IsPressing && (this.IsPressing = !1; this.TSS?.Release(this.ISS))
    }
    LSS()
    {
        this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git); this.git = void 0)
    }
    async LoadAsset()
    {
        var t = [];
        s = (t.push(this.LWv()); this.stp?.CameraShakeBpPath);
        s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.ltp(s)); this.stp?.LongPressScreenEffect);
        s = (s && !StringUtils_1.StringUtils.IsEmpty(s) && t.push(this.zXv(s)); this.stp?.GamePadVibration?.LongPressingEffect);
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
    async LWv()
    {
        var t = this.stp?.PlayEffects?.filter(t => !StringUtils_1.StringUtils.IsEmpty(t)) ?? [];
        return 0 !== t.length && (this.IWv = !1; this.TWv.length = 0, await Promise.all(t.map(async t => this.bWv(t))));
        this.IWv = !0
    }
    async bWv(s)
    {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.EffectModelBase; t =>
        {
            t?.IsValid() ? this.TWv.push(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 预加载特效DA失败", ["Path", s]);
            e.SetResult()
        }, 100), e.Promise
    }
    async zXv(s)
    {
        const e = new CustomPromise_1.CustomPromise;
        return this.QXv = void 0, ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.EffectScreenPlayData_C; t =>
        {
            t?.IsValid() ? this.QXv = t : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "长按交互屏幕特效预加载失败", ["EffectPath", s]);
            e.SetResult(!0)
        }, 102), e.Promise
    }
    YXv()
    {
        var t;
        s = this.stp?.LongPressScreenEffect;
        s && !StringUtils_1.StringUtils.IsEmpty(s) && (this.QXv?.IsValid() ? (t = ModelManager_1.ModelManager.ScreenEffectModel) ? (this.XXv(); this.KXv = t.PlayScreenEffect(s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressInteractionProcessor] PlayLongPressingScreenEffect", ["ScreenEffect", s])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 屏幕特效未播放: ScreenEffectModel 不可用", ["ScreenEffect", s]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 屏幕特效资源未就绪，跳过播放", ["ScreenEffect", s]))
    }
    XXv()
    {
        var t;
        void 0 !== this.KXv && ((t = ModelManager_1.ModelManager.ScreenEffectModel) ? (t.EndScreenEffect(this.KXv); this.KXv = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 102, "[LongPressInteractionProcessor] StopLongPressingScreenEffect")) : this.KXv = void 0)
    }
    wWv()
    {
        var t = this.stp?.PlayEffects;
        if (t?.length)
        {
            this.RWv();
            var s;
            e = Global_1.Global.BaseCharacter;
            if (e?.IsValid())
                for (const i of t) StringUtils_1.StringUtils.IsEmpty(i) || (s = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, i, "[LongPressInteractionProcessor] PlayEffects", new EffectContext_1.EffectContext(void 0, e)), EffectSystem_1.EffectSystem.IsValid(s) && (this.EWv.push(s), EffectSystem_1.EffectSystem.GetEffectActor(s)?.K2_AttachToActor(e, void 0, 2, 2, 2, !1)));
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 102, "[LongPressInteractionProcessor] 播放长按特效失败: 取不到玩家")
        }
    }
    RWv()
    {
        if (0 !== this.EWv.length)
        {
            for (const t of this.EWv) EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[LongPressInteractionProcessor] StopEffects", !1);
            this.EWv.length = 0
        }
    }
    ZSp()
    {
        Info_1.Info.IsInGamepad() && this.YSp?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.YSp, void 0, !1, !1, !1, "LongPressInteractionFinished"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] PlayLongPressFinishedForceFeedback")
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map
