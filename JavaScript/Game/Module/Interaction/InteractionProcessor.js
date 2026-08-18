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
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
InputEnums_1 = require("../../Input/InputEnums");
LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine");
OperationRestrictUtils_1 = require("../../LevelGamePlay/OperationRestrict/OperationRestrictUtils");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GamepadController_1 = require("../Gamepad/GamepadController");
class InteractionProcessor
{
    constructor(t, e, s)
    {
        this.InteractionType = "Instant";
        this.IsPressing = !1;
        this.IsCompleteInternal = !1;
        this.Index = 0;
        this.Entity = void 0;
        this.InteractionType = s;
        this.Entity = t;
        this.Index = e
    }
    get IsLongPressing()
    {
        return this.IsLongPressType && this.IsPressing
    }
    get IsLongPressType()
    {
        return "LongPress" === this.InteractionType
    }
    SetTriggerAction(t)
    {}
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
    constructor(t, e)
    {
        super(t, e, "Instant")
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
    constructor(t, e, s)
    {
        super(t, e, "LongPress");
        this.ntp = 0;
        this.xXt = 0;
        this.r1t = 0;
        this.stp = void 0;
        this.rE0 = void 0;
        this.g_h = void 0;
        this.Klv = void 0;
        this.oE0 = !1;
        this.atp = void 0;
        this.htp = void 0;
        this.git = void 0;
        this.nE0 = void 0;
        this.QSp = void 0;
        this.XSp = void 0;
        this.YSp = void 0;
        this.DOv = [];
        this.h3v = void 0;
        this.xOv = !1;
        this.BOv = [];
        this.l3v = void 0;
        this.Vbv = void 0;
        this.Hbv = void 0;
        this.Kay = void 0;
        this.jbv = !1;
        this.u2d = void 0;
        this.sE0 = () =>
        {
            this.ntp = Math.max(0; this.ntp - TimerSystem_1.MIN_TIME);
            this.xXt = MathUtils_1.MathUtils.Clamp(this.ntp / this.r1t, 0, 1);
            this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.xXt);
            this.xXt <= 0 && this.aE0()
        };
        this.sUf = () =>
        {
            this.IsPressing && (this.ntp += TimerSystem_1.MIN_TIME; this.xXt = MathUtils_1.MathUtils.Clamp(this.ntp / this.r1t, 0, 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnLongPressTick", ["Duration";
this.r1t], ["Progress";
this.xXt]); this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange; this.xXt), 1 <= this.xXt) && (this.jbv = !1; this.TriggerComplete(); this.$bv(this.Kay); this.Qay && this.Xay(); this.IsPressing = !1, void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0); this.zSp(); this.JSp(); this._3v(); this.kOv(); this.ZSp())
        };
        this.r1t = s.PressDuration * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.stp = s.PressEffect;
        this.rE0 = s.Style?.Type, "TimeBackInteract" === s.Style?.Type && (this.g_h = s.Style.TidContent; this.Klv = s.Style.StartProgress);
        this.oE0 = s.ResetFromCurrentProgress ?? !1;
        this.Vbv = s.LongPressStartActions;
        this.Hbv = s.LongPressInterruptedActions;
        this.Kay = s.LongPressSuccessActions, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] Init")
    }
    SetTriggerAction(t)
    {
        this.u2d = t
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
        return this.Klv
    }
    OnPress()
    {
        this.xOv && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPress] 阶段=开始"); this.jbv = !0; this.$bv(this.Vbv); this.Qay && this.Yay(); this.IsPressing = !0; this.aE0(); this.oE0 || (this.ntp = 0; this.xXt = 0); this.git = TimerSystem_1.GameplayTimerSystem.Forever(this.sUf, TimerSystem_1.MIN_TIME); this.atp?.IsValid() && void 0 === this.htp && (this.htp = ControllerHolder_1.ControllerHolder.CameraController.PlayCameraShake(this.atp, ControllerHolder_1.ControllerHolder.CameraController.MainModel.ShakeModify, void 0, void 0, !0, !0)); this.eMp(); this.tMp(); this.u3v(); this.GOv(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnPress")
    }
    OnRelease()
    {
        this.oE0 ? this.hE0() : this.OnReset(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] OnRelease", ["Reset", !this.oE0])
    }
    hE0()
    {
        this.Wbv();
        this.IsPressing = !1, void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git); this.git = void 0);
        this.zSp();
        this.JSp();
        this._3v();
        this.kOv();
        this.xXt <= 0 || this.r1t <= 0 || this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) || (this.nE0 = TimerSystem_1.GameplayTimerSystem.Forever(this.sE0, TimerSystem_1.MIN_TIME))
    }
    aE0()
    {
        this.nE0 && TimerSystem_1.GameplayTimerSystem.Has(this.nE0) && (TimerSystem_1.GameplayTimerSystem.Remove(this.nE0); this.nE0 = void 0)
    }
    OnReset()
    {
        this.Wbv();
        this.IsPressing = !1;
        this.ntp = 0;
        this.xXt = 0;
        this.Entity && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnInteractionLongPressProgressChange, 0), void 0 !== this.htp && (ControllerHolder_1.ControllerHolder.CameraController.StopCameraShake(this.htp); this.htp = void 0);
        this.git && TimerSystem_1.GameplayTimerSystem.Has(this.git) && (TimerSystem_1.GameplayTimerSystem.Remove(this.git); this.git = void 0);
        this.aE0();
        this.zSp();
        this.JSp();
        this._3v();
        this.kOv()
    }
    $bv(t)
    {
        var e;
        t?.length && this.Entity && (e = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(t, e, () =>
        {}))
    }
    get Qay()
    {
        return "SwordRiderInteract" === this.rE0
    }
    Yay()
    {
        var t = this.zay();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPress] 御剑长按交互-锁定玩家操作", ["触发键";
