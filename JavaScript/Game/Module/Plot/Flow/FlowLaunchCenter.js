"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlowLaunchCenter = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager");
GameSettingsUtils_1 = require("../../../GameSettings/GameSettingsUtils");
GlobalData_1 = require("../../../GlobalData");
LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiManager_1 = require("../../../Ui/UiManager");
UiModel_1 = require("../../../Ui/UiModel");
ControllerAssistantBase_1 = require("../../GeneralLogicTree/ControllerAssistant/ControllerAssistantBase");
PlotData_1 = require("../PlotData");
FlowActionRunner_1 = require("./FlowActionRunner");
FlowController_1 = require("./FlowController");
FlowData_1 = require("./FlowData");
FlowLaunchResCheckHardCodingList_1 = require("./FlowLaunchResCheckHardCodingList");
class FlowLaunchCenter extends ControllerAssistantBase_1.ControllerAssistantBase
{
    constructor()
    {
        super(...arguments);
        this.t$i = !1;
        this.i$i = 0;
        this.Cgo = new Array;
        this.Axn = 10;
        this.StartPlotNetworkPending = () =>
        {
            var e;
            ModelManager_1.ModelManager.PlotModel.IsInPlot || 0 !== ModelManager_1.ModelManager.PlotModel.PlotPendingList.length && (e = ModelManager_1.ModelManager.PlotModel.PlotPendingList[0]; this.r$i(e) ? (ModelManager_1.ModelManager.PlotModel.PlotPendingList.shift(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "开始缓存的剧情", ["FlowIncId", e.FlowIncId], ["FlowListName", e.FlowListName], ["FlowId", e.FlowId], ["StateID", e.StateId]); this.n$i(e)) : this.t$i = !0)
        };
        this.Uxn = (e, _) => !!_.IsTeleportTransition || !(ModelManager_1.ModelManager.LoadingModel.IsLoading || !ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed) || (_.FadeBegin && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "Loading期间准备播剧情，提前打开黑幕"), ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "Flow_CheckLoading", void 0, 0, _.FadeBegin, !1, !1); _.FadeBegin = void 0), !1);
        this.o$i = new Set(["PlotView", "PlotSubtitleView"]);
        this.CyS = 0;
        this.Rxn = (e, _) =>
        {
            if (ControllerHolder_1.ControllerHolder.BlackScreenFadeController.GetIsFadeIn() && ControllerHolder_1.ControllerHolder.BlackScreenFadeController.CheckIfInCommon()) return !(this.CyS = 0);
            if (_.Seamless) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "无缝剧情，不检查UI"), !0;
            if (_.UiParam?.ViewName)
            {
                const t = "BattleView" === _.UiParam.ViewName ? UiModel_1.UiModel.MainViewName : _.UiParam.ViewName;
                return UiManager_1.UiManager.IsViewShow(t) ? !(this.CyS = 0) : (this.CyS += e, !(!(_.CanBeAbandoned || this.CyS >= FlowActionRunner_1.HANG_COUNT_DOWN) || (_.IsBreakdown = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情检查条件不通过，且允许被舍弃，丢了", ["incId", _.FlowIncId], ["flowListName", _.FlowListName], ["flowId", _.FlowId], ["stateId", _.StateId]); this.CyS = 0)))
            }
            const t = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Plot)?.Info?.Name ?? UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)?.Info?.Name;
            if (t)
            {
                if (this.o$i.has(t)) return (e = UiManager_1.UiManager.IsViewShow(t)) || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "界面未显示", ["viewName", t]), e;
                if (UiManager_1.UiManager.CheckIfCanShowPlotView()) return !0;
                if (ModelManager_1.ModelManager.ScreenEffectModel?.GetIsGeneralScreenEffectActive()) return !0;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "有别的界面", ["viewName", t])
            }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "viewName为空");
            return !1
        };
        this.xxn = (e, _) => !!_.IsTeleportTransition || !ModelManager_1.ModelManager.TeleportModel.IsTeleport;
        this.Pxn = (e, _) => !!ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() || !ModelManager_1.ModelManager.SceneTeamModel.IsAllDid();
        this.wxn = (e, _) =>
        {
            var t;
            return !!ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() || !!(t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentTeamItem) && !t.IsDead()
        };
        this.Bxn = (e, _) => !!ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() || !!this.m_y.has(_.FormatId) || ModelManager_1.ModelManager.SceneTeamModel.IsTeamReady;
        this.bxn = (e, _) =>
        {
            return !!ModelManager_1.ModelManager.AutoRunModel?.IsInLogicTreeGmMode() || !(("LevelC" === _.PlotLevel || _.IsWaitAnim) && (this.i$i > ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.WaitCalmTime ? this.i$i = 0 : (_ = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.CheckGetComponent(227))?.Valid ? _.HasTag(-1371021686) ? (this.i$i += e, 1) : this.i$i = 0 : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "开始剧情检查人物站立时拿不到BaseTagComponent"); this.i$i = 0)))
        };
        this.eI1 = (e, _) => !_.CheckPreload || 1 !== ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.LoadStateMap.get(_.FormatId) && !ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.IsLoading(_.FormatId) && !ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.IsHanging(_.FormatId);
        this.AFv = (e, _) => !ControllerHolder_1.ControllerHolder.PlotCaptionImageController.IsInPlotCaption;
        this.a7v = (e, _) =>
        {
            return !this.h7v.has(_.FormatId) || !(1 < (_ = ModelManager_1.ModelManager.GameModeModel.LoadingPhase) && _ < 18)
        };
        this.Agd = new Set(["剧情_2_6_狄斯台地主线_上半_1,25,1", "剧情_2_0_黎那汐塔主线_第一幕,1,1"]);
        this.FHM = new Set(["剧情_3_7_一级POI_愧心域,50,1"]);
        this.Z8f = new Map([["剧情_2_5_隐海试验场_声骸培养场,1,23", Vector_1.Vector.Create(194400, 155500, -165850)], ["剧情_2_5_隐海试验场_声骸培养场,1,9", Vector_1.Vector.Create(161705, 133164, -166068)], ["剧情_2_5_隐海试验场_声骸培养场,6,1", Vector_1.Vector.Create(345600, -6581, -165980)]]);
        this.EGg = new Set(["剧情_3_0_主线_拉海洛主线_上半_1,35,1"]);
        this.h7v = new Set(["剧情_3_4_拉海洛主线,13,1", "剧情_3_4_拉海洛主线,6,2"]);
        this.m_y = new Set(["剧情_3_5_穗穗线_玩法副本_1,2,18", "剧情_3_5_穗穗线_玩法副本_1,1,9"]);
        this.$Wm = new Set(["剧情_2_7_狄斯台地主线_上半_巡游天国,33,1", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,2", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,3", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,4", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,5", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,6", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,7", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,8", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,9", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,11", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,12", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,13", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,14", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,15", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,16", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,17", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,18", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,22", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,23", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,24", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,25", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,26", "剧情_2_7_狄斯台地主线_上半_巡游天国,33,27", "剧情_2.8_穗波怪异物语（战中语音对话文本）,1,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,1,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,1,3", "剧情_2.8_穗波怪异物语（战中语音对话文本）,1,4", "剧情_2.8_穗波怪异物语（战中语音对话文本）,2,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,2,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,3,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,3,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,4,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,4,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,5,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,5,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,6,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,6,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,6,3", "剧情_2.8_穗波怪异物语（战中语音对话文本）,6,4", "剧情_2.8_穗波怪异物语（战中语音对话文本）,7,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,7,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,8,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,8,2", "剧情_2.8_穗波怪异物语（战中语音对话文本）,9,1", "剧情_2.8_穗波怪异物语（战中语音对话文本）,9,2"]);
        this.WWm = void 0
    }
    OnDestroy()
    {}
    OnInit()
    {
        this.Cgo.push([0, "场景未加载完";
this.Uxn]);
        this.Cgo.push([1, "界面检查不通过";
this.Rxn]);
        this.Cgo.push([2, "传送未完成";
this.xxn]);
        this.Cgo.push([3, "死亡或者队伍没人";
this.Pxn]);
        this.Cgo.push([4, "当前角色死亡";
this.wxn]);
        this.Cgo.push([5, "编队未准备好";
this.Bxn]);
        this.Cgo.push([6, "人物动作还没回正";
this.bxn]);
        this.Cgo.push([7, "预加载未完成";
this.eI1]);
        this.Cgo.push([8, "处于报幕中";
this.AFv]);
        this.Cgo.push([9, "个别传送过渡Seq要在WorldDoneEnd后";
this.a7v]);
        this.Cgo.forEach((e, _) =>
        {
            e[0] !== _ && Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "剧情开始检查队列顺序错误", ["index", _])
        })
    }
    StartFlow(e, _, t; o = void 0; r = FlowController_1.LOCAL_FLOWINCID; i = !1; a = !1, n; l = !1; s = !1, g, d; h = !1)
    {
        var M, L, C, u;
        m = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(e, _, t);
        return m ? (r = i ? r : FlowLaunchCenter.s$i--; o = o ? LevelGeneralContextDefine_1.GeneralContext.Copy(o) : void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 17, "StartFlow", ["FLowIncId", r], ["FlowListName", e], ["FlowId", _], ["StateId", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnStartFlow, r); M = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateKeepMusic(e, _, t); L = ConfigManager_1.ConfigManager.FlowConfig.GetFlowProgramSpecialProcess(e, _, t); C = ConfigManager_1.ConfigManager.FlowConfig.GetFlowNeedLoad(e, _, t); u = ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() || ModelManager_1.ModelManager.PlotModel.IsMuteAllPlot || s, C && !u && (ControllerHolder_1.ControllerHolder.PreloadControllerNew.PreloadPlot(e, _, t, 999), ControllerHolder_1.ControllerHolder.PreloadControllerNew.PreloadPlotUi(e, _, t)), (u = PlotData_1.PlotInfo.Create()).Init(i, r, e, _, t, m, M, o, a, n, l, s, g, C, d, h, L); ModelManager_1.ModelManager.PlotModel.IsTeleportTransitionSeq = h; this.r$i(u) ? this.n$i(u) : (ModelManager_1.ModelManager.PlotModel.PendingPlot(u); this.t$i = !0, ControllerHolder_1.ControllerHolder.FlowController.CheckDisableInput(u.PlotLevel, u.Seamless, FlowLaunchResCheckHardCodingList_1.FlowLaunchResCheckHardCodingList.TempDisableSequenceInertiaKeeper.has(u.FormatId))); ModelManager_1.ModelManager.PlotModel.AnsPreloadMark = !1, ControllerHolder_1.ControllerHolder.PlotController.ClearAnsPreloadGuaranteeCache(), r) : (Log_1.Log.CheckError() && Log_1.Log.Error("Level", 27, "[StartFlow] 无法找到对应剧情的状态", ["FlowListName", e], ["FlowId", _], ["FlowId", _], ["StateId", t]), 0)
    }
    Tick(e)
    {
        var _;
        this.t$i && ((_ = 0 < ModelManager_1.ModelManager.PlotModel.PlotPendingList.length ? ModelManager_1.ModelManager.PlotModel.PlotPendingList[0] : void 0) ? this.r$i(_, e) && (ModelManager_1.ModelManager.PlotModel.PlotPendingList.shift(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "开始缓存的剧情", ["FlowIncId", _.FlowIncId], ["FlowListName", _.FlowListName], ["FlowId", _.FlowId], ["StateID", _.StateId]); this.t$i = !1; this.n$i(_)) : this.t$i = !1)
    }
    r$i(e; _ = 0)
    {
        if (!e.IsBreakdown)
        {
            if (10 !== this.Axn && !this.Cgo[this.Axn][2](_, e)) return !1;
            for (const t of this.Cgo)
                if (t[0] !== this.Axn && !t[2](_, e)) return this.Axn = t[0], Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情开始检查不通过", ["reason", t[1]], ["IncId", e.FlowIncId]), !1
        }
        return this.Axn = 10, !0
    }
    static ApplyTemporaryLowQuality()
    {
        GameSettingsUtils_1.GameSettingsUtils.ApplyImageQualityOnly(0), GameSettingsUtils_1.GameSettingsUtils.ApplyVegetationDensity(0), GameSettingsUtils_1.GameSettingsUtils.ApplySkinDamageMode(0), GameSettingsUtils_1.GameSettingsUtils.ApplyBloomEnable(0), GameSettingsUtils_1.GameSettingsUtils.ApplyImageDetail(0), GameSettingsUtils_1.GameSettingsUtils.ApplyNiagaraQuality(0), GameSettingsUtils_1.GameSettingsUtils.ApplyMobileResolution(0)
    }
    static ReApplyTemporaryLowQuality()
    {
        GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.IMAGEQUALITY), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.VegetationDensity), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.SkinDamageMode), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.BLOOM), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.IMAGEDETAIL), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.SHADOWQUALITY), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.NIAGARAQUALITY), GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOBILERESOLUTION)
    }
    n$i(e)
    {
        if (ModelManager_1.ModelManager.PlotModel.IsInInteraction && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 17, "交互中进剧情，直接结束交互"), ControllerHolder_1.ControllerHolder.PlotController.EndInteraction(!0)), ModelManager_1.ModelManager.PlotModel.CheckCanPlayNow(e))
        {
            ControllerHolder_1.ControllerHolder.PlotController.OnStartPlotNetwork(e);
            var _;
            t = ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode() || ModelManager_1.ModelManager.PlotModel.IsMuteAllPlot || e.IsBackground;
            t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "剧情开始时被跳过", ["IsInLogicTreeGmMode", ModelManager_1.ModelManager.AutoRunModel.IsInLogicTreeGmMode()], ["IsMuteAllPlot", ModelManager_1.ModelManager.PlotModel.IsMuteAllPlot], ["IsBackground", e.IsBackground]);
            const o = FlowData_1.FlowContext.Create();
            r = (o.Init(e, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Plot", 27, "剧情行为组开始", ["id", o.FormatId], ["num", e.StateActions.length]); this.Agd.has(o.FormatId) && ControllerHolder_1.ControllerHolder.PlotController.TogglePlotStreamingSource(!0); this.Z8f.has(o.FormatId) && (_ = this.Z8f.get(o.FormatId)) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 71, "使用独立流源Start", ["id", o.FormatId], ["pos", _]), ControllerHolder_1.ControllerHolder.PlotController.TogglePlotIndependentStreaming(!0, _)), !t && !e.IsBreakdown && this.FHM.has(o.FormatId) && !ControllerHolder_1.ControllerHolder.WorldController.EnableWorldOrigin);
            r && ControllerHolder_1.ControllerHolder.WorldController.SetEnableWorldOriginForPlot(!0, o.FormatId), FlowLaunchResCheckHardCodingList_1.FlowLaunchResCheckHardCodingList.TempDisableWorldOffsetZ.has(o.FormatId) && ControllerHolder_1.ControllerHolder.WorldController.SetEnableZAxisOffset(!1, "剧情流程开始"), Info_1.Info.IsLowMemoryDevice && this.EGg.has(o.FormatId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "LowQualityPlot", ["id", o.FormatId]), FlowLaunchCenter.ApplyTemporaryLowQuality());
            this.$Wm.has(o.FormatId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "DebugProtectedPlot", ["id", o.FormatId]); this.WWm = TimerSystem_1.TimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.PlotController.CloseAllUi(), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("DebugProtectedPlot")
            }, 3e4)), GlobalData_1.GlobalData.BpEventManager.演出状态改变时.Broadcast(o.FormatId, 0), ControllerHolder_1.ControllerHolder.FlowController.ExecuteActions(e.StateActions, o, () =>
            {
                this.Agd.has(o.FormatId) && ControllerHolder_1.ControllerHolder.PlotController.TogglePlotStreamingSource(!1);
                this.Z8f.has(o.FormatId) && (ControllerHolder_1.ControllerHolder.PlotController.TogglePlotIndependentStreaming(!1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 71, "使用独立流源End", ["id", o.FormatId]), FlowLaunchResCheckHardCodingList_1.FlowLaunchResCheckHardCodingList.TempDisableWorldOffsetZ.has(o.FormatId) && ControllerHolder_1.ControllerHolder.WorldController.SetEnableZAxisOffset(!0, "剧情流程结束"), r && ControllerHolder_1.ControllerHolder.WorldController.SetEnableWorldOriginForPlot(!1, o.FormatId), Info_1.Info.IsLowMemoryDevice && this.EGg.has(o.FormatId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "LowQualityPlot恢复", ["id", o.FormatId]), FlowLaunchCenter.ReApplyTemporaryLowQuality());
                this.WWm?.Remove();
                this.WWm = void 0, ControllerHolder_1.ControllerHolder.PlotController.OnEndPlotNetwork(), GlobalData_1.GlobalData.BpEventManager.演出状态改变时.Broadcast(o.FormatId, 1), o.Callback && (o.Callback(); o.Callback = void 0, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 46, "执行了flowContext的Callback", ["incId", o.FlowIncId], ["id", o.FormatId], ["IsSkip", o.IsBackground]), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "EndFlow", ["incId", o.FlowIncId], ["id", o.FormatId], ["IsSkip", o.IsBackground]), o.Recycle();
                this.StartPlotNetworkPending()
            }), e.Recycle()
        }
    }
}(exports.FlowLaunchCenter = FlowLaunchCenter).s$i = -1;
//# sourceMappingURL=FlowLaunchCenter.js.map
