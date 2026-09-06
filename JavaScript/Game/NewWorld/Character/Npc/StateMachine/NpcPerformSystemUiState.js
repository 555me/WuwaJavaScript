"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPerformSystemUiState = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Time_1 = require("../../../../../Core/Common/Time");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
CharacterNameDefines_1 = require("../../Common/CharacterNameDefines");
NpcPerformBaseState_1 = require("./NpcPerformBaseState");
NpcPerformSequence_1 = require("./NpcPerformSequence/NpcPerformSequence");
STAND_BY_MONTAGE_CD = 20;
SWITCH_MONATGE_CD = 2e3;
class MontageInfo
{
    constructor(t)
    {
        var e;
        this.Path = void 0;
        this.Asset = void 0;
        this.State = void 0;
        this.Duration = void 0, "string" == typeof t || void 0 === t ? this.Path = t : "Asset" === t.Type ? this.Path = t.Asset : "Registered" === t.Type && (e = t.MontageId.MontageId; t = t.MontageId.IsAbp ? ModelManager_1.ModelManager.PlotModel.GetAbpMontageConfig(e) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(e); this.Path = t?.ActionMontage; this.State = {
            InitStateName: t?.InitState,
            EndStateName: t?.EndState
        })
    }
    TryLoadAsset()
    {
        this.Asset?.IsValid() || MontageInfo.IsPathValid(this.Path) && ResourceSystem_1.ResourceSystem.LoadAsync(this.Path, UE.AnimMontage; t =>
        {
            t?.IsValid() && (this.Asset = t)
        })
    }
    static IsPathValid(t)
    {
        return void 0 !== t && "" !== t && "None" !== t && "Empty" !== t
    }
}
class NpcShopPerformParams
{
    constructor()
    {
        this.EnterMontageInfo = void 0;
        this.StandByMontageInfo = void 0;
        this.ShopSuccessMontageInfo = void 0;
        this.SwitchMusicMontageInfo = void 0;
        this.ExitMontageInfo = void 0;
        this.DeliverSuccessMontageInfo = void 0;
        this.CompleteMontageInfo = void 0;
        this.FirstDollMontageInfo = void 0;
        this.SubsequentDollMontageInfo = void 0;
        this.FirstDollPartMontageInfo = void 0;
        this.SubsequentDollPartMontageInfo = void 0;
        this.EnterFlow = void 0;
        this.ShopSuccessFlow = void 0;
        this.ShopFailedFlow = void 0;
        this.UpgradeFlow = void 0;
        this.DeliverSuccessFlow = void 0;
        this.CompleteFlow = void 0;
        this.FirstDollFlow = void 0;
        this.SubsequentDollFlow = void 0;
        this.FirstDollPartFlow = void 0;
        this.SubsequentDollPartFlow = void 0;
        this.UpgradeSequencePath = void 0;
        this.FinishDeliverySequence = "";
        this.ShowNpcWhilePlayingSequence = !1
    }
    TryLoadAllMontage()
    {
        this.EnterMontageInfo?.TryLoadAsset();
        this.StandByMontageInfo?.TryLoadAsset();
        this.ShopSuccessMontageInfo?.TryLoadAsset();
        this.SwitchMusicMontageInfo?.TryLoadAsset();
        this.ExitMontageInfo?.TryLoadAsset();
        this.CompleteMontageInfo?.TryLoadAsset();
        this.DeliverSuccessMontageInfo?.TryLoadAsset()
    }
}
class NpcPerformSystemUiState extends NpcPerformBaseState_1.NpcPerformBaseState
{
    constructor()
    {
        super(...arguments);
        this.o7f = void 0;
        this.Htr = IComponent_1.ENpcUiInteractType.AntiqueShop;
        this.uKo = void 0;
        this._Ko = !1;
        this.mMo = 0;
        this.jtr = void 0;
        this.Wtr = [];
        this.Ktr = -0;
        this.Qtr = -0;
        this.Xtr = -0;
        this.$tr = -0;
        this.rHs = 0;
        this.oHs = 0;
        this.pd_ = 0;
        this.nir = new Map;
        this.FQe = t =>
        {
            this.uKo ? this.uKo === t && (this._Ko = !0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe); this.n7f()) : EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe)
        };
        this.$Ge = t =>
        {
            this.uKo ? this.uKo === t && (this.sir(); this.StateMachine.Switch(1)) : this.kre()
        };
        this.xdi = (t, e) =>
        {
            this.uKo && t === this.mMo && ((t = ModelManager_1.ModelManager.PlotModel).IsInPlot && "LevelD" === t.PlotConfig.PlotLevel ? Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[NpcPerformSystemUiState]当前正在播放D级剧情，不会再播放购买成功的D级剧情", ["EntityId";
this.Owner.Id]) : (t = Time_1.Time.WorldTime) < this.oHs ? Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[NpcPerformSystemUiState]处于冷却间隔中，无法再次播放购买成功D级剧情", ["worldTime", t], ["CanPlayBuySuccessTimeStamp";
this.oHs], ["BuySuccessNpcDialogueTimeInterval";
this.rHs]) : (this.oHs = t + this.rHs, Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[NpcPerformSystemUiState]当购买成功时播放提交成功动作 ShopSuccessMontage", ["EntityId";
this.Owner.Id], ["worldTime", t], ["BuySuccessNpcDialogueTimeInterval";
this.rHs], ["CanPlayBuySuccessTimeStamp";
this.oHs]); this._ir(this.o7f?.ShopSuccessFlow; this.uKo, !0); this.uir()))
        };
        this.UPl = () =>
        {
            this.Htr !== IComponent_1.ENpcUiInteractType.Gramophone || !this.o7f?.SwitchMusicMontageInfo?.Asset?.IsValid() || Time_1.Time.WorldTime - this.pd_ < SWITCH_MONATGE_CD || (this.pd_ = Time_1.Time.WorldTime; this.Qtr = Time_1.Time.WorldTimeSeconds; this.Ktr = this.o7f.SwitchMusicMontageInfo.Asset.SequenceLength - .1; this.PlayMontage(
            {
                MontageAsset: this.o7f.SwitchMusicMontageInfo.Asset,
                IsLoop: !1,
                AnimStateParam: this.o7f.SwitchMusicMontageInfo.State
            }))
        };
        this.APl = () =>
        {
            this.Htr !== IComponent_1.ENpcUiInteractType.Gramophone && this.Htr !== IComponent_1.ENpcUiInteractType.SunSpirit && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox3 && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox35 || this.o7f?.ExitMontageInfo?.Asset?.IsValid() && this.PlayMontage(
            {
                MontageAsset: this.o7f.ExitMontageInfo.Asset,
                IsLoop: !1,
                AnimStateParam: this.o7f.ExitMontageInfo.State
            })
        };
        this.Odp = () =>
        {
            this.uKo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 87, "[CollectionItemDisplay]当提交物品成功时,播放提交成功剧情 EnterFlow,播放提交成功动作 ShopSuccessMontage", ["EntityId";
this.Owner.Id], ["FlowId";
this.o7f?.DeliverSuccessFlow?.FlowId]); this.o7f?.DeliverSuccessFlow && (ControllerHolder_1.ControllerHolder.FlowController.StartFlow(this.o7f.DeliverSuccessFlow.FlowListName; this.o7f.DeliverSuccessFlow.FlowId; this.o7f.DeliverSuccessFlow.StateId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)); this.Fdp())
        };
        this.Ndp = () =>
        {
            this.uKo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 87, "[CollectionItemDisplay]当提交物品成功时,播放提交成功剧情 EnterFlow,播放提交成功动作 ShopSuccessMontage", ["EntityId";
this.Owner.Id], ["FlowId";
this.o7f?.CompleteFlow?.FlowId]); this.o7f?.CompleteFlow && (ControllerHolder_1.ControllerHolder.FlowController.StartFlow(this.o7f.CompleteFlow.FlowListName; this.o7f.CompleteFlow.FlowId; this.o7f.CompleteFlow.StateId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)); this.Vdp())
        };
        this.cir = () =>
        {
            this.uKo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品成功时,播放提交成功剧情 EnterFlow,播放提交成功动作 ShopSuccessMontage", ["EntityId";
this.Owner.Id], ["FlowId";
this.o7f?.ShopSuccessFlow?.FlowId]); this._ir(this.o7f?.ShopSuccessFlow; this.uKo, !0); this.uir())
        };
        this.mir = () =>
        {
            this.uKo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品失败时,播放提交物品失败剧情 ShopFailedFlow", ["EntityId";
this.Owner.Id], ["FlowId";
this.o7f?.ShopFailedFlow?.FlowId]); this._ir(this.o7f?.ShopFailedFlow; this.uKo, !0))
        };
        this.Ybi = () =>
        {
            this.Htr !== IComponent_1.ENpcUiInteractType.AntiqueShop && this.Htr !== IComponent_1.ENpcUiInteractType.ChengXiaoShanShop && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox3 && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox35 && this.Htr !== IComponent_1.ENpcUiInteractType.SunSpirit ? Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品升级成功时,Npc类型不是ChengXiaoShanShop或AntiqueShop,播放失败", ["NpcUiInteractType";
this.Htr]) : this.o7f ? this.o7f.UpgradeFlow ? (ControllerHolder_1.ControllerHolder.FlowController.StartFlow(this.o7f.UpgradeFlow.FlowListName; this.o7f.UpgradeFlow.FlowId; this.o7f.UpgradeFlow.StateId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)) : MontageInfo.IsPathValid(this.o7f.UpgradeSequencePath) && MontageInfo.IsPathValid(this.o7f.StandByMontageInfo?.Path) ? (this.jtr || (this.jtr = new NpcPerformSequence_1.NpcPerformSequence), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品升级成功时,开始加载对应Sequence", ["NpcUiInteractType";
this.Htr], ["UpgradeSequencePath";
this.o7f.UpgradeSequencePath]); this.jtr.Load(this.o7f.UpgradeSequencePath; this.s7f)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品升级成功时,UpgradeSequencePath为空或者StandByMontagePath为“Empth”,播放失败", ["NpcUiInteractType";
this.Htr]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequencePlayFail)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this.s7f = () =>
        {
            this.Owner?.Valid && this.o7f ? this.jtr ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品升级成功时,开始播放对应Sequence", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence";
this.o7f.UpgradeSequencePath], ["ShowNpcWhilePlayingSequence";
this.o7f.ShowNpcWhilePlayingSequence]); this.o7f.ShowNpcWhilePlayingSequence || this.Cir(); this.jtr.Play(this.a7f)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 51, "交付道具播放Sequence时Npc已销毁", ["PbDataId";
this.ConfigId], ["Path";
this.o7f.UpgradeSequencePath]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this.a7f = () =>
        {
            this.Owner?.Valid && this.o7f && (this.jtr ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品升级成功时,Sequence播放完成", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence";
this.o7f.UpgradeSequencePath]); this.PlayMontage(
            {
                MontageAsset: this.o7f.EnterMontageInfo?.Asset,
                InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
                AnimStateParam: this.o7f.EnterMontageInfo?.State
            }); this.SetNpcAndChildEnable()) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 51, "交付道具播放Sequence时Npc已销毁", ["PbDataId";
this.ConfigId], ["Path";
this.o7f.UpgradeSequencePath])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this.YUn = () =>
        {
            var t;
            this.Htr !== IComponent_1.ENpcUiInteractType.AntiqueShop && this.Htr !== IComponent_1.ENpcUiInteractType.ChengXiaoShanShop && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox3 && this.Htr !== IComponent_1.ENpcUiInteractType.SoundBox35 && this.Htr !== IComponent_1.ENpcUiInteractType.SunSpirit ? Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品等级升至满级时,Npc类型不是ChengXiaoShanShop,播放失败", ["NpcUiInteractType";
this.Htr]) : this.o7f ? this.o7f.UpgradeFlow ? (ControllerHolder_1.ControllerHolder.FlowController.StartFlow(this.o7f.UpgradeFlow.FlowListName; this.o7f.UpgradeFlow.FlowId; this.o7f.UpgradeFlow.StateId), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)) : (t = this.Htr === IComponent_1.ENpcUiInteractType.ChengXiaoShanShop ? this.o7f.FinishDeliverySequence : this.o7f.UpgradeSequencePath, MontageInfo.IsPathValid(t) && MontageInfo.IsPathValid(this.o7f.StandByMontageInfo?.Path) ? (this.jtr || (this.jtr = new NpcPerformSequence_1.NpcPerformSequence), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品等级升至满级时,开始加载对应Sequence", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence", t], ["ShowNpcWhilePlayingSequence";
this.o7f.ShowNpcWhilePlayingSequence]); this.jtr.Load(t; this.h7f)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品等级升至满级时,FinishDeliverySequence为空或者StandByMontagePath为“Empth”,播放失败", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence", t], ["StandByMontagePath";
this.o7f.StandByMontageInfo?.Path]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequencePlayFail))) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this.h7f = () =>
        {
            var t;
            this.Owner?.Valid && this.o7f ? (t = this.Htr === IComponent_1.ENpcUiInteractType.ChengXiaoShanShop ? this.o7f.FinishDeliverySequence : this.o7f.UpgradeSequencePath; this.jtr ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品等级升至满级时,开始播放对应Sequence", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence", t]); this.o7f.ShowNpcWhilePlayingSequence || this.Cir(); this.jtr.Play(this.l7f)) : (Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 51, "交付道具播放Sequence时Npc已销毁", ["PbDataId";
this.ConfigId], ["Path", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished))) : EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this.l7f = () =>
        {
            var t;
            this.Owner?.Valid && this.o7f && (t = this.Htr === IComponent_1.ENpcUiInteractType.ChengXiaoShanShop ? this.o7f.FinishDeliverySequence : this.o7f.UpgradeSequencePath; this.jtr ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[CollectionItemDisplay]当提交物品等级升至满级时,Sequence播放完成", ["NpcUiInteractType";
this.Htr], ["FinishDeliverySequence", t]); this.PlayMontage(
            {
                MontageAsset: this.o7f.EnterMontageInfo?.Asset,
                InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
                AnimStateParam: this.o7f.EnterMontageInfo?.State
            }); this.SetNpcAndChildEnable()) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 51, "交付道具播放Sequence时Npc已销毁", ["PbDataId";
this.ConfigId], ["Path";
this.o7f.UpgradeSequencePath])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished)
        };
        this._cv = (t, e) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 94, "[DollGrabMachineDelivery]当提交物品成功时,播放提交成功剧情 EnterFlow,播放提交成功动作 ShopSuccessMontage", ["isAlreadyFirst", t], ["isComplete", e]);
            let i = void 0;
            s = void 0;
            !t && e ? (i = this.o7f?.FirstDollFlow; s = this.o7f?.FirstDollMontageInfo) : t && e ? (i = this.o7f?.SubsequentDollFlow; s = this.o7f?.SubsequentDollMontageInfo) : t || e ? t && !e && (i = this.o7f?.SubsequentDollPartFlow; s = this.o7f?.SubsequentDollPartMontageInfo) : (i = this.o7f?.FirstDollPartFlow; s = this.o7f?.FirstDollPartMontageInfo);
            this.ucv(i, s)
        }
    }
    get SystemUiViewName()
    {
        return this.uKo
    }
    set SystemUiViewName(t)
    {
        this.uKo = t
    }
    get BoardId()
    {
        return this.mMo
    }
    set BoardId(t)
    {
        this.mMo = t
    }
    OnCreate(t)
    {
        super.OnCreate(t), t?.ShowOnUiInteract && (this._7f(t.ShowOnUiInteract); this.nir.set("MingSuView", 3))
    }
    OnEnter(t)
    {
        this.PerformComp?.SightTarget(ControllerHolder_1.ControllerHolder.CameraController.MainModel.WidgetCamera.DisplayComponent.CineCamera, 5);
        this.uKo && "ForgingRootView" !== this.uKo && (this.o7f?.TryLoadAllMontage(), UiManager_1.UiManager.IsViewShow(this.uKo) ? this._Ko = !0 : (this._Ko = !1, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe)); this.Ore(); this.gir(!0); this.n7f(); this.u7f(); this.c7f())
    }
    OnUpdate(t)
    {
        this.Htr !== IComponent_1.ENpcUiInteractType.AntiqueShop && this.Htr !== IComponent_1.ENpcUiInteractType.ChengXiaoShanShop && this.fir()
    }
    OnExit(t)
    {
        this.gir(!1);
        this.SetNpcAndChildEnable();
        this.PerformComp?.SightTarget(void 0, 5)
    }
    OnDestroy()
    {
        this.jtr && (this.jtr.Destroy(); this.jtr = void 0);
        this.Wtr.length = 0
    }
    CanChangeFrom(t)
    {
        return 9 !== t
    }
    _7f(t)
    {
        switch (this.Htr = t.Type; this.o7f = new NpcShopPerformParams, t?.Type)
        {
            case IComponent_1.ENpcUiInteractType.Shop:
            case IComponent_1.ENpcUiInteractType.ShopNew:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.StandByMontageInfo = new MontageInfo(t.StandByMontage);
                this.o7f.ShopSuccessMontageInfo = new MontageInfo(t.ShopSuccessMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.ShopSuccessFlow = t.ShopSuccessFlow;
                this.o7f.ShopFailedFlow = t.ShopFailedFlow;
                this.o7f.ShowNpcWhilePlayingSequence = !1;
                break;
            case IComponent_1.ENpcUiInteractType.AntiqueShop:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.StandByMontageInfo = new MontageInfo(t.StandByMontage);
                this.o7f.ShopSuccessMontageInfo = new MontageInfo(t.ShopSuccessMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.ShopSuccessFlow = t.ShopSuccessFlow;
                this.o7f.ShopFailedFlow = t.ShopFailedFlow;
                this.o7f.UpgradeSequencePath = t.UpgradeSequence;
                this.o7f.ShowNpcWhilePlayingSequence = !1;
                break;
            case IComponent_1.ENpcUiInteractType.ChengXiaoShanShop:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.StandByMontageInfo = new MontageInfo(t.StandByMontage);
                this.o7f.ShopSuccessMontageInfo = new MontageInfo(t.ShopSuccessMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.ShopSuccessFlow = t.ShopSuccessFlow;
                this.o7f.ShopFailedFlow = t.ShopFailedFlow;
                this.o7f.UpgradeSequencePath = t.UpgradeSequence;
                this.o7f.FinishDeliverySequence = t.FinishDeliverySequence;
                this.o7f.ShowNpcWhilePlayingSequence = t.ShowNpcWhilePlayingSequence ?? !1;
                break;
            case IComponent_1.ENpcUiInteractType.Gramophone:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.StandByMontageInfo = new MontageInfo(t.StandByMontage);
                this.o7f.SwitchMusicMontageInfo = new MontageInfo(t.SwitchMusicMontage);
                this.o7f.ExitMontageInfo = new MontageInfo(t.ExitMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.ShopSuccessFlow = t.SuccessFlow;
                this.o7f.ShopFailedFlow = t.FailedFlow;
                break;
            case IComponent_1.ENpcUiInteractType.SoundBox3:
            case IComponent_1.ENpcUiInteractType.SoundBox35:
            case IComponent_1.ENpcUiInteractType.SunSpirit:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.StandByMontageInfo = new MontageInfo(t.StandByMontage);
                this.o7f.ShopSuccessMontageInfo = new MontageInfo(t.ShopSuccessMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.ShopSuccessFlow = t.ShopSuccessFlow;
                this.o7f.ShopFailedFlow = t.ShopFailedFlow;
                this.o7f.UpgradeFlow = t.UpgradeFlow;
                this.o7f.UpgradeSequencePath = t.UpgradeSequence;
                this.o7f.ShowNpcWhilePlayingSequence = !1, "Asset" === t.ExitMontage?.Type && (this.o7f.ExitMontageInfo = new MontageInfo(t.ExitMontage.Asset));
                break;
            case IComponent_1.ENpcUiInteractType.VillageInfr:
                this.o7f.EnterMontageInfo = new MontageInfo(t.EnterMontage);
                this.o7f.DeliverSuccessMontageInfo = new MontageInfo(t.DeliverSuccessMontage);
                this.o7f.CompleteMontageInfo = new MontageInfo(t.CompleteMontage);
                this.o7f.EnterFlow = t.EnterFlow;
                this.o7f.DeliverSuccessFlow = t.DeliverSuccessFlow;
                this.o7f.CompleteFlow = t.CompleteFlow;
                break;
            case IComponent_1.ENpcUiInteractType.DollGrabDelivery:
                this.o7f.FirstDollMontageInfo = new MontageInfo(t.OnFirstAchievementPerform.EventMontage);
                this.o7f.FirstDollMontageInfo.Duration = t.OnFirstAchievementPerform.PerformDuration;
                this.o7f.SubsequentDollMontageInfo = new MontageInfo(t.OnSubsequentAchievementPerform.EventMontage);
                this.o7f.SubsequentDollMontageInfo.Duration = t.OnSubsequentAchievementPerform.PerformDuration;
                this.o7f.FirstDollPartMontageInfo = new MontageInfo(t.OnNeverAchievementPerform.EventMontage);
                this.o7f.FirstDollPartMontageInfo.Duration = t.OnNeverAchievementPerform.PerformDuration;
                this.o7f.SubsequentDollPartMontageInfo = new MontageInfo(t.OnAlreadyAchievementPerform.EventMontage);
                this.o7f.SubsequentDollPartMontageInfo.Duration = t.OnAlreadyAchievementPerform.PerformDuration;
                this.o7f.FirstDollFlow = t.OnFirstAchievementPerform.Flow;
                this.o7f.SubsequentDollFlow = t.OnSubsequentAchievementPerform.Flow;
                this.o7f.FirstDollPartFlow = t.OnNeverAchievementPerform.Flow;
                this.o7f.SubsequentDollPartFlow = t.OnAlreadyAchievementPerform.Flow
        }
    }
    n7f()
    {
        var t;
        MontageInfo.IsPathValid(this.o7f?.EnterMontageInfo?.Path) && this.uKo && this._Ko && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[NpcPerformSystemUiState]当打开界面时,播放进入界面的动作 EnterMontage", ["EntityId";
this.Owner.Id], ["ViewName";
this.uKo]); t = (this.Htr === IComponent_1.ENpcUiInteractType.AntiqueShop || this.Htr === IComponent_1.ENpcUiInteractType.ChengXiaoShanShop) && void 0; this.PlayMontage(
        {
            MontagePath: this.o7f.EnterMontageInfo.Path,
            IsLoop: t,
            AnimStateParam: this.o7f.EnterMontageInfo.State,
            OnPlayCallback: t =>
            {
                this._Ko || this.o7f?.EnterMontageInfo?.Asset?.IsValid() && this.StopMontage(
                {
                    Montage: this.o7f.EnterMontageInfo.Asset
                })
            }
        }))
    }
    u7f()
    {
        this.o7f?.EnterFlow && this.uKo && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 37, "[NpcPerformSystemUiState]当打开界面时,播放进入界面的D级剧情 EnterFlow", ["EntityId";
this.Owner.Id], ["ViewName";
this.uKo], ["FlowId";
this.o7f.EnterFlow.FlowId]); this._ir(this.o7f.EnterFlow; this.uKo, !1))
    }
    c7f()
    {
        this.rHs = CommonParamById_1.configCommonParamById.GetIntConfig("BuySuccessNpcDialogueTimeInterval") ?? 0;
        this.Qtr = Time_1.Time.WorldTimeSeconds;
        this.Ktr = UiManager_1.UiManager.IsViewOpen("PupuVillageItemView") || UiManager_1.UiManager.IsViewOpen("PhonographView") ? 1 : STAND_BY_MONTAGE_CD;
        this.$tr = Time_1.Time.WorldTimeSeconds;
        this.Xtr = 0
    }
    d7f()
    {
        this.pd_ = 0;
        this.Qtr = 0;
        this.Ktr = 0;
        this.Xtr = 0;
        this.$tr = 0
    }
    sir()
    {
        this.Htr !== IComponent_1.ENpcUiInteractType.AntiqueShop && this.Htr !== IComponent_1.ENpcUiInteractType.ChengXiaoShanShop || !this.o7f?.EnterMontageInfo?.Asset?.IsValid() || this.PlayMontage(
        {
            MontageAsset: this.o7f.EnterMontageInfo.Asset,
            InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.END_SECTION,
            AnimStateParam: this.o7f.EnterMontageInfo.State
        });
        this.SetNpcAndChildEnable();
        this._Ko = !1;
        this.uKo = void 0;
        this.d7f();
        this.kre()
    }
    Ore()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BoughtItem; this.xdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSubmitItemSuccess; this.cir), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSubmitItemFail; this.mir), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSubmitItemLevelUp; this.Ybi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSubmitItemLevelMax; this.YUn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhonographSwitchMusic; this.UPl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnExitNpcInteract; this.APl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageDeliverySuccess; this.Odp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VillageCompleteDelivery; this.Ndp), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineDelivery; this._cv)
    }
    kre()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BoughtItem; this.xdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSubmitItemSuccess; this.cir), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSubmitItemFail; this.mir), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSubmitItemLevelUp; this.Ybi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSubmitItemLevelMax; this.YUn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhonographSwitchMusic; this.UPl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnExitNpcInteract; this.APl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageDeliverySuccess; this.Odp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VillageCompleteDelivery; this.Ndp), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineDelivery; this._cv)
    }
    Fdp()
    {
        this.Htr === IComponent_1.ENpcUiInteractType.VillageInfr && this.o7f?.DeliverSuccessMontageInfo?.Asset?.IsValid() && this.PlayMontage(
        {
            MontageAsset: this.o7f.DeliverSuccessMontageInfo.Asset,
            IsLoop: !1,
            AnimStateParam: this.o7f.DeliverSuccessMontageInfo.State
        })
    }
    Vdp()
    {
        this.Htr === IComponent_1.ENpcUiInteractType.VillageInfr && this.o7f?.CompleteMontageInfo?.Asset?.IsValid() && this.PlayMontage(
        {
            MontageAsset: this.o7f.CompleteMontageInfo.Asset,
            IsLoop: !1,
            AnimStateParam: this.o7f.CompleteMontageInfo.State
        })
    }
    Cir()
    {
        if (this.jtr)
        {
            const s = this.Owner.Entity.Disable("播放Sequence隐藏Npc");
            this.Wtr.push(
            {
                HandleId: s,
                EntityHandle: this.Owner
            });
            var t = this.Owner?.Entity.GetComponent(0);
            if (t?.Valid)
            {
                t = t.GetBaseInfo().ChildEntityIds;
                if (t && !(t.length < 1))
                {
                    var e = ModelManager_1.ModelManager.CreatureModel;
                    for (const n of t)
                    {
                        var i = e.GetEntityByPbDataId(n);
                        if (i?.Valid)
                        {
                            const s = i.Entity.Disable("播放Sequence隐藏子实体");
                            this.Wtr.push(
                            {
                                HandleId: s,
                                EntityHandle: i
                            })
                        }
                    }
                }
            }
        }
    }
    gir(t)
    {
        var e = this.Owner?.Entity?.GetComponent(1);
        e?.SkeletalMesh?.IsValid() && (e.SkeletalMesh.ForcedLodModel = t ? 1 : 0)
    }
    SetNpcAndChildEnable()
    {
        for (const t of this.Wtr) t.EntityHandle.Entity.Enable(t.HandleId, "NpcPerformSystemUiState.SetNpcAndChildEnable");
        this.Wtr.length = 0
    }
    _ir(t, e, i)
    {
        t && (e = {
            ViewName: e,
            Position: this.nir.get(e) ?? 2,
            TextWidth: 700
        }, ControllerHolder_1.ControllerHolder.FlowController.StartFlowForView(t.FlowListName, t.FlowId, t.StateId, e, i))
    }
    fir()
    {
        if (this.o7f?.StandByMontageInfo?.Asset?.IsValid() && this.Qtr && Time_1.Time.WorldTimeSeconds > this.Qtr + this.Ktr)
        {
            let e = !1;
            var i = this.o7f.StandByMontageInfo.Asset;
            for (let t = 0; t < i.CompositeSections.Num(); t++)
            {
                var s = i.CompositeSections.Get(t);
                s && s.SectionName.op_Equality(CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION) && (this.Ktr = s.SegmentLength; e = !0)
            }
            e ? (this.PlayMontage(
            {
                MontageAsset: i,
                InSectionToStartMontageAt: CharacterNameDefines_1.CharacterNameDefines.LOOP_SECTION,
                AnimStateParam: this.o7f.StandByMontageInfo.State
            }); this.Qtr = Time_1.Time.WorldTimeSeconds) : (this.PlayMontage(
            {
                MontageAsset: i,
                AnimStateParam: this.o7f.StandByMontageInfo.State
            }); this.Qtr = Time_1.Time.WorldTimeSeconds; this.Ktr = i.SequenceLength + STAND_BY_MONTAGE_CD)
        }
    }
    uir()
    {
        var t = this.o7f?.EnterMontageInfo?.Asset;
        t?.IsValid() && this.Owner?.Valid && this.AnimComp?.MainAnimInstance?.Montage_IsPlaying(t) || (t = this.o7f?.ShopSuccessMontageInfo?.Asset)?.IsValid() && this._Ko && Time_1.Time.WorldTimeSeconds > this.$tr + this.Xtr && (this.PlayMontage(
        {
            MontageAsset: t,
            IsLoop: !1,
            AnimStateParam: this.o7f?.ShopSuccessMontageInfo?.State
        }); this.$tr = Time_1.Time.WorldTimeSeconds; this.Xtr = t.SequenceLength; this.Qtr = Time_1.Time.WorldTimeSeconds; this.Ktr = t.SequenceLength + STAND_BY_MONTAGE_CD)
    }
    ucv(t, e)
    {
        t && this.uKo && this._ir(t; this.uKo, !0), e && (e.Duration && 0 < e.Duration ? (TimerSystem_1.TimerSystem.Delay(() =>
        {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDeliveryFinish, !0)
        }, 1e3 * e.Duration), e.Path && "" !== e.Path && this.PlayMontage(
        {
            MontagePath: e.Path,
            IsLoop: !1,
            AnimStateParam: e.State
        })) : e.Path && "" !== e.Path && this.PlayMontage(
        {
            MontagePath: e.Path,
            IsLoop: !1,
            AnimStateParam: e.State,
            OnEndCallback: (t, e) =>
            {
                e || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDollGrabMachineDeliveryFinish, !0)
            }
        }))
    }
}
exports.NpcPerformSystemUiState = NpcPerformSystemUiState;
//# sourceMappingURL=NpcPerformSystemUiState.js.map
