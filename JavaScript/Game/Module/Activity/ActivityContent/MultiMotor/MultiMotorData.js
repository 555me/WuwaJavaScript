"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MultiMotorTaskData = exports.MultiMotorLevelData = exports.MultiMotorData = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
ActivityData_1 = require("../../ActivityData");
class MultiMotorData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.LevelDataMap = new Map;
        this.LevelBattleRankMap = new Map;
        this.TaskDataMap = new Map
    }
    PhraseEx(t)
    {

        var e = t.d4p?.m4p ?? [];
        e = (this.ncg(e), t.d4p?.C4p ?? []);
        e = (this.Rjp(e), t.d4p?.g4p ?? []);
        t = t.d4p?.f4p ?? [];
        this.gPd(e, t), ActivityControllerHolder_1.ActivityControllerHolder.MultiMotorController?.OnMultiMotorDataInit()
    }
    ncg(t)
    {

        var e;
        for (const a of ConfigManager_1.ConfigManager.MultiMotorConfig.GetAllMotorMultiParkourLevel() ?? [])
        {

            var i = new MultiMotorLevelData(a.Id);
            r = t.find(t => t.gG_ === a.Id);
            r && i.RefreshByLevelInfo(r);
            this.LevelDataMap.set(a.Id, i)
        }
        for ([, e] of this.LevelDataMap)
        {

            var s = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(e.LevelId);
            s && s.PreLevel && (e.PreMultiMotorParkourLevelData = this.LevelDataMap.get(s.PreLevel))
        }
    }
    gPd(t, e)
    {

        for (const o of t)
        {

            var i = new MultiMotorTaskData(o.gps);
            r = ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorLevelTaskByTaskId(o.gps);
            i.LevelId = r?.LevelId ?? 0, i.RefreshByTaskInfo(o);
            this.TaskDataMap.set(o.gps, i)
        }
        for (const n of e)
        {

            var s = new MultiMotorTaskData(n.gps);
            s.LevelId = -1, s.RefreshByTaskInfo(n);
            this.TaskDataMap.set(-n.gps, s)
        }
        for (var [, a] of this.TaskDataMap) a.IsGlobalTask || this.LevelDataMap.get(a.LevelId)?.TaskList.push(a)
    }
    Rjp(t)
    {

        for (const i of this.LevelDataMap)
        {

            var e = t.find(t => t.gG_ === i[0]);
            e && (i[1].UnlockTime = MathUtils_1.MathUtils.LongToNumber(e.KvC))
        }
    }
    InitLevelRankData()
    {

        this.LevelBattleRankMap.clear();
        for (const t of ModelManager_1.ModelManager.OnlineModel.GetTeamList()) this.LevelBattleRankMap.set(t.PlayerId, 0)
    }
    GetLevelDataList()
    {

        return Array.from(this.LevelDataMap.values())
    }
    get TotalLevelCount()
    {

        return this.LevelDataMap.size
    }
    get FinishedLevelCount()
    {

        let t = 0;
        for (var [, e] of this.LevelDataMap) e.IsPass && t++;
        return t
    }
    GetGlobalTaskList()
    {

        var t;
        e = [];
        for ([, t] of this.TaskDataMap) t.IsGlobalTask && e.push(t);
        return e
    }
    get HasGlobalRewardRedDot()
    {

        return this.GetGlobalTaskList().some(t => t.IsFinished)
    }
    get HasAnyRewardRedDot()
    {

        for (var [, t] of this.LevelDataMap)
            if (t.HasRewardRedDot) return !0;
        return this.HasGlobalRewardRedDot
    }
    get HasAnyLevelRedDot()
    {

        for (var [, t] of this.LevelDataMap)
            if (t.HasLevelRedDot) return !0;
        return !1
    }
    GetExDataRedPointShowState()
    {

        return this.HasAnyRewardRedDot
    }
    GetExDataFinishShowState()
    {

        return 0 < this.TaskDataMap.size && [...this.TaskDataMap.values()].every(t => t.IsReceived)
    }
}
exports.MultiMotorData = MultiMotorData;
const MULTI_MOTOR_LEVEL_CLICKED_KEY = 1;
class MultiMotorLevelData
{

