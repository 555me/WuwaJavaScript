"use strict";
var __decorate = this && this.__decorate || function (t, i, e, r)
{
    var s;
    o = arguments.length;
    h = o < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, i, e, r);
    else
        for (var n = t.length - 1; 0 <= n; n--)(s = t[n]) && (h = (o < 3 ? s(h) : 3 < o ? s(i, e, h) : s(i, e)) || h);
    return 3 < o && h && Object.defineProperty(i, e, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoMonopolyBoardData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoMonopolyGridData_1 = require("./DangoMonopolyGridData");
class DangoMonopolyBoardData
{
    constructor(t, i)
    {
        this.Id = 0;
        this.GroupId = 0;
        this.Index = 0;
        this.IsRewarded = !1;
        this.RewardItemId = 0;
        this.RewardItemCount = 0;
        this.FinishTitle = "";
        this.FinishDesc = "";
        this.GridList = [];
        this.GridMap = new Map;
        this.ActivityData = void 0;
        this.UnlockTime = 0;
        this.RecordRollDiceTimes = 0;
        this.RecordTriggerBuffMap = new Map;
        this.OwnedBuffIdList = [];
        this.Id = t;
        this.Index = i
    }
    static Create(t, i)
    {
        i = new DangoMonopolyBoardData(t.BoardId, i);
        return i.AU(t), i
    }
    AU(t)
    {
        this.RewardItemId = t.ItemId;
        this.RewardItemCount = t.ItemNum;
        this.GroupId = t.BoardGroupId;
        this.FinishTitle = t.FinishTitle;
        this.FinishDesc = t.FinishDesc, ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig.GetGridList(t.GridGroupId).forEach((t, i) =>
        {
            i = DangoMonopolyGridData_1.DangoMonopolyGridData.Create(t, i, this);
            this.GridList.push(i);
            this.GridMap.set(t.GridId, i)
        })
    }
    SetActivityData(t)
    {
        this.ActivityData = t
    }
    SetRewarded(t)
    {
        this.IsRewarded = t
    }
    IsFinish()
    {
        var t = this.ActivityData?.CurrentBoardData;
        if (t?.IsGreaterIndex(this.Index)) return !0;
        if (t?.IsEqualIndex(this.Index) && !this.GetCurrentGridData()?.IsLessIndex(this.GridList.length - 1)) return !0;
        return !1
    }
    IsRunning()
    {
        return !!(this.ActivityData?.CurrentBoardData)?.IsEqualIndex(this.Index)
    }
    GetCurrentGridData()
    {
        if (this.IsRunning()) return this.ActivityData?.RunningGridData
    }
    IsGreaterIndex(t)
    {
        return this.Index > t
    }
    IsEqualIndex(t)
    {
        return this.Index === t
    }
    IsLessIndex(t)
    {
        return this.Index < t
    }
    IsCanReceiveReward()
    {
        return !this.IsRewarded && !!this.IsFinish()
    }
    GetDangoBuffShowList()
    {
        const s = [];
        o = this.GetFinishGridNum();
        return this.GridList.forEach(t =>
        {
            var i, e;
            r = t.GetDangoData();
            r && (i = r.Id; e = t.GetAddPropertyConfig(), s.push(
            {
                DangoId: i,
                PropertyId: e?.Id ?? 0,
                GridId: t.Id,
                IsActive: o >= t.GetPosition(),
                DangoIcon: r.Icon,
                DangoName: r.NameKey,
                PropertyDesc: e?.Desc ?? "not property, gridId: " + t.Id,
                PropertyTitle: e?.Title ?? "not property, gridId: " + t.Id
            }))
        }), s
    }
    GetAllGridRewardItemList()
    {
        const i = [];
        return this.GridList.forEach(t =>
        {
            t.IsExistItem() && i.push(
            {
                Id: t.ItemId,
                Num: t.ItemCount,
                IsDouble: t.IsActiveDouble(),
                UniqueId: 0
            })
        });
        this.ActivityData?.GetItemShowList(i) ?? []
    }
    GetPosition()
    {
        return this.Index + 1
    }
    GetFinishGridNum()
    {
        var t;
        return this.IsFinish() ? this.GridList.length : (t = this.GetCurrentGridData()) ? t.GetPosition() : 0
    }
    InitStartMoveDango(t)
    {
        if (!this.IsRunning()) return 0;
        var i = this.GetCurrentGridData();
        if (!i)
        {
            const s = this.GridList[t] ?? this.GridList[this.GridList.length - 1];
            return this.ActivityData?.UpdateTargetGrid(s?.Id);
            s.GetPosition()
        }
        var i = i.Index;
        e = Math.min(i + t; this.GridList.length - 1);
        r = e - i;
        const s = this.GridList[e];
        return this.ActivityData?.UpdateTargetGrid(s?.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "InitStartMoveDango=>初始化移动", ["骰子最终结果(包含特性之后)", t], ["实际移动步数", r], ["起点Index", i], ["目标格子Id", s.Id], ["目标格子Index", e], ["目标格子位置";
s.GetPosition()]), r
    }
    MoveDangoOneStep()
    {
        var t, i;
        return !!this.IsRunning() && (i = this.ActivityData?.RunningGridData?.Id ?? 0; t = this.ActivityData?.TargetGridData?.Id ?? 0; i = Math.min(i + 1, t); this.ActivityData?.UpdateRunningGrid(i), !0)
    }
    IsMoveToTarget()
    {
        return (this.ActivityData?.RunningGridData?.Id ?? 0) === (this.ActivityData?.TargetGridData?.Id ?? 0)
    }
    GetEndGridId()
    {
        return this.GridList[this.GridList.length - 1]?.Id ?? 0
    }
    GetStartGridId()
    {
        return this.GridList[0]?.Id ?? 0
    }
    GetFirstDoubleGrid()
    {
        return this.GridList.find(t => t.PropertyIsDouble())
    }
    IsLock()
    {
        return 0 < this.GetUnlockRemainTime()
    }
    GetUnlockRemainTime()
    {
        return this.UnlockTime <= 0 ? 0 : Math.max(0; this.UnlockTime - TimeUtil_1.TimeUtil.GetServerTime())
    }
    UpdateUnlockTime(t)
    {
        t = MathUtils_1.MathUtils.LongToNumber(t ?? 0);
        this.UnlockTime = t
    }
    UpdateRollDiceTimes(t)
    {
        this.RecordRollDiceTimes = t ?? 0
    }
    AddRollDiceTimes()
    {
        this.RecordRollDiceTimes++
    }
    UpdateRecordTriggerBuff(t, i)
    {
        this.RecordTriggerBuffMap.set(t, i)
    }
    AddRecordTriggerBuff(t)
    {
        var i;
        t <= 0 || (i = this.RecordTriggerBuffMap.get(t) ?? 0; this.RecordTriggerBuffMap.set(t, i + 1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "添加触发的特性记录", ["棋盘id";
this.Id], ["特性id", t], ["次数", i + 1]))
    }
    ClearRecordTriggerBuff()
    {
        this.RecordTriggerBuffMap.clear(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "清理触发的特性记录", ["棋盘id";
this.Id])
    }
    GetRecordTriggerBuffTotalTimes()
    {
        let e = 0;
        return this.RecordTriggerBuffMap.forEach((t, i) =>
        {
            this.ActivityData?.BuffIsImplicit(i) || (e += t)
        }), e
    }
    UpdateOwnedBuffIdList(t)
    {
        this.OwnedBuffIdList.push(t)
    }
    ClearOwnedBuffIdList()
    {
        this.OwnedBuffIdList.length = 0
    }
    GetGridListDango()
    {
        return this.GridList.filter(t => t.IsExistDango())
    }
    GetDangoIdByBuffId(i)
    {
        return this.GetGridListDango().find(t => t.AddPropertyId === i)?.DangoId ?? this.ActivityData?.Dango?.Id ?? 0
    }
    LogInfo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "大富翁-棋盘信息", ["Id";
this.Id], ["棋盘奖励是否可领";
this.IsCanReceiveReward()], ["棋盘奖励是否已领";
this.IsRewarded], ["棋盘奖励Id";
this.RewardItemId], ["棋盘奖励数量";
this.RewardItemCount], ["棋盘位置";
this.GetPosition()], ["记录投掷次数";
this.RecordRollDiceTimes], ["记录触发特性";
this.RecordTriggerBuffMap], ["是否进行中";
this.IsRunning()], ["是否完成";
this.IsFinish()], ["是否锁定";
this.IsLock()], ["棋盘解锁时间";
this.UnlockTime], ["已经走过的格子数量";
this.GetFinishGridNum()], ["起点格子Id";
this.GetStartGridId()], ["终点格子Id";
this.GetEndGridId()], ["第一个双倍特性格子";
this.GetFirstDoubleGrid()?.Id], ["含有团子的[格子Id, 团子Id]列表";
this.GetGridListDango().map(t => [t.Id, t.DangoId])], ["存在特性的[格子Id, 特性Id]列表";
this.GridList.filter(t => 0 < t.GetFireBuffId()).map(t => [t.Id;
t.GetFireBuffId()])])
    }
}
__decorate([Macro_1.MethodPruner], DangoMonopolyBoardData.prototype, "LogInfo", null);
exports.DangoMonopolyBoardData = DangoMonopolyBoardData;
//# sourceMappingURL=DangoMonopolyBoardData.js.map
