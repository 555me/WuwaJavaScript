"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelPlayController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../../LevelGamePlay/LevelGeneralNetworks"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    BattleNetController_1 = require("../../World/Controller/BattleNetController"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    ActivityDoubleRewardController_1 = require("../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    ControllerWithAssistantBase_1 = require("../GeneralLogicTree/ControllerAssistant/ControllerWithAssistantBase"),
    GeneralLogicTreeUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeUtil"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    MapController_1 = require("../Map/Controller/MapController"),
    PowerController_1 = require("../Power/PowerController"),
    GuideLineAssistant_1 = require("../QuestNew/Controller/GuideLineAssistant"),
    ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController"),
    LevelPlayDefine_1 = require("./LevelPlayDefine"),
    LevelPlayModel_1 = require("./LevelPlayModel"),
    WAIT_ENTITY_OVER_TIME = 9e4,
    assistantMap = {
        [0]: void 0
    };
class LevelPlayController extends ControllerWithAssistantBase_1.ControllerWithAssistantBase {
    static OnRegisterNetEvent() {
        super.OnRegisterNetEvent(), Net_1.Net.Register(28760, LevelPlayController.Opi), Net_1.Net.Register(16396, LevelPlayController.kpi), Net_1.Net.Register(29347, LevelPlayController.Fpi), Net_1.Net.Register(22425, LevelPlayController.Vpi), Net_1.Net.Register(21496, LevelPlayController.Hpi), Net_1.Net.Register(27813, LevelPlayController.jpi), Net_1.Net.Register(29366, LevelPlayController.oja)
    }
    static OnUnRegisterNetEvent() {
        super.OnRegisterNetEvent(), Net_1.Net.UnRegister(28760), Net_1.Net.UnRegister(16396), Net_1.Net.UnRegister(29347), Net_1.Net.UnRegister(22425), Net_1.Net.UnRegister(21496), Net_1.Net.UnRegister(27813), Net_1.Net.UnRegister(29366)
    }
    static OnAddEvents() {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged, LevelPlayController.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, LevelPlayController.dLe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharOnRoleDead, LevelPlayController.Uku), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, LevelPlayController.nye)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged, LevelPlayController.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, LevelPlayController.dLe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharOnRoleDead, LevelPlayController.Uku), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, LevelPlayController.nye), super.OnRemoveEvents()
    }
    static RegisterAssistant() {
        this.AddAssistant(0, new GuideLineAssistant_1.GuideLineAssistant(Protocol_1.Aki.Protocol.hps.Proto_BtTypeLevelPlay))
    }
    static cYt(e) {
        if (this.Assistants) return this.Assistants.get(e)
    }
    static OnInit() {
        return this.InitTickOptimize(60, 120), super.OnInit()
    }
    static Wpi() {
        const l = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (l) {
            var e = ModelManager_1.ModelManager.LevelPlayModel,
                r = e.GetProcessingLevelPlayInfos();
            if (0 === r.size) e.SetTrackLevelPlayId(LevelPlayDefine_1.INVALID_LEVELPLAYID);
            else {
                let t = e.GetTrackLevelPlayInfo();
                !t || t.CanTrack && (t.UpdateDistanceSquared(l), t.IsInTrackRange()) || (t = void 0);
                const o = e.GetTrackLevelPlayId();
                r.forEach((e, r) => {
                    r !== o && e.CanTrack && (t ? e.TrackPriority < t.TrackPriority || (e.TrackPriority > t.TrackPriority ? (e.UpdateDistanceSquared(l), e.IsInTrackRange() && (t = e)) : (e.UpdateDistanceSquared(l), e.IsInTrackRange() && e.CacheDistanceSquared < t.CacheDistanceSquared && (t = e))) : (e.UpdateDistanceSquared(l), e.IsInTrackRange() && (t = e)))
                });
                r = t?.Id ?? LevelPlayDefine_1.INVALID_LEVELPLAYID;
                e.SetTrackLevelPlayId(r)
            }
        }
    }
    static Kpi(e) {
        ModelManager_1.ModelManager.TrackModel.IsTracking(4, e) && MapController_1.MapController.RequestTrackMapMark({
            MarkType: 10,
            MarkId: e,
            Track: !1
        })
    }
    static ReceiveReward(t, l) {
        if (!ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward) {
            const M = ModelManager_1.ModelManager.CreatureModel.GetEntity(t);
            if (M) {
                var o = M.Entity.GetComponent(0),
                    a = o.GetPbDataId();
                const y = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfoByRewardEntityId(a);
                if (y) {
                    a = ConfigManager_1.ConfigManager.LevelPlayConfig.GetExchangeRewardInfo(y.RewardId);
                    if (a && a.Cost) {
                        const C = a.Cost.get(5);
                        let e = !(ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !0),
                            r = void 0;
                        if (0 < l) {
                            const y = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(l);
                            y && "SilentArea" === y.LevelPlayType && (r = ActivityDoubleRewardController_1.ActivityDoubleRewardController.GetDungeonUpActivity([3], !1)) && 0 < r.LeftUpCount && (e = !0)
                        }
                        var [l, n, i, _, s] = ModelManager_1.ModelManager.ActivityRegressModel.GetLevelPlayDoubleDropTuple(l), v = 0 < a.SharedId;
                        if (a.SharedId === LevelPlayDefine_1.WEEK_SHARE_ID) {
                            var g = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(a.SharedId);
                            if (ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetShareMaxCount(a.SharedId) <= g) return ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Week_InstanceDungeonRewardTimeNotEnough_Text"), void(ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1)
                        }
                        if (!l && !v && ModelManager_1.ModelManager.FunctionModel.IsOpen(10071) && CommonParamById_1.configCommonParamById.GetIntArrayConfig("MultiExchangeLevelPlayType")?.includes(y.LevelPlayTypeNumber)) {
                            a = {
                                SinglePowerCost: C,
                                RewardCallBack: e => {
                                    LevelPlayController.RequestReceiveReward(t, e, y)
                                },
                                NeedResetLevelPlayModelRewardFlag: !0
                            };
                            e && (a.Tip = r?.GetFullTip()), UiManager_1.UiManager.OpenView("PowerMagnificationRewardPopView", a)
                        } else {
                            g = new ConfirmBoxDefine_1.ConfirmBoxDataNew(64);
                            g.ShowPowerItem = !0, g.IsEscViewTriggerCallBack = !1, g.CanExecuteCloseFunc = e => 2 !== e || ModelManager_1.ModelManager.PowerModel.IsPowerEnough(C), g.SetTextArgs(C.toString());
                            const L = LevelPlayController.pcm(o); - 1 !== L && (g.SetBtnText(0, ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Text_ButtonTextRetry_Text", "")), g.FunctionMap.set(1, () => {
                                ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1, LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntityInteractOption(t, L, e => M.Entity?.GetComponent(207)?.GetInteractController()?.HandleInteractResponse(e.Q4n, e.UIs))
                            })), g.FunctionMap.set(2, () => {
                                LevelPlayController.Qpi(C) && LevelPlayController.RequestReceiveReward(t, 1, y)
                            }), g.DestroyFunction = () => {
                                ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1
                            }, e && r && (g.Tip = r.GetFullTip()), l && (v = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(s), a = StringUtils_1.StringUtils.FormatStaticBuilder(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(_), n, i), g.Tip = "" + v + a), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(g)
                        }
                    }
                }
            }
        }
    }
    static pcm(e) {
        e = e.GetPbEntityInitData();
        if (e) {
            var r = (0, IComponent_1.getComponent)(e.ComponentsData, "InteractComponent");
            if (r && r.Options)
                for (let e = 0; e < r.Options.length; e++) {
                    var t = r.Options[e];
                    if ("Actions" === t.Type.Type && "ResetLevelPlay" === t.Type.Actions?.[0]?.Name) return e
                }
        }
        return -1
    }
    static RequestReceiveReward(e, r, t) {
        e = Protocol_1.Aki.Protocol.Jns.create({
            F4n: MathUtils_1.MathUtils.NumberToLong(e),
            Cal: r
        });
        ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId = t.Id, Net_1.Net.Call(29375, e, e => {
            ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId = 0, e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (e = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(e.Q4n), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e)) : t.UpdateCanGetReward(!1)
        })
    }
    static Qpi(e) {
        var r;
        return !!ModelManager_1.ModelManager.PowerModel.IsPowerEnough(e) || (r = ConfigManager_1.ConfigManager.TextConfig.GetTextById("ReceiveLevelPlayPowerNotEnough"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(r), PowerController_1.PowerController.OpenPowerView(2, ModelManager_1.ModelManager.PowerModel.GetCurrentNeedPower(e)), !1)
    }
    static E6c() {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroLevelPlaySubsystem.StaticClass());
        e?.IsValid() && e.ProcessAllItems()
    }
    static async Dku(e) {
        for (const l of await BattleNetController_1.BattleNetController.RequestBatchCaptureEntity(e)) {
            var r = EntitySystem_1.EntitySystem.Get(l),
                t = r?.GetComponent(155);
            r?.Valid && t && t.AfterCapture()
        }
    }
    static Bku(e, r = 0) {
        var t, l, o, a, n = [];
        for ([t, l] of ModelManager_1.ModelManager.VisionCaptureModel.GetVisionFinish()) e.RangeAbsorbPbDataIds.has(t) && (a = (o = EntitySystem_1.EntitySystem.Get(l))?.GetComponent(1), o?.Valid) && a && (ModelManager_1.ModelManager.LevelPlayModel.EntityPositionRangeCheck?.GetOrAdd(e.RangeAbsorbPhantom.AutoAbsorbRangeEntity), ModelManager_1.ModelManager.LevelPlayModel.EntityPositionRangeCheck?.CheckReachedPosition(e.RangeAbsorbPhantom.AutoAbsorbRangeEntity, a.ActorLocationProxy)) && n.push(l);
        n.length <= 0 || this.Dku(n)
    }
    static uMm(e, t, l) {
        if (0 < l.GameplayTags.Num()) {
            e = ActorUtils_1.ActorUtils.GetEntityByActor(e);
            if (!e?.Valid || !e.Entity?.Valid) return;
            var o = e.Entity.CheckGetComponent(215);
            if (!o) return;
            for (let e = 0, r = l.GameplayTags.Num(); e < r; ++e) {
                var a = l.GameplayTags.Get(e);
                if (!o.HasTag(a.TagId)) return
            }
        }
        for (let e = 0, r = t.GameplayTags.Num(); e < r; ++e) {
            var n = t.GameplayTags.Get(e);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, n)
        }
    }
    static kku(e) {
        if (e.Children) {
            ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.has(e.Id) ? ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.get(e.Id).Enable = !0 : ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.set(e.Id, new LevelPlayModel_1.NightmareKillInfo(!0, 0, 0, e.RangeAbsorbPhantom.IntervalKillNumber));
            for (const t of e.Children) {
                var r = t.split("_"),
                    r = r[r.length - 1],
                    r = MathUtils_1.MathUtils.StringToNumber(r);
                if (r) {
                    e.RangeAbsorbPbDataIds.add(r);
                    r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(r);
                    if (r) {
                        r = (0, IComponent_1.getComponent)(r.ComponentsData, "SpawnMonsterComponent");
                        if (r)
                            for (const l of r.SpawnMonsterConfigs)
                                if (l.TargetsToAwake)
                                    for (const o of l.TargetsToAwake) e.RangeAbsorbPbDataIds.add(o)
                    }
                }
            }
        }
    }
    static Oku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos?.has(e.Id) && (ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.get(e.Id).Enable = !1)
    }
    static qku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos?.delete(e.Id)
    }
    static H0n(e, r, t) {
        var l;
        t?.Valid && (l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && l === t && (r ? this.kku(e) : this.Oku(e))
    }
    static Gku(e) {
        var r, t = e.RangeAbsorbPhantom.PlayerActiveFuncRangeEntity,
            t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
        t?.Valid && t.Entity?.Valid && ((r = t.Entity?.GetComponent(89)) ? r.IsOverlappingPlayer() ? this.kku(e) : EventSystem_1.EventSystem.AddWithTargetUseHoldKey(e, t.Entity, EventDefine_1.EEventName.OnEntityInOutRangeLocal, this.H0n.bind(this, e)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 72, "范围吸收声骸功能没有正确配置范围实体", ["LevelPlayId", e.Id], ["RangeAbsorbPhantom", e.RangeAbsorbPhantom]))
    }
    static Fku(r) {
        if ("NightmareSpawnPoint" === r.LevelPlayType)
            if (r.RangeAbsorbPhantom) {
                const t = r.RangeAbsorbPhantom.PlayerActiveFuncRangeEntity;
                var e;
                ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)?.Valid ? this.Gku(r) : (ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.has(r.Id) && ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.get(r.Id)?.Cancel(), e = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("LevelPlayController.RegisterNightmareRangeEntity", t, e => {
                    e ? this.Gku(r) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 72, "Entity加载超时或已被移除", ["PbDataId", t])
                }, WAIT_ENTITY_OVER_TIME, !1), ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.set(r.Id, e))
            }
    }
    static Nku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.has(e.Id) && (ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.get(e.Id)?.Cancel(), ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.delete(e.Id)), EventSystem_1.EventSystem.RemoveAllTargetUseKey(e), this.qku(e)
    }
    static LogReportMotorcycleLevelPlay(e, r, t, l = 2, o = 1) {
        var a, n = Global_1.Global.BaseCharacter?.CachedActorLocation;
        n ? ((a = new LogReportDefine_1.ExploreEntityLogEvent).i_config_id = e, a.i_type = r, a.interaction = o, void 0 !== t && (a.i_status = t ? 2 : 1), a.i_result = l, a.f_pos_x = n.X, a.f_pos_y = n.Y, a.f_pos_z = n.Z, a.i_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.AreaId, a.i_father_area_id = ModelManager_1.ModelManager.AreaModel.AreaInfo.Father, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(a)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 18, "埋点上报错误：玩家坐标为空")
    }
}
exports.LevelPlayController = LevelPlayController, (_a = LevelPlayController).OnTick = e => {
    ModelManager_1.ModelManager.GeneralLogicTreeModel.IsWakeUp && (LevelPlayController.Wpi(), LevelPlayController.cYt(0)?.Tick(e))
}, LevelPlayController.Opi = e => {
    for (const t of e.Dxs) {
        var r = ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(t.s5n);
        r.UpdateState(t.Y4n), r.UpdateFirstPass(t.vDs), r.UpdateRefreshTime(t.Lxs), r.IsClose && void 0 !== r.MarkConfig && 0 < r.MarkConfig.MarkId && LevelPlayController.Kpi(r.MarkConfig.MarkId), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "下发已开启的玩法", ["玩法id", t.s5n], ["玩法状态", LevelPlayDefine_1.levelPlayStatusLogString[t.Y4n]], ["是否首通", t.vDs], ["开启时间", t.Lxs])
    }
}, LevelPlayController.kpi = e => {
    var r, e = e.s5n,
        t = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e);
    t ? (t.UpdateFirstPass(!0), t.FirstRewardId && (r = ConfigManager_1.ConfigManager.GenericPromptConfig.GetPromptInfo(LevelPlayDefine_1.GAMEPLAY_FIRST_PROMPT_TYPE_ID), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(r.TypeId, void 0, void 0, void 0, void 0, LevelPlayDefine_1.GAMEPLAY_FIRST_PROMPT_TYPE_ID)), (r = t.LevelPlayFirstPassAction) && 0 < r.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 33, "开始执行玩法首通动作"), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(r, LevelGeneralContextDefine_1.LevelPlayContext.Create(t.Id))), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "玩法首通信息推送", ["id", e])) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneGameplay", 18, "玩法首通时，玩法不存在", ["玩法Id", e])
}, LevelPlayController.Fpi = e => {
    var r = e.s5n,
        t = e.Bb_;
    switch (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelPlayStateNotify, r, e.Y4n), e.Y4n) {
        case 1:
        case 2:
            var l = ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(r);
            l.UpdateState(e.Y4n), l.UpdateCompleteNumber(t), ModelManager_1.ModelManager.WorldMapModel?.CheckGamePlayIsTracked(l);
            break;
        case 0:
            l = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(r);
            l && (ModelManager_1.ModelManager.LevelPlayModel.LevelPlayClose(l), l.MarkConfig) && 0 < l.MarkConfig.MarkId && LevelPlayController.Kpi(l.MarkConfig.MarkId);
            break;
        case 3:
            ModelManager_1.ModelManager.LevelPlayModel.LevelPlayFinish(r)
    }
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 18, "玩法状态改变", ["玩法id", r], ["玩法状态", LevelPlayDefine_1.levelPlayStatusLogString[e.Y4n]])
}, LevelPlayController.Hpi = e => {
    var r = e.s5n;
    let t = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(r);
    t = t || ModelManager_1.ModelManager.LevelPlayModel.EnterLevelPlayRange(r), LevelPlayController.Fku(t), t.UpdateState(e.Y4n), t.UpdateCanGetReward(e.Txs);
    e = t.LevelPlayEnterAction;
    t.CanExecOpenAction && e && 0 < e.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 33, "开始执行玩法进入动作(Finish状态下不会执行)"), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(e, LevelGeneralContextDefine_1.LevelPlayContext.Create(t.Id))), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "玩法进入", ["id", r]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnEnterLevelPlayNotify, r)
}, LevelPlayController.jpi = e => {
    var e = e.s5n,
        r = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, e), ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e));
    r && LevelPlayController.Nku(r), ModelManager_1.ModelManager.LevelPlayModel.LeaveLevelPlayRange(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "玩法离开", ["id", e])
}, LevelPlayController.oja = e => {
    var r, t = e.s5n,
        e = MathUtils_1.MathUtils.LongToNumber(e.ZLs),
        e = Math.floor(e - TimeUtil_1.TimeUtil.GetServerTime());
    e <= 0 || (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Levelplay_reflesh"), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(StringUtils_1.StringUtils.Format(r, e.toString())), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 65, "多人联机获奖提示", ["id", t], ["countdown", e]))
}, LevelPlayController.Vpi = e => {
    var r = e.s5n;
    ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(r).UpdateRefreshTime(e.pDs), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 18, "玩法开启时间更新", ["id", r], ["OpenTime", e.pDs])
}, LevelPlayController.M6c = (e, r, t) => {
    var l = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
    l?.Valid ? l.Entity === e && LevelPlayController.E6c() : Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72, "[OnAnyCharGravityDirectChanged] 玩家实体无效")
}, LevelPlayController.dLe = () => {
    LevelPlayController.E6c()
}, LevelPlayController.V1m = (e, r, t, l) => {
    _a.uMm(r, t, l)
}, LevelPlayController.j1m = (e, r, t, l, o, a) => {
    _a.uMm(r, o, a)
}, LevelPlayController.nye = () => {
    var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(Global_1.Global.BaseCharacter, UE.KuroLevelPlaySubsystem.StaticClass());
    e?.IsValid() && (e.OnSpecificTagActorHit.Clear(), e.OnSpecificTagActorHit.Add(LevelPlayController.j1m), e.OnSpecificTagActorBeginOverlap.Clear(), e.OnSpecificTagActorBeginOverlap.Add(LevelPlayController.V1m))
}, LevelPlayController.Uku = e => {
    var r, t, l, o = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(e);
    for ([r, t] of ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos) t.Enable && (l = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(r)) && l.RangeAbsorbPbDataIds?.has(o) && (t.CurrentKillCount++, t.CurrentKillCount >= t.IntervalKillNumber[t.CurrentIntervalIndex % t.IntervalKillNumber.length]) && (t.CurrentKillCount = 0, t.CurrentIntervalIndex = (t.CurrentIntervalIndex + 1) % t.IntervalKillNumber.length, l.RangeAbsorbPhantom?.DelayTime ? TimerSystem_1.TimerSystem.Delay(_a.Bku.bind(_a, l), l.RangeAbsorbPhantom?.DelayTime * CommonDefine_1.MILLIONSECOND_PER_SECOND) : _a.Bku(l))
};
//# sourceMappingURL=LevelPlayController.js.map