this.u2d]), OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictByOption(t)
    }
    Xay()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPress] 御剑长按交互-解锁玩家操作", ["触发键";
this.u2d]), OperationRestrictUtils_1.OperationRestrictUtils.SetOperationRestrictEnableAll()
    }
    zay()
    {
        var t = this.u2d;
        return {
            Type: IAction_1.EPlayerOperationType.DisableModule,
            MoveOption:
            {
                Type: IAction_1.EMoveOperationType.Disable,
                Forward: !1,
                Back: !1,
                Left: !1,
                Right: !1
            },
            SkillOption:
            {
                Type: IAction_1.ESkillOperationType.DisableSection,
                DisplayMode: IAction_1.EDisplayModeInSkillOp.Disable,
                DisableBattleSkill:
                {
                    IsDisablePhantomSkill: t !== InputEnums_1.EInputAction.幻象2,
                    IsDisableCharacterSectionalSkill:
                    {
                        DisableShowClimb: t !== InputEnums_1.EInputAction.攀爬,
                        DisableAttack: t !== InputEnums_1.EInputAction.攻击,
                        DisableDodge: t !== InputEnums_1.EInputAction.闪避,
                        DisableSkill1: t !== InputEnums_1.EInputAction.技能1,
                        DisableUltimateSkill: t !== InputEnums_1.EInputAction.大招,
                        DisableExploreInput: t !== InputEnums_1.EInputAction.幻象1,
                        DisableLock: t !== InputEnums_1.EInputAction.锁定目标,
                        DisableAim: t !== InputEnums_1.EInputAction.瞄准,
                        DisableJump: t !== InputEnums_1.EInputAction.跳跃,
                        DisableSwitchRole1: t !== InputEnums_1.EInputAction.切换角色1,
                        DisableSwitchRole2: t !== InputEnums_1.EInputAction.切换角色2,
                        DisableSwitchRole3: t !== InputEnums_1.EInputAction.切换角色3
                    }
                },
                DisableSwitchRole: !0
            },
            CameraOption:
            {
                Type: IAction_1.ECameraOperationType.Disable
            },
            UiOption:
            {
                Type: IAction_1.EUiOperationType.Disable
            },
            SceneInteractionOption:
            {
                Type: IAction_1.ESceneInteractionOperationType.Enable
            }
        }
    }
    Wbv()
    {
        this.jbv && (this.jbv = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Interaction", 101, "[LongPress] 阶段=打断"); this.$bv(this.Hbv); this.Qay) && this.Xay()
    }
    async LoadAsset()
    {
        var t = [];
        e = (t.push(this.qOv()); this.stp?.CameraShakeBpPath);
        e = (e && !StringUtils_1.StringUtils.IsEmpty(e) && t.push(this.ltp(e)); this.stp?.LongPressScreenEffect);
        e = (e && !StringUtils_1.StringUtils.IsEmpty(e) && t.push(this.c3v(e)); this.stp?.GamePadVibration?.LongPressingEffect);
        e = (e && !StringUtils_1.StringUtils.IsEmpty(e) && t.push(this.iMp(e; t =>
        {
            this.XSp = t
        }, "长按过程手柄震动效果加载失败")); this.stp?.GamePadVibration?.LongPressFinishedEffect);
        return e && !StringUtils_1.StringUtils.IsEmpty(e) && t.push(this.iMp(e; t =>
        {
            this.YSp = t
        }, "长按完成手柄震动效果加载失败")), (await Promise.all(t)).every(t => t)
    }
    async ltp(e)
    {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(e + "_C", UE.Class; t =>
        {
            t?.IsValid() ? (this.atp = t; s.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 80, "长按交互震屏效果加载失败", ["BpPath", e]); s.SetResult(!1))
        }, 100), s.Promise
    }
    async iMp(e, s, i)
    {
        const o = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.KuroForceFeedbackEffect; t =>
        {
            t?.IsValid() ? (s(t); o.SetResult(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 80, i, ["EffectPath", e]); o.SetResult(!1))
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
    async qOv()
    {
        var t = this.stp?.PlayEffects?.filter(t => !StringUtils_1.StringUtils.IsEmpty(t)) ?? [];
        return 0 !== t.length && (this.xOv = !1; this.BOv.length = 0, await Promise.all(t.map(async t => this.OOv(t))));
        this.xOv = !0
    }
    async OOv(e)
    {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.EffectModelBase; t =>
        {
            t?.IsValid() ? this.BOv.push(t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 101, "[LongPressInteractionProcessor] 预加载特效DA失败", ["Path", e]);
            s.SetResult()
        }, 100), s.Promise
    }
    async c3v(e)
    {
        const s = new CustomPromise_1.CustomPromise;
        return this.l3v = void 0, ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.EffectScreenPlayData_C; t =>
        {
            t?.IsValid() ? this.l3v = t : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 101, "长按交互屏幕特效预加载失败", ["EffectPath", e]);
            s.SetResult(!0)
        }, 102), s.Promise
    }
    u3v()
    {
        var t;
        e = this.stp?.LongPressScreenEffect;
        e && !StringUtils_1.StringUtils.IsEmpty(e) && (this.l3v?.IsValid() ? (t = ModelManager_1.ModelManager.ScreenEffectModel) ? (this._3v(); this.h3v = t.PlayScreenEffect(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 101, "[LongPressInteractionProcessor] PlayLongPressingScreenEffect", ["ScreenEffect", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 101, "[LongPressInteractionProcessor] 屏幕特效未播放: ScreenEffectModel 不可用", ["ScreenEffect", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 101, "[LongPressInteractionProcessor] 屏幕特效资源未就绪，跳过播放", ["ScreenEffect", e]))
    }
    _3v()
    {
        var t;
        void 0 !== this.h3v && ((t = ModelManager_1.ModelManager.ScreenEffectModel) ? (t.EndScreenEffect(this.h3v); this.h3v = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 101, "[LongPressInteractionProcessor] StopLongPressingScreenEffect")) : this.h3v = void 0)
    }
    GOv()
    {
        var t = this.stp?.PlayEffects;
        if (t?.length)
        {
            this.kOv();
            var e;
            s = Global_1.Global.BaseCharacter;
            if (s?.IsValid())
                for (const i of t) StringUtils_1.StringUtils.IsEmpty(i) || (e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, i, "[LongPressInteractionProcessor] PlayEffects", new EffectContext_1.EffectContext(void 0, s)), EffectSystem_1.EffectSystem.IsValid(e) && (this.DOv.push(e), EffectSystem_1.EffectSystem.GetEffectActor(e)?.K2_AttachToActor(s, void 0, 2, 2, 2, !1)));
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 101, "[LongPressInteractionProcessor] 播放长按特效失败: 取不到玩家")
        }
    }
    kOv()
    {
        if (0 !== this.DOv.length)
        {
            for (const t of this.DOv) EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.StopEffectById(t, "[LongPressInteractionProcessor] StopEffects", !1);
            this.DOv.length = 0
        }
    }
    ZSp()
    {
        Info_1.Info.IsInGamepad() && this.YSp?.IsValid() && (GamepadController_1.GamepadController.PlayKuroForceFeedback(this.YSp, void 0, !1, !1, !1, "LongPressInteractionFinished"), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Interaction", 80, "[LongPressInteractionProcessor] PlayLongPressFinishedForceFeedback")
    }
}
exports.LongPressInteractionProcessor = LongPressInteractionProcessor;
//# sourceMappingURL=InteractionProcessor.js.map
