"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineController = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine");
HelpController_1 = require("../../Module/Help/HelpController");
TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils");
InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../Ui/UiManager");
DollGrabDefine_1 = require("./DollGrabDefine");
class DollGrabMachineController extends ControllerBase_1.ControllerBase
{
    static get IsGameplayReady()
    {
        return this.eD0
    }
    static get IsEndlessMode()
    {
        return this.Dhp?.IsEndlessMode ?? !1
    }
    static get LeaveDollCount()
    {
        return this.Dhp?.LeaveDollCount ?? 0
    }
    static get CurrentDropItemList()
    {
        return this.Dhp?.CurrentDropItemList
    }
    static get PlayCost()
    {
        return this.Dhp?.PlayCost ?? 0
    }
    static get HasGrabbingActor()
    {
        return this.Dhp?.HasGrabbingActor ?? !1
    }
    static get ClawState()
    {
        return this.Dhp?.ClawState?.ClawState
    }
    static get IsDangerousCountdown()
    {
        return this.y0v
    }
    static get EndlessRewardData()
    {
        return this.Dhp?.EndlessRewardData
    }
    static get CurrentDollGrabMachineComponent()
    {
        return this.Dhp
    }
    static OnInit()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[DollGrabMachineController] 初始化"), ModelManager_1.ModelManager.DollGrabModel.LoadDollGrabMachineGlobalConfig();
        this.PauseTick(), !0
    }
    static RegisterDollGrabMachine(e)
    {
        this.I10.has(e) || (this.I10.add(e), ModelManager_1.ModelManager.DollGrabModel.LoadDollGrabClawSequence(this.T10))
    }
    static UnregisterDollGrabMachine(e)
    {
        this.I10.has(e) && (this.I10.delete(e); this.Dhp === e && this.oQv && this.PreExitDollGrabMachine("Exception"); 0 === this.I10.size) && (ModelManager_1.ModelManager.DollGrabModel.DollGrabClawSequence = void 0)
    }
    static StartDollGrabMachine(e)
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.TargetDollGrabMachineId);
        t && t.Entity ? (this.Dhp = t.Entity.GetComponent(378); this.Dhp ? (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.nMy) || EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity; this.nMy), t.Entity.GetComponent(222) ? (this.Dhp.StartDissolve(), TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("DollGrabMachineView"); this.IsEndlessMode && ControllerHolder_1.ControllerHolder.GuideController.TryStartGuide(DollGrabDefine_1.GUIDE_GROUP_ID_ENDLESS_MODE) ? (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupFinished; this.dDe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupBreak; this.dDe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GuideGroupRest; this.dDe)) : this.dDe(DollGrabDefine_1.GUIDE_GROUP_ID_ENDLESS_MODE), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s)) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachineInternal] 娃娃机实体没有SceneItemActorComponent组件")) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachine] 娃娃机实体没有SceneItemDollGrabMachineComponent组件", ["entityId", e.TargetDollGrabMachineId])) : Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachine] 娃娃机实体不存在", ["entityId", e.TargetDollGrabMachineId])
    }
    static RegisterTick(e)
    {
        this.CLp.has(e) || (this.CLp.add(e); this.ResumeTick())
    }
    static UnregisterTick(e)
    {
        this.CLp.has(e) && (this.CLp.delete(e); 0 === this.CLp.size) && this.PauseTick()
    }
    static CheckRegisterTick(e)
    {
        return this.CLp.has(e)
    }
    static OnTick(e)
    {
        super.OnTick(e);
        this.eD0 && (this.mLp -= e; this.tD0 -= e; this.tD0 < 0 && (this.tD0 = 0); this.mLp <= 0 ? this.PreExitDollGrabMachine("TimeUp") : (this.mLp < ModelManager_1.ModelManager.DollGrabModel.DangerousCountdown && !this.IsDangerousCountdown && (this.S0v(!0); this.y0v = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown, !0)); this.mLp >= ModelManager_1.ModelManager.DollGrabModel.DangerousCountdown && this.IsDangerousCountdown && (this.S0v(!1); this.y0v = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDangerousCountdown, !1))));
        for (const t of this.CLp) t.ExecuteTick(e)
    }
    static OnClickMoveInput(e, t)
    {
        if (this.IsAllowMoveInput())
            if (0 !== this.Dhp.ClawState?.ClawState && 4 !== this.Dhp.ClawState?.ClawState && 3 !== this.Dhp.ClawState?.ClawState) this.Dhp.ClawMoveDirection.Y = 0;
        this.Dhp.ClawMoveDirection.X = 0;
        this.ESm.clear();
        else
        {
            0 === t ? this.ESm.add(e) : this.ESm.delete(e);
            this.Dhp.ClawMoveDirection.Y = 0;
            this.Dhp.ClawMoveDirection.X = 0;
            for (const i of this.ESm) switch (i)
            {
                case "向前移动":
                    --this.Dhp.ClawMoveDirection.Y;
                    break;
                case "向后移动":
                    this.Dhp.ClawMoveDirection.Y += 1;
                    break;
                case "向左移动":
                    --this.Dhp.ClawMoveDirection.X;
                    break;
                case "向右移动":
                    this.Dhp.ClawMoveDirection.X += 1
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[OnClickMoveInput] 按下按键", ["name", e], ["actionType", t], ["PressedKey", Array.from(this.ESm)], ["ClawMoveDirection.X";
this.Dhp.ClawMoveDirection.X], ["ClawMoveDirection.Y";
this.Dhp.ClawMoveDirection.Y])
        }
    }
    static OnAxisMoveInput(e, t)
    {
        this.IsAllowMoveInput() && (0 !== this.Dhp.ClawState?.ClawState && 4 !== this.Dhp.ClawState?.ClawState && 3 !== this.Dhp.ClawState?.ClawState ? (this.Dhp.ClawMoveDirection.Y = 0; this.Dhp.ClawMoveDirection.X = 0; this.ESm.clear()) : e === InputMappingsDefine_1.axisMappings.NavigationTopDown || e === InputMappingsDefine_1.axisMappings.UiMoveForward ? this.Dhp.ClawMoveDirection.Y = -t : e !== InputMappingsDefine_1.axisMappings.NavigationLeftRight && e !== InputMappingsDefine_1.axisMappings.UiMoveRight || (this.Dhp.ClawMoveDirection.X = t))
    }
    static IsAllowMoveInput()
    {
        return this.eD0 && void 0 !== this.Dhp
    }
    static OnClickStart()
    {
        var e;
        !this.pct && this.Dhp && ((e = Protocol_1.Aki.Protocol.w40.create()).Ox0 = this.Dhp.Entity.GetComponent(0).GetCreatureDataId(); this.pct = !0, Net_1.Net.Call(22346, e; e =>
        {
            if (this.pct = !1, void 0 !== e) switch (e.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                    this.oQv = !0;
                    this.IsEndlessMode || AudioSystem_1.AudioSystem.PostEvent("play_interact_crane_game_ui_insert_coin_01"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineStartCoolDown; this.Uhp);
                    break;
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrNotEnoughItem:
                    var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(527);
                    t.FunctionMap.set(1, () =>
                    {
                        this.PreExitDollGrabMachine("Exit")
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t), Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachine] 玩家贝币不足");
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachine] 开启玩法请求失败", ["errorCode", e.Q4n])
            }
        }))
    }
    static OnClickGrab()
    {
        this.eD0 && this.Dhp && 0 === this.Dhp.ClawState?.ClawState && (AudioSystem_1.AudioSystem.PostEvent("play_nteract_crane_game_crane_open"); this.Dhp.ChangeClawState(3))
    }
    static PreExitDollGrabMachine(t; e = !1)
    {
        if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachine] 准备退出玩法", ["reason", t], ["isRequesting";
