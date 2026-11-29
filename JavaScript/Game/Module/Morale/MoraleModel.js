"use strict";
var __decorate = this && this.__decorate || function (e, t, r, a)
{
    var o;
    i = arguments.length;
    s = i < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, r) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, r, a);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (s = (i < 3 ? o(s) : 3 < i ? o(t, r, s) : o(t, r)) || s);
    return 3 < i && s && Object.defineProperty(t, r, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MoraleModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Macro_1 = require("../../../Core/Preprocessor/Macro");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
FormationDataController_1 = require("../Abilities/FormationDataController");
ActivityMoraleController_1 = require("../Activity/ActivityContent/Morale/ActivityMoraleController");
MapDefine_1 = require("../Map/MapDefine");
TrainingDegreeModel_1 = require("../TrainingDegree/TrainingDegreeModel");
MoraleAreaData_1 = require("./Data/MoraleAreaData");
MoraleBuffData_1 = require("./Data/MoraleBuffData");
class MoraleModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.AreaDataMap = new Map;
        this.AreaDataList = [];
        this.ProgressRewardList = [];
        this.ProgressRewardMap = new Map;
        this.FlagMap = new Map;
        this.MarkIdToFlagId = new Map;
        this.BuffList = [];
        this.BuffMap = new Map;
        this.BuffActiveTipsList = [];
        this.IsInitData = !1;
        this.UnlockFlagSet = new Set;
        this.PlayerMoraleAreaId = 0;
        this.ActiveAreaBuffSet = new Set;
        this.TipsAreaBuffSet = new Set;
        this.GamePlayFinishTeamBuffId = 632400160;
        this.UiEnterConfig = void 0;
        this.UiLoopConfig = void 0;
        this.ExploreBoxEntityIds = void 0;
        this.CacheAreaBuffIdList = []
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return !0
    }
    OnLeaveLevel()
    {
        return !0
    }
    InitData()
    {
        this.IsInitData || (this.IsInitData = !0; this.n_u(); this.O$1(); this.q$1(); this.TJ1(); this.CheckCacheAreaBuffIdList())
    }
    n_u()
    {
        this.UnlockFlagSet = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleAreaUnlockFlagSet) ?? new Set;
        this.ActiveAreaBuffSet = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleActiveAreaBuff) ?? new Set;
        this.TipsAreaBuffSet = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleTipsAreaBuff) ?? new Set
    }
    SaveLocalData()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleAreaUnlockFlagSet; this.UnlockFlagSet)
    }
    O$1()
    {
        ConfigManager_1.ConfigManager.MoraleConfig.GetAllAreaConfigList().forEach(e =>
        {
            e = MoraleAreaData_1.MoraleAreaData.Create(e);
            this.AreaDataMap.set(e.Id, e);
            this.AreaDataList.push(e);
            e.GetFlagList().forEach(e =>
            {
                this.FlagMap.set(e.Id, e), 0 < e.Config.MarkId && this.MarkIdToFlagId.set(e.Config.MarkId, e.Id)
            })
        });
        this.AreaDataList.sort((e, t) => e.Id - t.Id)
    }
    q$1()
    {
        const o = ConfigManager_1.ConfigManager.MoraleConfig.GetAllScoreConfigList();
        i = this.GetCurrentProgressScore();
        o.forEach((e, t) =>
        {
            var r = e.ScoreReward;
            r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(r)[0] ?? [
            {
                ItemId: 2,
                IncId: 0
            }, 0];
            a = e.NeedScore;
            t = 0 < t ? o[t - 1].NeedScore : 0;
            e = {
                Id: e.Id,
                IsReceived: !1,
                IsCanReceived: i >= a,
                ItemId: r[0].ItemId,
                ItemNum: r[1],
                TargetScore: a,
                LastTargetScore: t,
                IsInCurrentStage: i >= t && i < a,
                StartScore: i
            };
            this.ProgressRewardList.push(e);
            this.ProgressRewardMap.set(e.Id, e)
        });
        this.ProgressRewardList.sort((e, t) => e.Id - t.Id);
        this.s_u(i)
    }
    TJ1()
    {
        ConfigManager_1.ConfigManager.MoraleConfig.GetAllMoraleLvPowerConfigList().forEach(e =>
        {
            e = MoraleBuffData_1.MoraleBuffData.Create(e);
            this.BuffMap.set(e.Id, e);
            this.BuffList.push(e)
        });
        this.BuffList.sort((e, t) => e.Id - t.Id);
        for (let e = 1; e < this.BuffList.length; e++)
        {
            var t = this.BuffList[e];
            r = this.BuffList[e - 1];
            t.SetStartStageLv(r.EndStageLv + 1);
            t.SetIndex(e)
        }
    }
    GetAreaData(e)
    {
        return this.AreaDataMap.get(e)
    }
    async RequestProgressReward(e; t = !1)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "领取城区进度奖励", ["Id", e], ["IsAll", t]), t ? (t = this.ProgressRewardList.filter(e => e.IsCanReceived).map(e => e.Id), await ControllerHolder_1.ControllerHolder.MoraleController?.RequestProgressReward(t)) : await ControllerHolder_1.ControllerHolder.MoraleController?.RequestProgressReward([e])
    }
    ProtoProgressRewardResponse(e)
    {
        e.BVn.forEach(e =>
        {
            this.ProgressRewardMap.has(e) && ((e = this.ProgressRewardMap.get(e)).IsCanReceived = !1; e.IsReceived = !0)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MoraleProgressRewardUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateMoraleScoreBox), ActivityMoraleController_1.ActivityMoraleController.RefreshActivityRedDot()
    }
    ProtoMoralePosResponse(e)
    {
        this.PlayerMoraleAreaId = e?.puu ?? 0
    }
    GetProgressTotalScore()
    {
        var e = this.ProgressRewardList;
        return e[e.length - 1]?.TargetScore ?? 1
    }
    IsFinishProgress()
    {
        return this.GetCurrentProgressScore() >= this.GetProgressTotalScore()
    }
    GetCurrentProgressScore()
    {
        return this.GetProgressScoreFormFlag() + this.GetProgressScoreFormBox()
    }
    GetProgressScoreFormFlag()
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(50)
    }
    GetProgressScoreFormBox()
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(52)
    }
    IsProgressScoreId(e)
    {
        return this.IsProgressScoreFlag(e) || this.IsProgressScoreBox(e)
    }
    IsProgressScoreFlag(e)
    {
        return 50 === e
    }
    IsProgressScoreBox(e)
    {
        return 52 === e
    }
    GetProgressRewardPercent()
    {
        return Math.min(1; this.GetCurrentProgressScore() / this.GetProgressTotalScore())
    }
    GetUnbreakableLvExp()
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(47)
    }
    GetMoraleLvExp()
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(48)
    }
    IsExistScoreBoxRewardCanGet()
    {
        return this.ProgressRewardList.some(e => e.IsCanReceived)
    }
    IsAllScoreBoxRewardReceived()
    {
        return this.ProgressRewardList.every(e => e.IsReceived)
    }
    RedDotScoreBox()
    {
        return this.IsExistScoreBoxRewardCanGet()
    }
    RedDotAreaBuff()
    {
        return !(0 < this.ActiveAreaBuffSet.size) && this.IsExistNewActiveAreaBuff()
    }
    RedDotFlagBox()
    {
        return this.AreaDataList.some(e => e.GetUiFlagList().some(e => e.HasBoxCanGet()))
    }
    IsExistNewActiveAreaBuff()
    {
        return !this.IsMoraleGameOver() && this.AreaDataList.some(e => e.IsNewActiveAreaBuff)
    }
    ClearNewActiveAreaBuff()
    {
        var e = this.AreaDataList.filter(e => e.IsNewActiveAreaBuff);
        e.length <= 0 || (e.forEach(e =>
        {
            e.SetNewActiveAreaBuff(!1);
            this.ActiveAreaBuffSet.add(e.Id)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateMoraleAreaBuff), ActivityMoraleController_1.ActivityMoraleController.RefreshActivityRedDot(), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleActiveAreaBuff; this.ActiveAreaBuffSet))
    }
    InitActivityData(e)
    {
        this.InitData();
        this.FlagMap.forEach(e =>
        {
            e.SetActiveState(!1);
            e.SetBoxReceivedCount(0)
        }), e.sau.forEach(e =>
        {
            var t = this.FlagMap.get(e.oau);
            t && (this.UnlockFlagSet.has(t.Id) || t.SetNewUnlockState(!0); this.UnlockFlagSet.add(t.Id); t.SetActiveState(!0); t.SetBoxReceivedCount(e.nau))
        }), e.H91.forEach(e =>
        {
            e = this.ProgressRewardMap.get(e);
            e && (e.IsCanReceived = !1; e.IsReceived = !0)
        }), e.Cuu.forEach(e =>
        {
            var t = this.AreaDataMap.get(e.fuu);
            t && t.UpdateExploreBoxReceived(e.guu)
        })
    }
    ClearAllFlagNewUnlockState()
    {
        this.FlagMap.forEach(e =>
        {
            e.SetNewUnlockState(!1)
        })
    }
    GetFlagDataByMarkId(e)
    {
        e = this.MarkIdToFlagId.get(e);
        if (void 0 !== e) return this.FlagMap.get(e)
    }
    UpdateProgressScore()
    {
        const t = this.GetCurrentProgressScore();
        this.ProgressRewardList.forEach(e =>
        {
            e.StartScore = t;
            e.IsInCurrentStage = t >= e.LastTargetScore && t < e.TargetScore, e.IsReceived || e.IsCanReceived || e.TargetScore <= t && (e.IsCanReceived = !0)
        });
        this.s_u(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MoraleProgressScoreUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateMoraleScoreBox), ActivityMoraleController_1.ActivityMoraleController.RefreshActivityRedDot()
    }
    s_u(e)
    {
        var t = this.ProgressRewardList.length;
        t = this.ProgressRewardList[t - 1];
        t && t.TargetScore <= e && (t.IsInCurrentStage = !0)
    }
    UpdateProgressScoreByFlag(e, t)
    {
        this.a_u("Morale_title_27", e, t)
    }
    UpdateProgressScoreByBox(e, t)
    {
        this.a_u("Morale_title_28", e, t)
    }
    a_u(e, t, r)
    {
        if (!(this.ProgressRewardList.length <= 0))
        {
            const a = (r ?? this.GetCurrentProgressScore()) - t;
            UiManager_1.UiManager.OpenView("MoraleAreaProgressTips",
            {
                StartNum: a,
                AddNum: t,
                SourceDescKey: e,
                InfoList: this.ProgressRewardList.map(e =>
                {
                    return {
                        TargetScore: e.TargetScore,
                        LastTargetScore: e.LastTargetScore,
                        StartScore: a
                    }
                }),
                IsMultipleView: !0
            })
        }
    }
    CheckProgressScoreChange(e, t, r)
    {
        this.UpdateProgressScore();
        this.IsProgressScoreFlag(e) ? this.UpdateProgressScoreByFlag(t, r) : this.IsProgressScoreBox(e) && this.UpdateProgressScoreByBox(t, r)
    }
    GetStageProgressPercent(e)
    {
        var t = this.GetCurrentProgressScore();
        r = e.LastTargetScore;
        return t <= r ? 0 : (t - r) / (e.TargetScore - r)
    }
    IsOccupyAllArea()
    {
        return 0 < this.AreaDataList.length && this.AreaDataList.every(e => e.IsAllUiFlagActive())
    }
    IsRichTargetMoraleLv(e)
    {
        return this.GetSumMoraleLv() >= e
    }
    GetAllRoleAttrAddList()
    {
        var e = ModelManager_1.ModelManager.MoraleBattleModel?.GetMoraleLevel() ?? 0;
        t = ModelManager_1.ModelManager.MoraleBattleModel?.GetTempMoraleLevel() ?? 0;
        r = e + t;
        a = ConfigManager_1.ConfigManager.MoraleConfig?.GetRoleAttrAddConfigByLv(r);
        if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("Morale", 70, "通过士气等级得到属性成长配置-未找到", ["士气等级", e], ["临时士气等级", t], ["总士气等级", r]), [];
        const o = ConfigManager_1.ConfigManager.MoraleConfig.GetAllAttrAddIdList();
        e = [a.LifeMaxRatio, a.AtkRatio, a.DefRatio];
        const i = [];
        return e.forEach((e, t) =>
        {
            e <= 1e4 || (t = o[t]; t = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(t), i.push(
            {
                IconPath: t?.Icon ?? "",
                NameKey: t?.Name ?? "",
                Value: `+${(e-1e4)/100}%`
            }))
        }), i
    }
    GetStageBuffDataByLv(t)
    {
        var e = this.BuffList.find(e => e.StartStageLv <= t && e.EndStageLv >= t);
        return e || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "通过等级得到所在阶段Buff数据-未找到(BackEnd)", ["等级", t]); this.BuffList[this.BuffList.length - 1])
    }
    GetStageBuffData()
    {
        var e = this.GetSumMoraleLv();
        return this.GetStageBuffDataByLv(e)
    }
    GetSumMoraleLv()
    {
        return (ModelManager_1.ModelManager.MoraleBattleModel?.GetMoraleLevel() ?? 0) + (ModelManager_1.ModelManager.MoraleBattleModel?.GetTempMoraleLevel() ?? 0)
    }
    GetInTheBattleBuffInfo()
    {
        return {
            TitleKey: "Morale_title_15",
            DescInfoList: [
            {
                DescKey: "Morale_title_23"
            }]
        }
    }
    GetBattleIsShowBuff()
    {
        return !!(FormationDataController_1.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())?.GetComponent(223))?.HasBuff(this.GamePlayFinishTeamBuffId)
    }
    CheckSumLevelChanged(e, t)
    {
        e = this.GetBuffActiveTipsInfoListByLv(e, t);
        e.length <= 0 || (this.BuffActiveTipsList.push(...e); t = "MoraleBuffActiveTips", UiManager_1.UiManager.IsViewOpen(t)) || UiManager_1.UiManager.OpenView(t)
    }
    GetBuffActiveTipsInfoListByLv(e, t)
    {
        if (t <= e) return [];
        var r = [];
        for (const a of this.BuffList)
            if (!(e >= a.EndStageLv))
            {
                if (t < a.EndStageLv) break;
                r.push(
                {
                    BuffId: a.Id,
                    State: a.GetActiveState()
                })
            } return r
    }
    GetMoraleBuffDataList()
    {
        var e = new TrainingDegreeModel_1.TrainingData;
        t = new TrainingDegreeModel_1.TrainingData;
        r = new TrainingDegreeModel_1.TrainingData;
        return e.Icon = "SP_IconDeathExplore";
        e.NameId = "Morale_title_30";
        t.Icon = "SP_IconDeathKillEnemy";
        t.NameId = "Morale_title_31";
        r.Icon = "SP_IconDeathCapturePoint";
        r.NameId = "Morale_title_32", [r, e, t]
    }
    IsExistAreaFlagRewardCanGet()
    {
        return this.AreaDataList.some(e => e.IsExistFlagRewardCanGet())
    }
    IsAllAreaFlagRewardReceived()
    {
        return this.AreaDataList.every(e => e.IsAllFlagRewardReceived())
    }
    IsAllAreaFlagActive()
    {
        return this.AreaDataList.every(e => e.IsAllFlagActive())
    }
    IsProgressScoreReachTarget()
    {
        var e = ConfigManager_1.ConfigManager.MoraleConfig.GetScoreProgressRichValue();
        return this.GetCurrentProgressScore() >= e && !this.IsMoraleGameOver()
    }
    IsMoraleGameOver()
    {
        var e = ConfigManager_1.ConfigManager.MoraleConfig.GetMoraleGameOverQuestId();
        return ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) >= Protocol_1.Aki.Protocol.hTs.a3_
    }
    GetAllUnlockPlotList()
    {
        var e = this.AreaDataList.flatMap(e => e.GetUnlockPlotList());
        return 2 < e.length && MathUtils_1.MathUtils.Shuffle(e), e
    }
    GetAllNewUnlockPlotList()
    {
        return this.AreaDataList.flatMap(e => e.GetNewUnlockPlotList())
    }
    TryAddAreaBuffActiveState(t)
    {
        var e;
        this.IsInitData ? (e = this.AreaDataList.find(e => e.Config.BuffId === t)) && !e.IsNewActiveAreaBuff && (this.ActiveAreaBuffSet.has(e.Id) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "重复激活区域BuffId", ["BuffId", t]) : (e.SetNewActiveAreaBuff(!0); this.UpdateAreaBuffActiveByAreaId(e.Id); this.ActiveAreaBuffSet.size <= 0 && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateMoraleAreaBuff), ActivityMoraleController_1.ActivityMoraleController.RefreshActivityRedDot()))) : (this.CacheAreaBuffIdList.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "缓存区域BuffId", ["BuffId", t]))
    }
    CheckCacheAreaBuffIdList()
    {
        this.CacheAreaBuffIdList.length <= 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "缓存区域BuffId列表为空") : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "检测缓存的区域BuffId列表", ["BuffIdList";
this.CacheAreaBuffIdList]); this.CacheAreaBuffIdList.forEach(e =>
        {
            this.TryAddAreaBuffActiveState(e)
        }); this.CacheAreaBuffIdList.length = 0)
    }
    CheckAreaBuffRedDotState()
    {
        this.AreaDataList.some(e => e.IsNewActiveAreaBuff) && this.ClearNewActiveAreaBuff()
    }
    UpdateAreaBuffActiveByAreaId(e)
    {
        var t;
        this.TipsAreaBuffSet.has(e) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "区域Buff已提示过", ["AreaId", e]) : (t = this.AreaDataMap.get(e)) && (t = t.Config.BuffActiveDesc; this.OpenViewAreaBuffActiveTips("Morale_title_38", t); this.TipsAreaBuffSet.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MoraleTipsAreaBuff; this.TipsAreaBuffSet))
    }
    OpenViewAreaBuffActiveTips(e, t)
    {
        UiManager_1.UiManager.OpenView("MoraleAreaBuffActiveTips",
        {
            TitleKey: e,
            DescKey: t,
            IsMultipleView: !0
        })
    }
    TrackAreaExploreBox(e)
    {
        this.AreaDataMap.get(e)?.ExploreBoxIsAllGet() || ControllerHolder_1.ControllerHolder.MoraleController.RequestGetExplorerBoxTrackList(e)
    }
    ProtoMoraleTreasureBoxTraceResponse(e)
    {
        this.ExploreBoxEntityIds = e.PSs, e.PSs.length <= 0 || (this.CalcExploreBoxDistance(); this.OpenMapTrackExploreBox())
    }
    OpenMapTrackExploreBox(e)
    {
        var e = e ?? this.ExploreBoxEntityIds?.[0];
        e && (e = ModelManager_1.ModelManager.MapModel.CreateDyMarkByEntity(e, 35, 7591, MapDefine_1.BIG_WORLD_MAP_ID), ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark(
        {
            MarkType: 35,
            MarkId: e,
            Track: !0,
            TrackMode: 0
        }); e = {
            MarkId: e,
            MarkType: 35
        }, ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(2, !1, e))
    }
    CheckExplorerBoxOpen(e)
    {
        const t = ModelManager_1.ModelManager.CreatureModel?.GetCreaturePbDataId(e);
        this.ExploreBoxEntityIds?.[0] !== t ? (e = this.ExploreBoxEntityIds?.findIndex(e => e === t)) && -1 !== e && this.ExploreBoxEntityIds?.splice(e, 1) : (this.ExploreBoxEntityIds?.shift(); this.ExploreBoxEntityIds?.length ? (this.CalcExploreBoxDistance(); this.OpenMapTrackExploreBox()) : 35 === (e = ModelManager_1.ModelManager.MapModel.GetCurTrackMark())?.MarkType && ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark(
        {
            MarkType: 35,
            MarkId: e.MarkId,
            Track: !1,
            TrackMode: 0
        }))
    }
    CalcExploreBoxDistance()
    {
        if (this.ExploreBoxEntityIds && !(this.ExploreBoxEntityIds.length < 2))
        {
            const o = MapDefine_1.BIG_WORLD_MAP_ID;
            i = ModelManager_1.ModelManager.WorldMapModel.GetPlayerPosition();
            let r = Number.MAX_VALUE;
            a = 0;
            var e;
            i.DivisionEqual(1e3);
            this.ExploreBoxEntityIds.forEach((e, t) =>
            {
                e = ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(e, o), e.DivisionEqual(1e3 * MapDefine_1.UNIT);
                e = Vector_1.Vector.DistSquared(i, e);
                e < r && (r = e; a = t)
            }), 0 < a && (e = this.ExploreBoxEntityIds[a]; this.ExploreBoxEntityIds.splice(a, 1); this.ExploreBoxEntityIds.unshift(e)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "距离最近的宝箱", ["EntityId";
this.ExploreBoxEntityIds[0]])
        }
    }
    TestSetOccupyAllArea()
    {
        this.AreaDataList.forEach(e =>
        {
            e.GetUiFlagList().forEach(e =>
            {
                e.SetActiveState(!0)
            })
        });
        this.AreaDataList[0].GetUiFlagList()[0].SetNewUnlockState(!0)
    }
    GetAllHighMonsterProgress()
    {
        return this.AreaDataList.reduce((e, t) => e + t.GetHighMonsterProgress(), 0)
    }
    GetAllHighMonsterProgressExcludeNew()
    {
        return this.AreaDataList.reduce((e, t) => e + t.GetHighMonsterProgressExcludeNew(), 0)
    }
    GetAllHighMonsterTotal()
    {
        return this.AreaDataList.reduce((e, t) => e + t.GetHighMonsterTotal(), 0)
    }
    GetRecommendHighFlagUnActiveArea()
    {
        return this.AreaDataList.find(e => e.HighDifficultyFlagSomeUnActive())
    }
    LogInfo()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Morale", 70, "插旗模块信息", ["初始化";
this.IsInitData], ["当前城区进度";
this.GetCurrentProgressScore()], ["城区总进度";
this.GetProgressTotalScore()], ["可领取进度宝箱";
this.ProgressRewardList.filter(e => e.IsCanReceived).map(e => e.Id)], ["士气等级", ModelManager_1.ModelManager.MoraleBattleModel?.GetMoraleLevel()], ["临时士气等级", ModelManager_1.ModelManager.MoraleBattleModel?.GetTempMoraleLevel()], ["不屈士气等级", ModelManager_1.ModelManager.MoraleBattleModel?.GetMoraleIndomitableLevel()], ["士气经验-道具48";
this.GetMoraleLvExp()], ["不屈士气经验-道具47";
this.GetUnbreakableLvExp()], ["缓存区域BuffId列表";
this.CacheAreaBuffIdList], ["区域Buff激活列表";
this.ActiveAreaBuffSet], ["提示过的区域BuffId列表";
this.TipsAreaBuffSet])
    }
}
__decorate([Macro_1.MethodPruner], MoraleModel.prototype, "LogInfo", null);
exports.MoraleModel = MoraleModel;
//# sourceMappingURL=MoraleModel.js.map
