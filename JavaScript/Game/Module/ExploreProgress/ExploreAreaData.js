"use strict";
var __decorate = this && this.__decorate || function (e, t, a, r)
{
    var o;
    i = arguments.length;
    s = i < 3 ? t : null === r ? r = Object.getOwnPropertyDescriptor(t, a) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, a, r);
    else
        for (var n = e.length - 1; 0 <= n; n--)(o = e[n]) && (s = (i < 3 ? o(s) : 3 < i ? o(t, a, s) : o(t, a)) || s);
    return 3 < i && s && Object.defineProperty(t, a, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreAreaData = void 0;
const Log_1 = require("../../../Core/Common/Log");
Macro_1 = require("../../../Core/Preprocessor/Macro");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
LevelPlayReportController_1 = require("../LevelPlayReport/LevelPlayReportController");
ExploreAreaItemData_1 = require("./ExploreAreaItemData");
ExploreProgressDefine_1 = require("./ExploreProgressDefine");
class ExploreAreaData
{
    constructor()
    {
        this.AreaId = 0;
        this.CountryId = 0;
        this.StateId = 0;
        this.MapId = 0;
        this.VVt = 0;
        this.mOl = 1;
        this.MaxExploreProgress = 100;
        this.HVt = new Map;
        this.jVt = [];
        this.x7l = new Map;
        this.WVt = "";
        this.KVt = 0;
        this.dOl = [];
        this.COl = new Map;
        this.gOl = !1;
        this.pOl = !1;
        this.v8l = {
            [LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaShow]: !1,
            [LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaStory]: !1
        };
        this.R7l = !1;
        this.PreviewImage = ""
    }
    get IsReachMaxProgress()
    {
        return this.VVt >= this.MaxExploreProgress
    }
    fOl(t)
    {
        if (this.VVt !== t)
        {
            this.VVt = t;
            this.mOl = this.MaxExploreProgress;
            let e = !1;
            for (const a of this.dOl)
            {
                if (a.Goal > t)
                {
                    this.mOl = a.Goal;
                    break
                }
                a.Achieved || (a.State = 1; e = !0)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAreaExploreProgressUpdate; this.AreaId), e && (ModelManager_1.ModelManager.ExploreProgressModel.SureHasAreaRewardBox(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateMapAreaBoxReward))
        }
    }
    Initialize(e)
    {
        this.AreaId = e.AreaId;
        this.WVt = e.Title;
        this.KVt = e.SortIndex;
        this.CountryId = e.CountryId;
        this.StateId = e.StateId;
        this.MapId = e.MapConfigId;
        this.vOl();
        e = ConfigManager_1.ConfigManager.AreaConfig.GetStoryConfigByAreaIdAndStage(this.AreaId, 1);
        e && (this.PreviewImage = e.PicResource)
    }
    vOl()
    {
        ConfigManager_1.ConfigManager.ExploreProgressConfig.GetAreaStageAwardConfigByAreaId(this.AreaId)?.forEach(e =>
        {
            var t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(e.DropReward);
            const a = [];
            t?.DropPreview.forEach((e, t) =>
            {
                a.push([
                {
                    ItemId: t,
                    IncId: 0
                }, e])
            });
            t = ModelManager_1.ModelManager.ExploreProgressModel.IsAreaStageRewardIdAchieved(e.Id);
            t = {
                Id: e.Id,
                Goal: e.NeedExploreProgress,
                Rewards: a,
                Achieved: t,
                State: t ? 3 : 2
            };
            this.dOl.push(t);
            this.COl.set(e.Id, t)
        });
        this.mOl = this.dOl[0]?.Goal ?? this.MaxExploreProgress
    }
    Clear()
    {
        this.AreaId = 0;
        this.VVt = 0;
        this.mOl = 1;
        this.HVt.clear()
    }
    AddExploreAreaItemData(e)
    {
        var t;
        a = e.ExploreType;
        this.HVt.has(a) || ((t = new ExploreAreaItemData_1.ExploreAreaItemData).Initialize(e); this.HVt.set(a, t); this.jVt.push(t))
    }
    AddExploreAreaItemDataFinish()
    {
        this.SortExploreAreaItemDataList(this.jVt);
        this.w7l()
    }
    SortExploreAreaItemDataList(e)
    {
        e.sort((e, t) =>
        {
            return e.SortIndex !== t.SortIndex ? e.SortIndex - t.SortIndex : e.ConfigId - t.ConfigId
        })
    }
    w7l()
    {
        this.x7l.clear();
        this.jVt.forEach(t =>
        {
            t.SubTypes.forEach(e =>
            {
                this.x7l.set(e, t.ExploreType)
            })
        })
    }
    Refresh(e)
    {
        this.fOl(e.BPs);
        var t = ConfigManager_1.ConfigManager.ExploreProgressConfig;
        for (const r of e.HVn)
        {
            var a = t.GetExploreProgressConfigById(r.qPs)?.ExploreType ?? 0;
            this.HVt.get(a)?.Refresh(r)
        }
    }
    GetExploreAreaItemData(e)
    {
        return this.HVt.get(e)
    }
    GetAllExploreAreaItemData()
    {
        return this.jVt
    }
    GetProgress()
    {
        return this.VVt
    }
    GetNameId()
    {
        return this.WVt
    }
    GetSortIndex()
    {
        return this.KVt
    }
    GetNextStageNeedProgress()
    {
        return this.mOl
    }
    GetStageProgress(e = !1)
    {
        e = e ? 100 : 1;
        return this.GetProgress() / this.GetNextStageNeedProgress() * e
    }
    GetStageRewardDataList()
    {
        return this.dOl
    }
    UpdateAchievedStageReward(e)
    {
        e = this.COl.get(e);
        e && (e.Achieved = !0; e.State = 3)
    }
    HasCanTakeStageReward()
    {
        return this.dOl.some(e => 1 === e.State)
    }
    IsCollectAllStageReward()
    {
        return this.dOl.every(e => 3 === e.State)
    }
    IsShowRecommendPlayPoint()
    {
        for (const e of this.jVt)
            if (e.IsShowRecommendPlayPoint) return !0;
        return !1
    }
    GetRecommendExploreItemDataList(e = !0)
    {
        var t = [];
        for (const a of this.jVt)
            if (a.IsShowRecommendPlayPoint && (t.push(a), e) && t.length >= ExploreProgressDefine_1.MAX_RECOMMEND_PLAY_POINT_SHOW_NUM) break;
        return t
    }
    GetShowRecommendExploreItemDataList()
    {
        const a = [];
        var e = this.GetRecommendExploreItemDataList();
        const i = this.GetLocalAreaExplorePlayStateMap();
        r = (e.forEach(r =>
        {
            const o = i.get(r.ExploreType);
            o ? r.PlayProgressDataList.forEach((e, t) =>
            {
                var t = o.PlayPointStateList[t];
                a = 1 === e.PlayPointState;
                0 === t && a && (e.LastPlayPointState = t), i.delete(r.ExploreType)
            }) : r.IsNewRecommendPlay = !0, a.push(r)
        }), i.forEach((e, t) =>
        {
            t = this.HVt.get(t);
            t ? t.IsFinishedPlayPoint ? a.push(t) : this.LogUnFinishLocalExploreItemData(e) : this.LogNotLocalExploreItemData(e)
        }); this.SortExploreAreaItemDataList(a), []);
        var t = [];
        for (const o of a) o.IsFinishedPlayPoint ? r.push(o) : o.IsNewRecommendPlay ? t.push(o) : (t.forEach((e, t) =>
        {
            r[t] && (r[t].SetSequenceData(e); e.SetFlagSequenceData(!0))
        }); t.length = 0; r.length = 0);
        return a.filter(e => !e.GetFlagSequenceDataAndClean())
    }
    UpdatePlayPointData(o)
    {
        this.LogExploreAreaItemTypeInfo();
        this.P7l(o).forEach((e, t) =>
        {
            const r = this.HVt.get(t);
            r.ClearPlayPointData(), e.forEach(e =>
            {
                var t = o[e];
                e = Number(e);
                a = this.qx_(e, t, r);
                r.AddPlayPointData(
                {
                    PlayId: e,
                    EntityId: t.Nb_,
                    PlayState: a ?? 0,
                    IsClear: !!t.Y4_,
                    ClearInfo: t.Y4_,
                    LevelPlayMarkUnlock: t.Nzd,
                    IsUnlock: t.K6n
                })
            }), r.PlayPointDataAddFinish()
        });
        this.gOl = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AreaPlayPointUpdate; this.AreaId)
    }
    UpdateTraceEntities(e, t)
    {
        e = this.x7l.get(e);
        e && this.HVt.get(e)?.SetEntityList(t)
    }
    qx_(e, t, a)
    {
        var r = ExploreProgressDefine_1.serverPlayState2Client[t.xI_];
        if (2 !== r)
        {
            if (0 < t.Bb_)
            {
                var o = a.GetMapMarkByPlayId(e);
                if (1 === o?.HistoryState) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ExploreProgress", 70, "玩法状态转换成已完成", ["PlayId", e], ["MarkId", o?.MarkId], ["MarkName", ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(o?.MarkTitle ?? "")], ["ToState", r], ["ProtoData", t]), 2
            }
            if (0 === r)
            {
                o = a.GetMapMarkByPlayId(e);
                if (o && ModelManager_1.ModelManager.MapModel.IsConfigMarkIdUnlock(o.MarkId)) return 1
            }
        }
        return r
    }
    P7l(e)
    {
        const r = new Map;
        return Object.entries(e).forEach(([e, t]) =>
        {
            var a = this.x7l.get(t.Vb_);
            a ? (r.has(a) || r.set(a, []), r.get(a).push(e)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "没有找到探索项子类型映射到的探索类型", ["playId", e], ["playData", t])
        }), r
    }
    LogExploreAreaItemTypeInfo()
    {
        this.jVt.forEach(e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "探索项包含的子类型", ["ExploreType", e.ExploreType], ["SubTypes", e.SubTypes])
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "探索项子类型映射", ["";
this.x7l])
    }
    async CheckUpdatePlayPointData()
    {
        this.gOl || await this.RequestPlayPointData()
    }
    ClearFlagUpdatePlayPointData()
    {
        this.gOl = !1
    }
    async RequestPlayPointData()
    {
        await LevelPlayReportController_1.LevelPlayReportController.RequestPlayPointStateAsync(this.AreaId; this.GetSceneId())
    }
    GetSceneId()
    {
        return this.MapId
    }
    GetStoryList()
    {
        const a = this.GetProgress();
        r = this.GetLocalAreaStoryProgress();
        var e = ConfigManager_1.ConfigManager.AreaConfig.GetStoryList(this.AreaId);
        const o = [];
        return e?.forEach(e =>
        {
            var t = {
                IsOpen: a >= e.Unlock
            };
            t.IsOpen && (t.StoryContent = e.Content; t.StoryTitle = e.StageTitle);
            t.LockedDesc = e.LockText;
            t.IsNewOpen = t.IsOpen && e.Unlock > r, o.push(t)
        }), o
    }
    GetStoryProgress(e = !1)
    {
        var t = ConfigManager_1.ConfigManager.AreaConfig.GetStoryList(this.AreaId);
        if (!t) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ExploreProgress", 70, "区域故事进度获取失败", ["areaId";
this.AreaId]), 0;
        var e = e ? 100 : 1;
        a = this.GetProgress();
        r = t[t?.length - 1]?.Unlock ?? this.MaxExploreProgress;
        let o = r;
        for (let e = 0; e < t.length; e++)
            if (t[e].Unlock > a)
            {
                o = t[e - 1]?.Unlock ?? 0;
                break
            } return o / r * e
    }
    HasNewStoryUnlocked()
    {
        return !!ConfigManager_1.ConfigManager.AreaConfig.GetStoryList(this.AreaId) && this.GetLocalAreaStoryProgress() < this.GetStoryProgress(!0) && (this.pOl = !0)
    }
    GetLocalAreaStoryProgress()
    {
        return (LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaStoryProgress) ?? new Map).get(this.AreaId) ?? 0
    }
    SaveLocalAreaStoryProgress()
    {
        var e;
        return !!this.pOl && ((e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaStoryProgress) ?? new Map).set(this.AreaId; this.GetStoryProgress(!0)), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaStoryProgress, e); this.pOl = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.AreaStoryProgressSave), !0)
    }
    y8l()
    {
        var e = this.GetProgress();
        return Math.floor(e / ExploreProgressDefine_1.AREA_ICON_UNLOCK_PERCENT)
    }
    GetIconPercentData(e)
    {
        var t = this.y8l();
        a = Math.min(t; this.S8l(e));
        r = a;
        t = Math.max(0, t - a);
        return 0 < t && (this.v8l[e] = !0),
        {
            OpenCount: r,
            NewOpenCount: t,
            IconPath: this.PreviewImage
        }
    }
    GetIconPercentDataAreaShow()
    {
        return this.GetIconPercentData(LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaShow)
    }
    SaveLocalIconPercentAreaShow()
    {
        this.M8l(LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaShow)
    }
    GetIconPercentDataAreaStory()
    {
        return this.GetIconPercentData(LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaStory)
    }
    SaveLocalIconPercentAreaStory()
    {
        this.M8l(LocalStorageDefine_1.ELocalStorageGlobalKey.IconPercentAreaStory)
    }
    S8l(e)
    {
        return (LocalStorage_1.LocalStorage.GetGlobal(e) ?? new Map).get(this.AreaId) ?? 0
    }
    M8l(e)
    {
        var t;
        this.v8l[e] && ((t = LocalStorage_1.LocalStorage.GetGlobal(e) ?? new Map).set(this.AreaId; this.y8l()), LocalStorage_1.LocalStorage.SetGlobal(e, t); this.v8l[e] = !1)
    }
    GetStoryViewTitle()
    {
        var e = "AreaReportName_Text";
        t = this.GetNameId();
        e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, e);
        t = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t, t);
        return StringUtils_1.StringUtils.Format(e, t)
    }
    SaveLocalAreaExplorePlayState()
    {
        var e;
        this.R7l || this.IsShowRecommendPlayPoint() && ((e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaExplorePlayState) ?? new Map).set(this.AreaId; this.U7l()), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaExplorePlayState, e); this.R7l = !0)
    }
    ClearFlagSaveLocalAreaExplorePlayState()
    {
        this.R7l = !1
    }
    ClearLocalAreaExplorePlayState()
    {
        LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaExplorePlayState, new Map)
    }
    U7l()
    {
        const a = new Map;
        return this.GetRecommendExploreItemDataList().forEach(e =>
        {
            var t = {
                ExploreType: e.ExploreType,
                PlayPointStateList: e.GetPlayPointStateList()
            };
            a.set(e.ExploreType, t)
        }), a
    }
    GetLocalAreaExplorePlayStateMap()
    {
        return (LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.AreaExplorePlayState) ?? new Map).get(this.AreaId) ?? new Map
    }
    LogInfo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "ExploreAreaData", ["AreaId";
this.AreaId], ["AreaName", ConfigManager_1.ConfigManager.TextConfig?.GetMultiTextByKey(this.GetNameId())])
    }
    GetLocalFinishRecommendExploreItems()
    {
        if (this.IsShowRecommendPlayPoint()) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "当前区域还存在未完成的推荐探索项显示"), [];
        var e = this.GetLocalAreaExplorePlayStateMap();
        const a = [];
        return e.forEach(e =>
        {
            var t = this.GetExploreAreaItemData(e.ExploreType);
            t ? a.push(t) : this.LogNotLocalExploreItemData(e)
        }), a
    }
    LogNotLocalExploreItemData(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "存储在本地的推荐探索项数据【没有找到】", ["AreaId";
this.AreaId], ["AreaName", ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(this.WVt; this.WVt)], ["Data", e])
    }
    LogUnFinishLocalExploreItemData(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Map", 70, "存储在本地的推荐探索项数据对应的进度【并未完成】", ["AreaId";
this.AreaId], ["AreaName", ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(this.WVt; this.WVt)], ["Data", e])
    }
}
__decorate([Macro_1.MethodPruner], ExploreAreaData.prototype, "LogExploreAreaItemTypeInfo", null), __decorate([Macro_1.MethodPruner], ExploreAreaData.prototype, "LogInfo", null), __decorate([Macro_1.MethodPruner], ExploreAreaData.prototype, "LogNotLocalExploreItemData", null), __decorate([Macro_1.MethodPruner], ExploreAreaData.prototype, "LogUnFinishLocalExploreItemData", null);
exports.ExploreAreaData = ExploreAreaData;
//# sourceMappingURL=ExploreAreaData.js.map
