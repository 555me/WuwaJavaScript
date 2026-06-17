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
    ActivityDoubleRewardController_1 = require(
        "../Activity/ActivityContent/DoubleReward/ActivityDoubleRewardController"),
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
        super.OnRegisterNetEvent(), Net_1.Net.Register(28760, LevelPlayController.Opi), Net_1.Net.Register(
                16396, LevelPlayController.kpi), Net_1.Net.Register(29347, LevelPlayController.Fpi), Net_1.Net
            .Register(22425, LevelPlayController.Vpi), Net_1.Net.Register(21496, LevelPlayController.Hpi), Net_1
            .Net.Register(27813, LevelPlayController.jpi), Net_1.Net.Register(29366, LevelPlayController.oja)
    }
    static OnUnRegisterNetEvent() {
        super.OnRegisterNetEvent(), Net_1.Net.UnRegister(28760), Net_1.Net.UnRegister(16396), Net_1.Net
            .UnRegister(29347), Net_1.Net.UnRegister(22425), Net_1.Net.UnRegister(21496), Net_1.Net.UnRegister(
                27813), Net_1.Net.UnRegister(29366)
    }
    static OnAddEvents() {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AnyCharGravityDirectChanged,
            LevelPlayController.M6c), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnUpdateSceneTeam, LevelPlayController.dLe), EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.CharOnRoleDead, LevelPlayController.Uku), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.WorldDone, LevelPlayController.nye)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AnyCharGravityDirectChanged,
            LevelPlayController.M6c), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnUpdateSceneTeam, LevelPlayController.dLe), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.CharOnRoleDead, LevelPlayController.Uku), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.WorldDone, LevelPlayController.nye), super.OnRemoveEvents()
    }
    static RegisterAssistant() {
        this.AddAssistant(0, new GuideLineAssistant_1.GuideLineAssistant([Protocol_1.Aki.Protocol.hps
            .Proto_BtTypeLevelPlay
        ]))
    }
    static cYt(e) {
        if (this.Assistants) return this.Assistants.get(e)
    }
    static OnInit() {
        return this.InitTickOptimize(60, 120), super.OnInit()
    }
    static Wpi() {
        const a = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (a) {
            const o = ModelManager_1.ModelManager.LevelPlayModel;
            var e = o.GetProcessingLevelPlayInfos();
            if (0 === e.size) o.SetTrackLevelPlayId(LevelPlayDefine_1.INVALID_LEVELPLAYID);
            else {
                let t = o.GetTrackLevelPlayInfo();
                t && (t = t.CanTrack && (t.UpdateDistanceSquared(a), t.IsInTrackRange()) ? t : void 0)
                    ?.Tree?.GetBlackBoard()
                    ?.IsTrackBoundToParent && (t = void 0);
                const n = o.GetTrackLevelPlayId();
                e.forEach((e, r) => {
                    if (r !== n && e.CanTrack) {
                        for (var [, l] of o.EverBoundLevelPlayIds ?? [])
                            if (l?.has(r)) return;
                        e?.Tree?.GetBlackBoard()
                            ?.IsTrackBoundToParent || (e?.IsOnlyTrackWhenQuestBind ? e
                                .UpdateDistanceSquared(a) : t ? e.TrackPriority < t.TrackPriority || (e
                                    .TrackPriority > t.TrackPriority ? (e.UpdateDistanceSquared(a), e
                                        .IsInTrackRange() && (t = e)) : (e.UpdateDistanceSquared(a), e
                                        .IsInTrackRange() && e.CacheDistanceSquared < t
                                        .CacheDistanceSquared && (t = e))) : (e.UpdateDistanceSquared(
                                    a), e.IsInTrackRange() && (t = e)))
                    }
                });
                e = t?.Id ?? LevelPlayDefine_1.INVALID_LEVELPLAYID;
                o.SetTrackLevelPlayId(e)
            }
        }
    }
    static UNg() {
        const t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (t) {
            var e = ModelManager_1.ModelManager.LevelPlayModel,
                r = e.GetProcessingLevelPlayInfos();
            if (0 === r.size) e.SetTrackBoundLevelPlayId(LevelPlayDefine_1.INVALID_LEVELPLAYID);
            else {
                let l = e.GetTrackBoundLevelPlayInfo();
                l && (a = l.Tree?.GetBlackBoard()
                    ?.BoundTrackLevelPlayConfig?.TrackSwitchRule ?? "SwitchByLevelPlayTrack", (l = l
                        .CanTrack && (l.UpdateDistanceSquared(t), l.IsInTrackRange() ||
                            "SwitchByLevelPlayTrack" !== a) ? l : void 0)
                    ?.Tree?.GetBlackBoard()
                    ?.IsTrackBoundToParent || (l = void 0));
                const o = e.GetTrackBoundLevelPlayId();
                r.forEach((e, r) => {
                    r !== o && e.CanTrack && e?.Tree?.GetBlackBoard()
                        ?.IsTrackBoundToParent && (r = e.Tree?.GetBlackBoard()
                            ?.BoundTrackLevelPlayConfig?.TrackSwitchRule ?? "SwitchByLevelPlayTrack",
                            l ? e.TrackPriority < l.TrackPriority || (e.TrackPriority > l
                                .TrackPriority ? (e.UpdateDistanceSquared(t), e.IsInTrackRange() && (l =
                                    e)) : (e.UpdateDistanceSquared(t), e.IsInTrackRange() && e
                                    .CacheDistanceSquared < l.CacheDistanceSquared && (l = e))) : (e
                                .UpdateDistanceSquared(t), !e.IsInTrackRange() &&
                                "SwitchByLevelPlayTrack" === r || (l = e)))
                });
                var a = l?.Id ?? LevelPlayDefine_1.INVALID_LEVELPLAYID;
                e.SetTrackBoundLevelPlayId(a)
            }
        }
    }
    static Kpi(e) {
        ModelManager_1.ModelManager.TrackModel.IsTracking(4, e) && MapController_1.MapController
            .RequestTrackMapMark({
                MarkType: 10,
                MarkId: e,
                Track: !1
            })
    }
    static ReceiveReward(l, t) {
        if (!ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward) {
            const M = ModelManager_1.ModelManager.CreatureModel.GetEntity(l);
            if (M) {
                var a = M.Entity.GetComponent(0),
                    o = a.GetPbDataId();
                const y = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfoByRewardEntityId(o);
                if (y) {
                    o = ConfigManager_1.ConfigManager.LevelPlayConfig.GetExchangeRewardInfo(y.RewardId);
                    if (o && o.Cost) {
                        const L = o.Cost.get(5);
                        let e = !(ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !0),
                            r = void 0;
                        if (0 < t) {
                            const y = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(t);
                            y && "SilentArea" === y.LevelPlayType && (r = ActivityDoubleRewardController_1
                                    .ActivityDoubleRewardController.GetDungeonUpActivity([3], !1)) && 0 < r
                                .LeftUpCount && (e = !0)
                        }
                        var [t, n, i, _, v] = ModelManager_1.ModelManager.ActivityRegressModel
                            .GetLevelPlayDoubleDropTuple(t), s = 0 < o.SharedId;
                        if (o.SharedId === LevelPlayDefine_1.WEEK_SHARE_ID) {
                            var g = ModelManager_1.ModelManager.ExchangeRewardModel.GetExchangeRewardShareCount(
                                o.SharedId);
                            if (ConfigManager_1.ConfigManager.ExchangeRewardConfig.GetShareMaxCount(o
                                .SharedId) <= g) return ScrollingTipsController_1.ScrollingTipsController
                                .ShowTipsById("Week_InstanceDungeonRewardTimeNotEnough_Text"), void(
                                    ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1)
                        }
                        if (!t && !s && ModelManager_1.ModelManager.FunctionModel.IsOpen(10071) &&
                            CommonParamById_1.configCommonParamById.GetIntArrayConfig(
                                "MultiExchangeLevelPlayType")
                            ?.includes(y.LevelPlayTypeNumber)) {
                            o = {
                                SinglePowerCost: L,
                                RewardCallBack: e => {
                                    LevelPlayController.RequestReceiveReward(l, e, y)
                                },
                                NeedResetLevelPlayModelRewardFlag: !0
                            };
                            e && (o.Tip = r?.GetFullTip()), UiManager_1.UiManager.OpenView(
                                "PowerMagnificationRewardPopView", o)
                        } else {
                            g = new ConfirmBoxDefine_1.ConfirmBoxDataNew(64);
                            g.ShowPowerItem = !0, g.IsEscViewTriggerCallBack = !1, g.CanExecuteCloseFunc = e =>
                                2 !== e || ModelManager_1.ModelManager.PowerModel.IsPowerEnough(L), g
                                .SetTextArgs(L.toString());
                            const C = LevelPlayController.pcm(a); - 1 !== C && (g.SetBtnText(0, ConfigManager_1
                                    .ConfigManager.TextConfig.GetMultiTextByKey("Text_ButtonTextRetry_Text",
                                        "")), g.FunctionMap.set(1, () => {
                                    ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1,
                                        LevelGeneralNetworks_1.LevelGeneralNetworks
                                        .RequestEntityInteractOption(l, C, e => M.Entity?.GetComponent(
                                                213)
                                            ?.GetInteractController()
                                            ?.HandleInteractResponse(e.Q4n, e.UIs))
                                })), g.FunctionMap.set(2, () => {
                                    LevelPlayController.Qpi(L) && LevelPlayController.RequestReceiveReward(
                                        l, 1, y)
                                }), g.DestroyFunction = () => {
                                    ModelManager_1.ModelManager.LevelPlayModel.IsInReceiveReward = !1
                                }, e && r && (g.Tip = r.GetFullTip()), t && (s = MultiTextLang_1
                                    .configMultiTextLang.GetLocalTextNew(v), o = StringUtils_1.StringUtils
                                    .FormatStaticBuilder(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(_),
                                        n, i), g.Tip = "" + s + o), ControllerHolder_1.ControllerHolder
                                .ConfirmBoxController.ShowConfirmBoxNew(g)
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
                    var l = r.Options[e];
                    if ("Actions" === l.Type.Type && "ResetLevelPlay" === l.Type.Actions?.[0]?.Name) return e
                }
        }
        return -1
    }
    static RequestReceiveReward(e, r, l) {
        e = Protocol_1.Aki.Protocol.Jns.create({
            F4n: MathUtils_1.MathUtils.NumberToLong(e),
            Cal: r
        });
        ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId = l.Id, Net_1.Net.Call(
            29375, e, e => {
                ModelManager_1.ModelManager.ActivityRegressModel.LastUnGetRewardLevelPlayId = 0, e.Q4n !==
                    Protocol_1.Aki.Protocol.Q4n.KRs ? (e = ConfigManager_1.ConfigManager.ErrorCodeConfig
                        .GetTextByErrorId(e.Q4n), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsByText(e)) : l.UpdateCanGetReward(!1)
            })
    }
    static Qpi(e) {
        var r;
        return !!ModelManager_1.ModelManager.PowerModel.IsPowerEnough(e) || (r = ConfigManager_1.ConfigManager
            .TextConfig.GetTextById("ReceiveLevelPlayPowerNotEnough"), ScrollingTipsController_1
            .ScrollingTipsController.ShowTipsByText(r), PowerController_1.PowerController.OpenPowerView(2,
                ModelManager_1.ModelManager.PowerModel.GetCurrentNeedPower(e)), !1)
    }
    static E6c() {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
            .KuroLevelPlaySubsystem.StaticClass());
        e?.IsValid() && e.ProcessAllItems()
    }
    static async Dku(e) {
        for (const t of await BattleNetController_1.BattleNetController.RequestBatchCaptureEntity(e)) {
            var r = EntitySystem_1.EntitySystem.Get(t),
                l = r?.GetComponent(160);
            r?.Valid && l && l.AfterCapture()
        }
    }
    static Bku(e, r = 0) {
        var l, t, a, o, n = [];
        for ([l, t] of ModelManager_1.ModelManager.VisionCaptureModel.GetVisionFinish()) e.RangeAbsorbPbDataIds
            .has(l) && (o = (a = EntitySystem_1.EntitySystem.Get(t))
                ?.GetComponent(1), a?.Valid) && o && (ModelManager_1.ModelManager.LevelPlayModel
                .EntityPositionRangeCheck?.GetOrAdd(e.RangeAbsorbPhantom.AutoAbsorbRangeEntity), ModelManager_1
                .ModelManager.LevelPlayModel.EntityPositionRangeCheck?.CheckReachedPosition(e.RangeAbsorbPhantom
                    .AutoAbsorbRangeEntity, o.ActorLocationProxy)) && n.push(t);
        n.length <= 0 || this.Dku(n)
    }
    static mMm(e, l, t) {
        if (0 < t.GameplayTags.Num()) {
            e = ActorUtils_1.ActorUtils.GetEntityByActor(e);
            if (!e?.Valid || !e.Entity?.Valid) return;
            var a = e.Entity.CheckGetComponent(221);
            if (!a) return;
            for (let e = 0, r = t.GameplayTags.Num(); e < r; ++e) {
                var o = t.GameplayTags.Get(e);
                if (!a.HasTag(o.TagId)) return
            }
        }
        for (let e = 0, r = l.GameplayTags.Num(); e < r; ++e) {
            var n = l.GameplayTags.Get(e);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CheckClientEvent, n)
        }
    }
    static kku(e) {
        if (e.Children) {
            ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.has(e.Id) ? ModelManager_1
                .ModelManager.LevelPlayModel.NightmareLevelPlayInfos.get(e.Id)
                .Enable = !0 : ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos.set(e.Id,
                    new LevelPlayModel_1.NightmareKillInfo(!0, 0, 0, e.RangeAbsorbPhantom.IntervalKillNumber));
            for (const l of e.Children) {
                var r = l.split("_"),
                    r = r[r.length - 1],
                    r = MathUtils_1.MathUtils.StringToNumber(r);
                if (r) {
                    e.RangeAbsorbPbDataIds.add(r);
                    r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(r);
                    if (r) {
                        r = (0, IComponent_1.getComponent)(r.ComponentsData, "SpawnMonsterComponent");
                        if (r)
                            for (const t of r.SpawnMonsterConfigs)
                                if (t.TargetsToAwake)
                                    for (const a of t.TargetsToAwake) e.RangeAbsorbPbDataIds.add(a)
                    }
                }
            }
        }
    }
    static Oku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos?.has(e.Id) && (ModelManager_1
            .ModelManager.LevelPlayModel.NightmareLevelPlayInfos.get(e.Id)
            .Enable = !1)
    }
    static qku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos?.delete(e.Id)
    }
    static H0n(e, r, l) {
        var t;
        l?.Valid && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
            ?.Valid && t === l && (r ? this.kku(e) : this.Oku(e))
    }
    static Gku(e) {
        var r, l = e.RangeAbsorbPhantom.PlayerActiveFuncRangeEntity,
            l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l);
        l?.Valid && l.Entity?.Valid && ((r = l.Entity?.GetComponent(93)) ? r.IsOverlappingPlayer() ? this.kku(
            e) : EventSystem_1.EventSystem.AddWithTargetUseHoldKey(e, l.Entity, EventDefine_1.EEventName
                .OnEntityInOutRangeLocal, this.H0n.bind(this, e)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("BehaviorTree", 72, "范围吸收声骸功能没有正确配置范围实体", ["LevelPlayId", e.Id], ["RangeAbsorbPhantom", e
                .RangeAbsorbPhantom
            ]))
    }
    static Fku(r) {
        if ("NightmareSpawnPoint" === r.LevelPlayType)
            if (r.RangeAbsorbPhantom) {
                const l = r.RangeAbsorbPhantom.PlayerActiveFuncRangeEntity;
                var e;
                ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l)
                    ?.Valid ? this.Gku(r) : (ModelManager_1.ModelManager.LevelPlayModel
                        .NightmareLevelPlayWaitEntityTask?.has(r.Id) && ModelManager_1.ModelManager
                        .LevelPlayModel.NightmareLevelPlayWaitEntityTask?.get(r.Id)
                        ?.Cancel(), e = WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId(
                            "LevelPlayController.RegisterNightmareRangeEntity", l, e => {
                                e ? this.Gku(r) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 72,
                                    "Entity加载超时或已被移除", ["PbDataId", l])
                            }, WAIT_ENTITY_OVER_TIME, !1), ModelManager_1.ModelManager.LevelPlayModel
                        .NightmareLevelPlayWaitEntityTask?.set(r.Id, e))
            }
    }
    static Nku(e) {
        ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.has(e.Id) && (
            ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.get(e.Id)
            ?.Cancel(), ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayWaitEntityTask?.delete(
                e.Id)), EventSystem_1.EventSystem.RemoveAllTargetUseKey(e), this.qku(e)
    }
    static LogReportMotorcycleLevelPlay(e, r, l, t = 2, a = 1) {
        var o, n = Global_1.Global.BaseCharacter?.CachedActorLocation;
        n ? ((o = new LogReportDefine_1.ExploreEntityLogEvent)
            .i_config_id = e, o.i_type = r, o.interaction = a, void 0 !== l && (o.i_status = l ? 2 : 1), o
            .i_result = t, o.f_pos_x = n.X, o.f_pos_y = n.Y, o.f_pos_z = n.Z, o.i_area_id = ModelManager_1
            .ModelManager.AreaModel.AreaInfo.AreaId, o.i_father_area_id = ModelManager_1.ModelManager
            .AreaModel.AreaInfo.Father, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o)
            ) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 18, "埋点上报错误：玩家坐标为空")
    }
}
exports.LevelPlayController = LevelPlayController, (_a = LevelPlayController)
    .OnTick = e => {
        ModelManager_1.ModelManager.GeneralLogicTreeModel.IsWakeUp && (LevelPlayController.Wpi(), LevelPlayController
            .UNg(), LevelPlayController.cYt(0)
            ?.Tick(e))
    }, LevelPlayController.Opi = e => {
        for (const l of e.Dxs) {
            var r = ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(l.s5n);
            r.UpdateState(l.Y4n), r.UpdateFirstPass(l.vDs), r.UpdateRefreshTime(l.Lxs), r.IsClose && void 0 !== r
                .MarkConfig && 0 < r.MarkConfig.MarkId && LevelPlayController.Kpi(r.MarkConfig.MarkId), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "下发已开启的玩法", ["玩法id", l.s5n], ["玩法状态",
                    LevelPlayDefine_1.levelPlayStatusLogString[l.Y4n]
                ], ["是否首通", l.vDs], ["开启时间", l.Lxs])
        }
    }, LevelPlayController.kpi = e => {
        var r, e = e.s5n,
            l = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e);
        l ? (l.UpdateFirstPass(!0), l.FirstRewardId && (r = ConfigManager_1.ConfigManager.GenericPromptConfig
                .GetPromptInfo(LevelPlayDefine_1.GAMEPLAY_FIRST_PROMPT_TYPE_ID), ControllerHolder_1.ControllerHolder
                .GenericPromptController.ShowPromptByItsType(r.TypeId, void 0, void 0, void 0, void 0,
                    LevelPlayDefine_1.GAMEPLAY_FIRST_PROMPT_TYPE_ID)), (r = l.LevelPlayFirstPassAction) && 0 < r
            .length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 33, "开始执行玩法首通动作"),
                ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(r,
                    LevelGeneralContextDefine_1.LevelPlayContext.Create(l.Id))), Log_1.Log.CheckInfo() && Log_1.Log
            .Info("SceneGameplay", 18, "玩法首通信息推送", ["id", e])) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "SceneGameplay", 18, "玩法首通时，玩法不存在", ["玩法Id", e])
    }, LevelPlayController.Fpi = e => {
        var r = e.s5n,
            l = e.Bb_;
        switch (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelPlayStateNotify, r, e.Y4n), e.Y4n) {
            case 1:
            case 2:
                var t = ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(r);
                t.UpdateState(e.Y4n), t.UpdateCompleteNumber(l), ModelManager_1.ModelManager.WorldMapModel
                    ?.CheckGamePlayIsTracked(t);
                break;
            case 0:
                t = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(r);
                t && (ModelManager_1.ModelManager.LevelPlayModel.LevelPlayClose(t), t.MarkConfig) && 0 < t.MarkConfig
                    .MarkId && LevelPlayController.Kpi(t.MarkConfig.MarkId);
                break;
            case 3:
                ModelManager_1.ModelManager.LevelPlayModel.LevelPlayFinish(r)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 18, "玩法状态改变", ["玩法id", r], ["玩法状态", LevelPlayDefine_1
            .levelPlayStatusLogString[e.Y4n]
        ])
    }, LevelPlayController.Hpi = e => {
        var r = e.s5n;
        let l = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(r);
        l = l || ModelManager_1.ModelManager.LevelPlayModel.EnterLevelPlayRange(r), LevelPlayController.Fku(l), l
            .UpdateState(e.Y4n), l.UpdateCanGetReward(e.Txs);
        e = l.LevelPlayEnterAction;
        l.CanExecOpenAction && e && 0 < e.length && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneGameplay", 33,
                    "开始执行玩法进入动作(Finish状态下不会执行)"), ControllerHolder_1.ControllerHolder.LevelGeneralController
                .ExecuteActionsNew(e, LevelGeneralContextDefine_1.LevelPlayContext.Create(l.Id))), Log_1.Log
        .CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "玩法进入", ["id", r]), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnEnterLevelPlayNotify, r)
    }, LevelPlayController.jpi = e => {
        var e = e.s5n,
            r = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLeaveLevelPlayNotify, e), ModelManager_1
                .ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e));
        r && LevelPlayController.Nku(r), ModelManager_1.ModelManager.LevelPlayModel.LeaveLevelPlayRange(e), Log_1.Log
            .CheckInfo() && Log_1.Log.Info("SceneGameplay", 18, "玩法离开", ["id", e])
    }, LevelPlayController.oja = e => {
        var r, l = e.s5n,
            e = MathUtils_1.MathUtils.LongToNumber(e.ZLs),
            e = Math.floor(e - TimeUtil_1.TimeUtil.GetServerTime());
        e <= 0 || (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Levelplay_reflesh"),
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(StringUtils_1.StringUtils.Format(r, e
                .toString())), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 65, "多人联机获奖提示", ["id", l],
                ["countdown", e]))
    }, LevelPlayController.Vpi = e => {
        var r = e.s5n;
        ModelManager_1.ModelManager.LevelPlayModel.SafeCreateLevelPlayInfo(r)
            .UpdateRefreshTime(e.pDs), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneGameplay", 18, "玩法开启时间更新", ["id",
                r
            ], ["OpenTime", e.pDs])
    }, LevelPlayController.M6c = (e, r, l) => {
        var t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        t?.Valid ? t.Entity === e && LevelPlayController.E6c() : Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay",
            72, "[OnAnyCharGravityDirectChanged] 玩家实体无效")
    }, LevelPlayController.dLe = () => {
        LevelPlayController.E6c()
    }, LevelPlayController.V1m = (e, r, l, t) => {
        _a.mMm(r, l, t)
    }, LevelPlayController.j1m = (e, r, l, t, a, o) => {
        _a.mMm(r, a, o)
    }, LevelPlayController.nye = () => {
        var e = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(Global_1.Global.BaseCharacter, UE
            .KuroLevelPlaySubsystem.StaticClass());
        e?.IsValid() && (e.OnSpecificTagActorHit.Clear(), e.OnSpecificTagActorHit.Add(LevelPlayController.j1m), e
            .OnSpecificTagActorBeginOverlap.Clear(), e.OnSpecificTagActorBeginOverlap.Add(LevelPlayController.V1m))
    }, LevelPlayController.Uku = e => {
        var r, l, t, a = ModelManager_1.ModelManager.CreatureModel.GetCreaturePbDataId(e);
        for ([r, l] of ModelManager_1.ModelManager.LevelPlayModel.NightmareLevelPlayInfos) l.Enable && (t =
            ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(r)) && t.RangeAbsorbPbDataIds?.has(a) && (l
            .CurrentKillCount++, l.CurrentKillCount >= l.IntervalKillNumber[l.CurrentIntervalIndex % l
                .IntervalKillNumber.length]) && (l.CurrentKillCount = 0, l.CurrentIntervalIndex = (l
                .CurrentIntervalIndex + 1) % l.IntervalKillNumber.length, t.RangeAbsorbPhantom?.DelayTime ?
            TimerSystem_1.TimerSystem.Delay(_a.Bku.bind(_a, t), t.RangeAbsorbPhantom?.DelayTime * CommonDefine_1
                .MILLIONSECOND_PER_SECOND) : _a.Bku(t))
    };
//# sourceMappingURL=LevelPlayController.js.map
