"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourLevelData = void 0;
const LocalStorage_1 = require("../../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../../ActivityCommonDefine");
MotorParkourRankData_1 = require("./MotorParkourRankData");
MotorParkourTaskData_1 = require("./MotorParkourTaskData");
class MotorParkourLevelData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.PreMotorParkourLevelData = void 0;
        this.TaskList = [];
        this.RecordList = [];
        this.YTf = void 0;
        this.zTf = 0;
        this.NAu = 0;
        for (const i of (this.Lo = t).RewardIds)
        {

            var e = new MotorParkourTaskData_1.MotorParkourTaskData(i);
            r = (e.LevelId = t.Id, ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourRecordById(e.RecordId));
            a = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourNpcById(r.NPCId);
            a = new MotorParkourRankData_1.MotorParkourRankData(a.Name, r.Record, r.LapRecord);
            this.RecordList.push(a);
            this.TaskList.push(e)
        }
    }
    UpdateTaskStatus(e)
    {

        for (let t = 0; t < e.length; t++) this.TaskList[t].Status = ActivityCommonDefine_1.taskStateResolver[e[t]]
    }
    set UnlockTime(t)
    {

        this.NAu = t
    }
    get UnlockTime()
    {

        return this.NAu
    }
    IsReachUnlockTime()
    {

        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 === this.NAu || this.UnlockTime < t
    }
    get IsUnLock()
    {

        return !(this.PreMotorParkourLevelData && !this.PreMotorParkourLevelData.IsPass) && this.IsReachUnlockTime()
    }
    get BestRecordTime()
    {

        return this.zTf
    }
    set BestRecordTime(t)
    {

        var e;
        0 !== (this.zTf = t) && (this.YTf ? this.YTf.Time = t : (e = ModelManager_1.ModelManager.FunctionModel.GetPlayerName(); this.YTf = new MotorParkourRankData_1.MotorParkourRankData(e, t, [], !0)))
    }
    get IsPass()
    {

        return 0 !== this.BestRecordTime
    }
    get IsFinished()
    {

        return this.TaskList.every(t => t.IsReceived)
    }
    get AllTaskNum()
    {

        return this.TaskList.length
    }
    get FinishedTaskNum()
    {

        let t = 0;
        for (const e of this.TaskList) e.IsReceived && (t += 1);
        return t
    }
    get HistoryRankList()
    {

        var t = [...this.RecordList];
        t = (this.YTf && t.push(this.YTf), t.sort((t, e) => t.Time - e.Time), t.slice(0, 3));
        return t
    }
    get BestRank()
    {

        var t = this.HistoryRankList.findIndex(t => t.IsOwn);
        return -1 === t ? 4 : t + 1
    }
    GetNewRankList(t)
    {

        var e = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        e = new MotorParkourRankData_1.MotorParkourRankData(e, t, [], !0);
        t = [...this.RecordList, e];
        e = (t.sort((t, e) => t.Time - e.Time), t.slice(0, 3));
        return e
    }
    GetLapRankList(r, e)
    {

        var t = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        const a = new MotorParkourRankData_1.MotorParkourRankData(t, e, [], !0);
        a.LapTime[r - 1] = e;
        var i = [...this.RecordList, a];
        o = (i.sort((t, e) => t.LapTime[r - 1] - e.LapTime[r - 1]), i.findIndex(t => t === a));
        for (let t = 0; t < i.length; t++)
        {

            var n = 1 === Math.abs(t - o);
            i[t].UpdateShowTimeString(r, e, n)
        }
        return i.slice(0, 3)
    }
    get HasLevelRedDot()
    {

        var t;
        return !(!this.IsUnLock || this.IsFinished || (t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorParkourLevelClicked)) && t.has(this.Id))
    }
    ReadLevelRedDot()
    {

        var t = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorParkourLevelClicked);
        t ? (t.add(this.Id), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorParkourLevelClicked, t)) : LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.MotorParkourLevelClicked, new Set([this.Id]))
    }
    get HasRewardRedDot()
    {

        return this.TaskList.some(t => t.IsFinished)
    }
    GetCanReceiveRewardIndex()
    {

        var e = [];
        for (let t = 0; t < this.TaskList.length; t++) this.TaskList[t].IsFinished && e.push(t);
        return e
    }
    get Id()
    {

        return this.Lo.Id
    }
    get SmallBgTexture()
    {

        return this.Lo.SmallBgTexture
    }
    get SelectedSmallBgTexture()
    {

        return this.Lo.SelectedSmallBgTexture
    }
    get RaceTrackTexture()
    {

        return this.Lo.RaceTrackTexture
    }
    get MapTexture()
    {

        return this.Lo.MapTexture
    }
    get LevelName()
    {

        return this.Lo.LevelName
    }
    get RomanNum()
    {

        return this.Lo.RomanNum
    }
    get UiOffset()
    {

        return this.Lo.UiOffset
    }
    get CenterOffset()
    {

        return this.Lo.CenterOffset
    }
    get MapScale()
    {

        return this.Lo.MapScale
    }
    get SplineId()
    {

        return this.Lo.SplineId
    }
    get SplineStartIndex()
    {

        return this.Lo.SplineStartIndex
    }
    get SplineEndIndex()
    {

        return this.Lo.SplineEndIndex
    }
    get RouteTextureRotation()
    {

        return this.Lo.RouteTextureRotation
    }
    get RouteName()
    {

        return this.Lo.RouteName
    }
    get ActivityId()
    {

        return this.Lo.ActivityId
    }
}
exports.MotorParkourLevelData = MotorParkourLevelData;
//# sourceMappingURL=MotorParkourLevelData.js.map