this.pct], ["isGameplayReadyInternal";
this.eD0]); this.pct || !this.Dhp) this.pct && this.Dhp && (this.HBy = t);
        else if (this.eD0 || this.oQv)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachine] 退出玩法", ["reason", t]);
            const i = () =>
            {
                var e = Protocol_1.Aki.Protocol.C10.create();
                e.Ox0 = this.Dhp.Entity.GetComponent(0).GetCreatureDataId();
                this.pct = !0, Net_1.Net.Call(17493, e; e =>
                {
                    this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[OnClickEsc] Proto_DollGrabStopRequest", ["errorCode", e.Q4n]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachine] 退出玩法成功", ["reason", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineEnd, t); this.Dhp?.OnStopDollGrabMachine(e); this.eD0 = !1; this.ESm.clear(); this.mLp = 0; this.gLp = 0; this.tD0 = 0; this.oQv = !1; this.HBy = void 0; this.S0v(!1); this.y0v = !1, "Exception" === t) && this.ExitDollGrabMachine()
                })
            };
            e ? (this.pct = !0, (e = Protocol_1.Aki.Protocol.D_0.create()).Ox0 = this.Dhp.Entity.GetComponent(0).GetCreatureDataId(), Net_1.Net.Call(23827, e; e =>
            {
                this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[PauseDollGrabMachine] Proto_DollGrabPauseEndRequest fail", ["errorCode", e.Q4n]) : (this.ResumeTick(); this.Dhp.ResumeDollGrabMachine(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineResume), i()))
            })) : i()
        }
        else "Exit" !== t && "Exception" !== t || this.ExitDollGrabMachine()
    }
    static ExitDollGrabMachine()
    {
        var e;
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.fLp) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd; this.fLp);
        this.Dhp && this.Dhp.Entity && (this.Dhp.StopDissolve(); e = this.Dhp.Entity.GetComponent(0).GetPbDataId(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged, e, !1); e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)) && EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.nMy) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.RemoveEntity; this.nMy), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView; this.J2y) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.J2y), UiManager_1.UiManager.IsViewOpen("DollGrabMachineView") && UiManager_1.UiManager.CloseView("DollGrabMachineView"), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTeamLivingStateChange; this.t$s), ModelManager_1.ModelManager.DollGrabModel.ExecuteRestorePlayerCamera(DollGrabDefine_1.DOLL_GRAB_MACHINE_CAMERA_REASON, () =>
        {
            this.Okv()
        })
    }
    static RestartDollGrabMachine()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineRestart)
    }
    static get RemainingTime()
    {
        return this.mLp
    }
    static get RemainingTimeLimit()
    {
        return this.gLp
    }
    static get AddRemainingTime()
    {
        return this.tD0
    }
    static PauseDollGrabMachine(t = !1)
    {
        var e;
        this.Dhp && !this.pct && (this.eD0 ? (this.pct = !0, (e = Protocol_1.Aki.Protocol.A_0.create()).Ox0 = this.Dhp.Entity.GetComponent(0).GetCreatureDataId(), Net_1.Net.Call(19546, e; e =>
        {
            this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[PauseDollGrabMachine] Proto_DollGrabPauseStartRequest fail", ["errorCode", e.Q4n]) : (this.PauseTick(); this.Dhp.PauseDollGrabMachine(), t ? this.IsEndlessMode ? (HelpController_1.HelpController.OpenHelpById(DollGrabDefine_1.HELP_ID_ENDLESS_MODE); this.BcS("HelpGuideView")) : (UiManager_1.UiManager.OpenView("DollGrabMachineHelpInfoView"); this.BcS("DollGrabMachineHelpInfoView")) : UiManager_1.UiManager.OpenView("DollGrabMachinePauseView"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachinePause)))
        })) : t ? this.IsEndlessMode ? HelpController_1.HelpController.OpenHelpById(DollGrabDefine_1.HELP_ID_ENDLESS_MODE) : UiManager_1.UiManager.OpenView("DollGrabMachineHelpInfoView") : this.PreExitDollGrabMachine("Exit"))
    }
    static ResumeDollGrabMachine()
    {
        var e;
        this.eD0 && this.Dhp && !this.pct && (this.pct = !0, (e = Protocol_1.Aki.Protocol.D_0.create()).Ox0 = this.Dhp.Entity.GetComponent(0).GetCreatureDataId(), Net_1.Net.Call(23827, e; e =>
        {
            this.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[PauseDollGrabMachine] Proto_DollGrabPauseEndRequest fail", ["errorCode", e.Q4n]) : (this.ResumeTick(); this.Dhp.ResumeDollGrabMachine(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineResume), void 0 !== this.HBy && (this.PreExitDollGrabMachine(this.HBy); this.HBy = void 0)))
        }))
    }
    static BcS(i)
    {
        const o = (e, t) =>
        {
            e === i && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, o); this.Zev(e, t))
        };
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, o)
    }
    static S0v(e)
    {
        var t = ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.倒计时屏幕特效.ToAssetPathName();
        0 !== t.length && (e && void 0 === this.Lod && this.Dhp ? this.Lod = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.Dhp.ActorTransform, t, "[DollGrabMachineController.ToggleScreenEffect] 开启屏幕特效", new EffectContext_1.EffectContext(this.Dhp.Entity.Id)) : e || void 0 === this.Lod || (EffectSystem_1.EffectSystem.StopEffectById(this.Lod, "[DollGrabMachineController.ToggleScreenEffect] 停止屏幕特效", !0); this.Lod = void 0))
    }
    static Okv()
    {
        this.Dhp && (this.Dhp.MainDollActor ? (ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.SetUiActive(!1), ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(8, 3, "SimpleLevelSequenceProcess"; this.Fkv, ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.黑幕淡入时间 ?? 0, IAction_1.EFadeInScreenShowType.Black)) : this.Dhp = void 0)
    }
    static Nkv()
    {
        var e;
        this.gTl && this.Dhp && this.Dhp.MainDollActor && (Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[DollGrabMachineController] OnStartShowGrabSequenceInternal 绑定 播放"), (e = UE.NewArray(UE.Actor)).Add(this.Dhp.MainDollActor); this.Dhp.ToggleShowMainDollActor(!0, !1); this.gTl.SetBindingByTag(new UE.FName("WaWa"), e), e.Empty(); this.Vkv = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.GetUnBoundSceneCamera(1); this.Vkv.IsKeepUi = !1; this.Vkv.FadeIn = 0; this.Vkv.FadeOut = 0, e.Add(this.Vkv.Camera); this.gTl.SetBindingByTag(new UE.FName("SequenceCamera"), e), e.Empty(); this.gTl.SequencePlayer?.OnFinished.Add(this.Hkv), (e = ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig) && 0 < e.黑幕持续时间 ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(8, "SimpleLevelSequenceProcess", void 0, ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig?.黑幕淡出时间 ?? 0)
        }, 1e3 * e.黑幕持续时间) : ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(8, "SimpleLevelSequenceProcess", void 0, e?.黑幕淡出时间 ?? 0); 3 === ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode ? ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.EnterSceneSubCamera(this.Vkv) : ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(3, 0, 0, 0); this.Vkv.IsBinding = !0; this.gTl.SequencePlayer?.Play())
    }
}
exports.DollGrabMachineController = DollGrabMachineController, (_a = DollGrabMachineController).Dhp = void 0;
DollGrabMachineController.ESm = new Set;
DollGrabMachineController.eD0 = !1;
DollGrabMachineController.oQv = !1;
DollGrabMachineController.pct = !1;
DollGrabMachineController.I10 = new Set;
DollGrabMachineController.CLp = new Set;
DollGrabMachineController.gLp = 0;
DollGrabMachineController.mLp = 0;
DollGrabMachineController.tD0 = 0;
DollGrabMachineController.Lod = void 0;
DollGrabMachineController.y0v = !1;
DollGrabMachineController.gTl = void 0;
DollGrabMachineController.Vkv = void 0;
DollGrabMachineController.HBy = void 0;
DollGrabMachineController.T10 = () =>
{
    for (const e of _a.I10) e.OnClawSequenceLoaded()
};
DollGrabMachineController.dDe = e =>
{
    e === DollGrabDefine_1.GUIDE_GROUP_ID_ENDLESS_MODE && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupFinished, _a.dDe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupFinished, _a.dDe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupBreak, _a.dDe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupBreak, _a.dDe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.GuideGroupRest, _a.dDe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GuideGroupRest, _a.dDe), UiManager_1.UiManager.OpenView("DollGrabMachineView"), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, _a.J2y) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, _a.J2y); e = _a.Dhp.Entity.GetComponent(0).GetPbDataId(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineGameplayStateChanged, e, !0))
};
DollGrabMachineController.Uhp = () =>
{
    var e = Protocol_1.Aki.Protocol.Nfp.create();
    e.Ox0 = _a.Dhp.Entity.GetComponent(0).GetCreatureDataId();
    _a.pct = !0;
    _a.oQv = !1, Net_1.Net.Call(16837, e; e =>
    {
        _a.pct = !1, void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("DollGrabMachine", 94, "[StartDollGrabMachine] 开启玩法请求失败", ["errorCode", e.Q4n]) : (_a.eD0 = !0, _a.Dhp.OnStartDollGrabMachine(); _a.mLp = 1e3 * _a.Dhp.TimeLimit; _a.gLp = _a.mLp, UiManager_1.UiManager.OpenView("DollGrabFloatCountDownView"), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, _a.fLp) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRemainingTimeAdd, _a.fLp)))
    })
};
DollGrabMachineController.fLp = e =>
{
    _a.mLp += e, _a.tD0 += e, _a.mLp > _a.gLp && (_a.tD0 -= _a.mLp - _a.gLp; _a.mLp = _a.gLp), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[OnAddRemainingTime] 剩余时间增加", ["addTime", e], ["RemainingTime", _a.mLp])
};
DollGrabMachineController.Zev = (e, t) =>
{
    !_a.eD0 || "DollGrabMachineHelpInfoView" !== e && "HelpGuideView" !== e || _a.ResumeDollGrabMachine()
};
DollGrabMachineController.Fkv = () =>
{
    var e, t;
    _a.Dhp && _a.Dhp.MainDollActor && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DollGrabMachine", 94, "[DollGrabMachineController] OnStartShowGrabSequenceInternal 构建Director"); e = new UE.TransformDouble, MathUtils_1.MathUtils.CommonTempVector.FromUeVector(ModelManager_1.ModelManager.DollGrabModel.DollGrabMachineGlobalConfig.阿布展示播放位置), MathUtils_1.MathUtils.CommonTempVector.FromUeVector(_a.Dhp.ActorTransform.GetRotation().RotateVector(MathUtils_1.MathUtils.CommonTempVector.ToUeVectorOld())), MathUtils_1.MathUtils.CommonTempVector2.FromUeVector(_a.Dhp.ActorTransform.GetLocation()), MathUtils_1.MathUtils.CommonTempVector2.Addition(MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.CommonTempVector); e.SetTranslation(MathUtils_1.MathUtils.CommonTempVector.ToUeVector()); t = ActorSystem_1.ActorSystem.Get(UE.KuroLevelSequenceActor.StaticClass(), e, void 0, !1)) && (_a.gTl = t, _a.gTl.SetSequence(ModelManager_1.ModelManager.DollGrabModel.DollGrabShowSequence); t = _a.gTl.DefaultInstanceData; _a.gTl.bOverrideInstanceData = !0; t.TransformOrigin = e.op_ToTransform(); t.TransformOriginActor = _a.gTl; _a.gTl.DefaultInstanceData = t, _a.Nkv())
};
DollGrabMachineController.Hkv = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[DollGrabMachineController] OnStartShowGrabSequenceInternal 播放结束"), ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(8, 3, "SimpleLevelSequenceProcess", () =>
    {
        _a.gTl.SequencePlayer?.OnFinished.Remove(_a.Hkv), ActorSystem_1.ActorSystem.Put("DollGrabMachineController.ShowSequenceActorFinish", _a.gTl);
        _a.gTl = void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.PlayerComponent.ExitSceneSubCamera(_a.Vkv), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.RemoveBoundSceneCamera(_a.Vkv);
        _a.Vkv = void 0, _a.Dhp.ToggleShowMainDollActor(!1, !0);
        const e = ModelManager_1.ModelManager.DollGrabModel?.DollGrabMachineGlobalConfig;
        e && 0 < e.黑幕持续时间 ? TimerSystem_1.TimerSystem.Delay(() =>
        {
            ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(8, "SimpleLevelSequenceProcess", _a.jkv, e.黑幕淡出时间 ?? 0)
        }, 1e3 * e.黑幕持续时间) : ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(8, "SimpleLevelSequenceProcess", _a.jkv, e?.黑幕淡出时间 ?? 0)
    }, 0, IAction_1.EFadeInScreenShowType.Black)
};
DollGrabMachineController.jkv = () =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "[DollGrabMachineController] OnStartShowGrabSequenceInternal 关闭退出黑幕");
    _a.Dhp = void 0, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera.DisplayComponent.SetUiActive(!0)
}, DollGrabMachineController.t$s = (e, t, i) =>
{
    e && 1 === t && 2 === i && (_a.PreExitDollGrabMachine("Exception"), Log_1.Log.CheckInfo()) && Log_1.Log.Info("DollGrabMachine", 94, "OnTeamLivingStateChange 角色死亡，关闭抓娃娃机")
};
DollGrabMachineController.nMy = (e, t) =>
{
    t.Entity === _a.Dhp.Entity && (Log_1.Log.CheckInfo() && Log_1.Log.Info("DollGrabMachine", 94, "OnDollGrabEntityDestroy 实体销毁，关闭抓娃娃机"), ControllerHolder_1.ControllerHolder.DollGrabMachineController.PreExitDollGrabMachine("Exception"), EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.RemoveEntity, _a.nMy))
};
DollGrabMachineController.J2y = e =>
{
    "DollGrabMachineView" === e && _a.PreExitDollGrabMachine("Exit")
};
//# sourceMappingURL=DollGrabMachineController.js.map
