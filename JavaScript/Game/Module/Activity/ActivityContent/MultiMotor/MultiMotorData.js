"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiMotorTaskData = exports.MultiMotorLevelData = exports.MultiMotorData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityData_1 = require("../../ActivityData");
class MultiMotorData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.LevelDataMap = new Map, this.LevelBattleRankMap = new Map, this.TaskDataMap = new Map
    }
    PhraseEx(t) {
        var e = t.d4p?.m4p ?? [],
            e = (this.ncg(e), t.d4p?.C4p ?? []),
            e = (this.Rjp(e), t.d4p?.g4p ?? []),
            t = t.d4p?.f4p ?? [];
        this.gPd(e, t), ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController?.OnMultiMotorDataInit()
    }
    ncg(t) {
        var e;
        for (const a of ConfigManager_1.ConfigManager.MultiMotorConfig.GetAllMotorMultiParkourLevel() ?? []) {
            var i = new MultiMotorLevelData(a.Id),
                r = t.find(t => t.gG_ === a.Id);
            r && i.RefreshByLevelInfo(r), this.LevelDataMap.set(a.Id, i)
        }
        for ([, e] of this.LevelDataMap) {
            var s = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(e.LevelId);
            s && s.PreLevel && (e.PreMultiMotorParkourLevelData = this.LevelDataMap.get(s.PreLevel))
        }
    }
    gPd(t, e) {
        for (const a of t) {
            var i = new MultiMotorTaskData(a.gps),
                r = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorLevelTaskByTaskId(a.gps);
            i.LevelId = r?.LevelId ?? 0, i.RefreshByTaskInfo(a), this.TaskDataMap.set(a.gps, i)
        }
        for (const o of e) {
            var s = new MultiMotorTaskData(o.gps);
            s.LevelId = -1, s.RefreshByTaskInfo(o), this.TaskDataMap.set(o.gps, s)
        }
    }
    Rjp(t) {
        for (const i of this.LevelDataMap) {
            var e = t.find(t => t.gG_ === i[0]);
            e && (i[1].UnlockTime = Number(e.KvC))
        }
    }
    InitLevelRankData() {
        this.LevelBattleRankMap.clear();
        for (const t of ModelManager_1.ModelManager.OnlineModel.GetTeamList()) this.LevelBattleRankMap.set(t.PlayerId, 0)
    }
    GetLevelDataList() {
        return Array.from(this.LevelDataMap.values())
    }
}
exports.MultiMotorData = MultiMotorData;
class MultiMotorLevelData {
    constructor(t) {
        this.LevelIdInternal = 0, this.PreMultiMotorParkourLevelData = void 0, this.TaskList = [], this.UnlockTime = 0, this.BestRecordTime = 0, this.BestRanking = 0, this.LevelIdInternal = t
    }
    RefreshByLevelInfo(t) {
        this.BestRecordTime = t.tY_, this.BestRanking = t.r3_
    }
    get LevelId() {
        return this.LevelIdInternal
    }
    get IsUnLock() {
        return !(this.PreMultiMotorParkourLevelData && !this.PreMultiMotorParkourLevelData.IsPass) && this.IsReachUnlockTime()
    }
    IsReachUnlockTime() {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 === this.UnlockTime || this.UnlockTime < t
    }
    get Config() {
        return ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(this.LevelId)
    }
    get IsPass() {
        return 0 !== this.BestRecordTime
    }
    get UiOffset() {
        return this.Config?.UiOffset ?? []
    }
    get CenterOffset() {
        return this.Config?.CenterOffset ?? []
    }
    get MapScale() {
        return this.Config?.MapScale ?? 0
    }
    get SplineId() {
        return this.Config?.SplineId ?? 0
    }
    get SplineStartIndex() {
        return this.Config?.SplineStartIndex ?? 0
    }
    get SplineEndIndex() {
        return this.Config?.SplineEndIndex ?? 0
    }
    get HasRewardRedDot() {
        return this.TaskList.some(t => t.IsFinished)
    }
}
exports.MultiMotorLevelData = MultiMotorLevelData;
class MultiMotorTaskData {
    constructor(t) {
        this.TaskId = 0, this.RewardList = [], this.jGi = 0, this.Ljp = 0, this.wjp = 0, this.P1a = 0, this.bjp = 0, this.Status = 1, this.TaskId = t
    }
    RefreshByTaskInfo(t) {
        switch (t.Y4n) {
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                this.Status = 1;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                this.Status = 2;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                this.Status = 0
        }
        this.Ljp = t.I6p, this.wjp = t.R6p, this.P1a = t.E6p, this.bjp = t.T6p
    }
    get IsRunning() {
        return 1 === this.Status
    }
    get IsFinished() {
        return 0 === this.Status
    }
    get IsReceived() {
        return 2 === this.Status
    }
    set LevelId(t) {
        this.jGi = t
    }
    get LevelId() {
        return this.jGi
    }
    get IsGlobalTask() {
        return this.LevelId < 0
    }
    get Config() {
        return this.IsGlobalTask ? ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorGlobalTaskByTaskId(this.TaskId) : ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorLevelTaskByTaskId(this.TaskId)
    }
    get DescString() {
        var t = this.Config;
        if (!t) return "";
        let e = "";
        return t.PlayCount && (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.PlayCountDes), StringUtils_1.StringUtils.Format(e, this.P1a.toString(), t.PlayCount.toString()), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), t.SpeedLap && (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.SpeedLapDes), StringUtils_1.StringUtils.Format(e, this.bjp.toString(), t.SpeedLap.toString()), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), t.Champion && (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.ChampionDes), StringUtils_1.StringUtils.Format(e, this.Ljp.toString(), t.Champion.toString()), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), t.FirstRunner && (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.FirstRunnerDes), StringUtils_1.StringUtils.Format(e, this.wjp.toString(), t.FirstRunner.toString())), e
    }
}
exports.MultiMotorTaskData = MultiMotorTaskData;
//# sourceMappingURL=MultiMotorData.js.map