"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipModel = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    QuestController_1 = require("../../../QuestNew/Controller/QuestController");
class RhythmShipModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.RhythmShipLevelId = 0, this.RhythmShipSubLevelId = 0,
            this.RhythmShipLevelRole = 0, this.LocalCalibrationValue = 0, this.LevelSubLevelInfoMap = new Map,
            this.MainLineSubLevelInfoMap = new Map, this.OpenKeyHelpView = () => {
                UiManager_1.UiManager.OpenView("RhythmShipSetTipsView")
            }
    }
    OnInit() {
        for (const r of [...ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetIdListByType(2,
                0)])
            for (const t of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelIdListByPlanet(
                r)) {
                var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelIdByLevelId(t) ??
            [];
                this.LevelSubLevelInfoMap.set(t, e)
            }
        return !0
    }
    get ActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) return e
    }
    InitLocalCalibrationValue() {
        this.LocalCalibrationValue = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.RhythmShipLocalCalibrationValue, 0) ?? 0
    }
    InitMainLinePlanetInfo(e) {
        for (const r of e.WZg)
            for (const t of r.KZg) this.MainLineSubLevelInfoMap.set(t.dPf, t)
    }
    GetAllCanGetRewardTaskByType(e, r) {
        var t = this.ActivityData;
        if (!t) return [];
        var o, a, i = [];
        for ([o, a] of e === Protocol_1.Aki.Protocol._eC.Proto_Resident ? t.TaskInfoMap : t.LimitTaskInfoMap) {
            var n = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(o);
            a.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish && n.TaskTab === r && i.push(a.s5n)
        }
        return i
    }
    GetPlanetLevelUnlock(e) {
        var r;
        return 0 === this.GetPlanetActivityId(e) || !!(r = this.ActivityData) && (!(r = r.PlanetOpenTime.get(
            e)) || TimeUtil_1.TimeUtil.GetServerTime() >= r)
    }
    GetSubLevelIsUnlock(e) {
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(e);
        if (e) {
            var r, t, e = e.PreLevel;
            if (!e || e.size <= 0) return !0;
            for ([r, t] of e) {
                var o = this.GetSubLevelInfoMapBySubLevelId(r)
                    ?.get(r)
                    ?.XZg ?? Protocol_1.Aki.Protocol.leC.Proto_Undefined;
                if (o && o <= t) return !0
            }
        }
        return !1
    }
    GetSubLevelHasRank(e) {
        var r = this.ActivityData;
        return !!r && !!(r = r.SubLevelInfoMap.get(e)) && 0 < r.XZg
    }
    GetLevelIsUnlock(e) {
        var r = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e);
        if (r && this.GetPlanetLevelUnlock(r.Planet)) {
            r = this.LevelSubLevelInfoMap.get(e);
            if (r && !(r.length <= 0))
                for (const t of r)
                    if (this.GetSubLevelIsUnlock(t)) return !0
        }
        return !1
    }
    GetSubLevelRatingInfo(e) {
        var r = this.ActivityData;
        if (!r) return [];
        var t = [];
        for (const i of r.FriendLevelRatingInfoList ?? [])
            for (const n of i.YZg)
                if (n.dPf === e) {
                    var o = {
                        PlayerId: i.W5n,
                        NameText: i.H8n,
                        RoleId: n.GZg,
                        Score: n.SMs,
                        Accuracy: n.JZg
                    };
                    t.push(o);
                    break
                } for (const l of r.SelfLevelRatingInfoList ?? [])
            if (l.dPf === e) {
                var a = {
                    PlayerId: ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0,
                    NameText: ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerName() ?? "",
                    RoleId: l.GZg,
                    Score: l.SMs,
                    Accuracy: l.JZg
                };
                t.push(a);
                break
            } t.sort((e, r) => r.Score - e.Score);
        for (let e = 0; e < t.length; e++) t[e].RankingNumber = e + 1;
        return t
    }
    GetSubLevelSelfRatingInfo(r) {
        var t = this.ActivityData;
        if (t) {
            let e = void 0;
            for (const a of t.SelfLevelRatingInfoList ?? [])
                if (a.dPf === r) {
                    var o = {
                        PlayerId: ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0,
                        NameText: ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerName() ?? "",
                        RoleId: a.GZg,
                        Score: a.SMs,
                        Accuracy: a.JZg
                    };
                    e = o;
                    break
                } return e
        }
    }
    GetTaskProgressString(e) {
        var r, t = this.ActivityData;
        if (!t) return "";
        let o = 0,
            a = 0;
        for ([, r] of e === Protocol_1.Aki.Protocol._eC.Proto_Resident ? t.TaskInfoMap : t.LimitTaskInfoMap) r
            .H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken && o++, a++;
        return o + "/" + a
    }
    GetCanTaskGetReward(e) {
        var r = this.ActivityData;
        return !!r && r.GetCanTaskGetReward(e)
    }
    GetCanTaskTabGetReward(e, r) {
        var t = this.ActivityData;
        if (t) {
            var e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskTabByTabIdAndActivityId(e, t
                    .Id),
                o = r === Protocol_1.Aki.Protocol._eC.Proto_Resident ? t.TaskInfoMap : t.LimitTaskInfoMap;
            for (const a of e)
                if (o.get(a)
                    ?.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0
        }
        return !1
    }
    GetLevelRedDotActive(e) {
        if (this.GetLevelActivityId(e)) {
            var r = this.ActivityData;
            if (r)
                if (this.GetLevelIsUnlock(e))
                    for (const t of this.LevelSubLevelInfoMap.get(e) ?? [])
                        if (this.GetSubLevelIsUnlock(t) && !r.RedDotInfo?.ieC.includes(t)) return !0
        }
        return !1
    }
    GetSubLevelRedDotActive(e) {
        var r;
        return !(!this.GetSubLevelActivityId(e) || !(r = this.ActivityData) || r.RedDotInfo?.ieC.includes(e) ||
            !(this.GetSubLevelIsUnlock(e) && (r = ConfigManager_1.ConfigManager.RhythmShipConfig
                .GetRhythmShipSubLevelById(e)) && (e = ConfigManager_1.ConfigManager.RhythmShipConfig
                .GetRhythmShipLevelById(r.LevelId)) && this.GetPlanetLevelUnlock(e.Planet)))
    }
    GetPlanetRedDotActive(e) {
        if (this.GetPlanetActivityId(e)) {
            var r = this.ActivityData;
            if (r)
                if (this.GetPlanetLevelUnlock(e))
                    for (const t of ConfigManager_1.ConfigManager.RhythmShipConfig
                            .GetRhythmShipLevelIdListByPlanet(e))
                        if (this.GetLevelRedDotActive(t)) return !0
        }
        return !1
    }
    GetRoleRedDotActive(e) {
        var r = this.ActivityData;
        return !!r && !r.RedDotInfo?.reC.includes(e) && !!r.RoleUnlockList.includes(e)
    }
    GetAnyRoleRedDotActive() {
        var e = this.ActivityData;
        if (e)
            for (const r of e.RoleUnlockList)
                if (!e.RedDotInfo?.reC.includes(r)) return !0;
        return !1
    }
    GetCurrentPauseTime() {
        var e = ControllerHolder_1.ControllerHolder.RhythmGameController.CurrentPlayedTime(),
            r = Math.floor(e / TimeUtil_1.TimeUtil.Minute);
        let t = r.toString();
        r < 10 && (t = "0" + t);
        r = Math.floor(e % TimeUtil_1.TimeUtil.Minute);
        let o = r.toString();
        return r < 10 && (o = "0" + o), t + ":" + o
    }
    GetLevelLockTips(e) {
        e = this.LevelSubLevelInfoMap.get(e);
        if (e && !(e.length <= 0)) return ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipSubLevelById(e[0])
            ?.LockTips
    }
    GetPlanetOpenLeftTimeString(e) {
        var r = this.ActivityData;
        if (r) {
            r = r.PlanetOpenTime.get(e);
            if (r) {
                e = r - TimeUtil_1.TimeUtil.GetServerTime(), r = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(e)
                    .CountDownText, e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                        "RhythmShipPlanet_LockTips");
                if (e && r) return StringUtils_1.StringUtils.Format(e, r)
            }
        }
    }
    GetLevelPreQuestFinish(e) {
        for (const r of this.GetLevelPreQuestIdList(e))
            if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r) < Protocol_1.Aki.Protocol.hTs.a3_)
                return !1;
        return !0
    }
    GetLevelUnFinishPreQuestId(e) {
        for (const r of this.GetLevelPreQuestIdList(e))
            if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r) < Protocol_1.Aki.Protocol.hTs.a3_)
                return r;
        return 0
    }
    GetLevelPreQuestIdList(e) {
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e)
            ?.PreQuestArray;
        return e || []
    }
    GetIsInRhythmShipLevel() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
            e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        return !(!e || 53 !== e.InstSubType)
    }
    TrackLevelPreQuest(e) {
        e = this.GetLevelUnFinishPreQuestId(e);
        e && e !== ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()
            ?.Id && QuestController_1.QuestNewController.RequestTrackQuest(e, !0, 1)
    }
    GetSubLevelActivityId(e) {
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(e);
        return e ? this.GetLevelActivityId(e.LevelId) : 0
    }
    GetLevelActivityId(e) {
        e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(e);
        return e ? this.GetPlanetActivityId(e.Planet) : 0
    }
    GetPlanetActivityId(e) {
        return ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(e)
            ?.ActivityId ?? 0
    }
    GetSubLevelInfoMapBySubLevelId(e) {
        return 0 !== ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(e) ? ModelManager_1
            .ModelManager.RhythmShipModel.ActivityData?.SubLevelInfoMap : ModelManager_1.ModelManager
            .RhythmShipModel.MainLineSubLevelInfoMap
    }
    GetSubLevelInfoMapByLevelId(e) {
        return 0 !== ModelManager_1.ModelManager.RhythmShipModel.GetLevelActivityId(e) ? ModelManager_1
            .ModelManager.RhythmShipModel.ActivityData?.SubLevelInfoMap : ModelManager_1.ModelManager
            .RhythmShipModel.MainLineSubLevelInfoMap
    }
    SetLocalCalibrationValue(e) {
        this.LocalCalibrationValue = e, LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.RhythmShipLocalCalibrationValue, e)
    }
    GetLocalHavePlayAniByLevelId(e) {
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RhythmShipHavePlayAniLevelId);
        return !!r && r.has(e)
    }
    SetLocalHavePlayAniLevelId(e) {
        var r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RhythmShipHavePlayAniLevelId) ?? new Set;
        r.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .RhythmShipHavePlayAniLevelId, r)
    }
    GetCurrentLevelIsMainLine() {
        var e;
        return !!this.RhythmShipLevelId && !!(e = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipLevelById(this.RhythmShipLevelId)) && !!(e = ConfigManager_1.ConfigManager
            .RhythmShipConfig.GetRhythmShipPlanetById(e.Planet)) && e.ActivityId <= 0
    }
    SortTaskItem(e, r = !1) {
        const t = r ? ModelManager_1.ModelManager.RhythmShipModel.ActivityData.LimitTaskInfoMap : ModelManager_1
            .ModelManager.RhythmShipModel.ActivityData.TaskInfoMap;
        return e.sort((e, r) => {
            e = t.get(e)
                .H6n, r = t.get(r)
                .H6n;
            return (e === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish ? 0 : e + 1) - (r ===
                Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish ? 0 : r + 1)
        })
    }
}
exports.RhythmShipModel = RhythmShipModel;
//# sourceMappingURL=RhythmShipModel.js.map