    constructor(t)
    {

        this.LevelIdInternal = 0;
        this.PreMultiMotorParkourLevelData = void 0;
        this.TaskList = [];
        this.UnlockTime = 0;
        this.BestRecordTime = 0;
        this.BestRanking = 0;
        this.LevelIdInternal = t
    }
    RefreshByLevelInfo(t)
    {

        this.BestRecordTime = t.tY_;
        this.BestRanking = t.r3_
    }
    get LevelId()
    {

        return this.LevelIdInternal
    }
    get IsUnLock()
    {

        return !(this.PreMultiMotorParkourLevelData && !this.PreMultiMotorParkourLevelData.IsPass) && this.IsReachUnlockTime()
    }
    IsReachUnlockTime()
    {

        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 === this.UnlockTime || this.UnlockTime < t
    }
    get Config()
    {

        return ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorMultiParkourLevelById(this.LevelId)
    }
    get IsPass()
    {

        return 0 !== this.BestRecordTime
    }
    get IsFinish()
    {

        return 0 !== this.TaskList.length && this.TaskList.every(t => t.IsFinished || t.IsReceived)
    }
    get UiOffset()
    {

        return this.Config?.UiOffset ?? []
    }
    get CenterOffset()
    {

        return this.Config?.CenterOffset ?? []
    }
    get MapScale()
    {

        return this.Config?.MapScale ?? 0
    }
    get SplineId()
    {

        return this.Config?.SplineId ?? 0
    }
    get SplineStartIndex()
    {

        return this.Config?.SplineStartIndex ?? 0
    }
    get SplineEndIndex()
    {

        return this.Config?.SplineEndIndex ?? 0
    }
    get HasRewardRedDot()
    {

        return this.TaskList.some(t => t.IsFinished)
    }
    get HasLevelRedDot()
    {

        var t;
        return !!this.IsUnLock && (t = ModelManager_1.ModelManager.MultiMotorModel.ActivityId, 1 !== ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(t, 0, MULTI_MOTOR_LEVEL_CLICKED_KEY; this.LevelId, 0))
    }
    ReadLevelRedDot()
    {

        var t = ModelManager_1.ModelManager.MultiMotorModel.ActivityId;
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(t, MULTI_MOTOR_LEVEL_CLICKED_KEY; this.LevelId, 0, 1)
    }
}
exports.MultiMotorLevelData = MultiMotorLevelData;
class MultiMotorTaskData
{

    constructor(t)
    {

        this.TaskId = 0;
        this.RewardList = [];
        this.jGi = 0;
        this.Ljp = 0;
        this.wjp = 0;
        this.P1a = 0;
        this.bjp = 0;
        this.Status = 1;
        this.TaskId = t
    }
    RefreshByTaskInfo(t)
    {

        switch (t.Y4n)
        {

            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskRunning:
                this.Status = 1;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken:
                this.Status = 2;
                break;
            case Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish:
                this.Status = 0
        }
        this.Ljp = t.I6p;
        this.wjp = t.R6p;
        this.P1a = t.E6p;
        this.bjp = t.T6p;
        t = this.Config;
        t && (this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(t.DropId))
    }
    RefreshState(t)
    {

        this.Status = t
    }
    get IsRunning()
    {

        return 1 === this.Status
    }
    get IsFinished()
    {

        return 0 === this.Status
    }
    get IsReceived()
    {

        return 2 === this.Status
    }
    set LevelId(t)
    {

        this.jGi = t
    }
    get LevelId()
    {

        return this.jGi
    }
    get IsGlobalTask()
    {

        return this.LevelId < 0
    }
    get Config()
    {

        return this.IsGlobalTask ? ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorGlobalTaskByTaskId(this.TaskId) : ConfigManager_1.ConfigManager.MultiMotorConfig.GetMotorLevelTaskByTaskId(this.TaskId)
    }
    get DescString()
    {

        var t = this.Config;
        if (!t) return "";
        let e = "";
        return t.PlayCount && (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.PlayCountDes); e = StringUtils_1.StringUtils.Format(e; this.P1a.toString(), t.PlayCount.toString())), t.SpeedLap && (StringUtils_1.StringUtils.IsEmpty(e) || (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.SpeedLapDes); e = StringUtils_1.StringUtils.Format(e; this.bjp.toString(), t.SpeedLap.toString())), t.Champion && (StringUtils_1.StringUtils.IsEmpty(e) || (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.ChampionDes); e = StringUtils_1.StringUtils.Format(e; this.Ljp.toString(), t.Champion.toString())), t.FirstRunner && (StringUtils_1.StringUtils.IsEmpty(e) || (e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew("MultiMotorTaskDesMiddle")), e += MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.FirstRunnerDes); e = StringUtils_1.StringUtils.Format(e; this.wjp.toString(), t.FirstRunner.toString())), e
    }
}
exports.MultiMotorTaskData = MultiMotorTaskData;
//# sourceMappingURL=MultiMotorData.js.map
