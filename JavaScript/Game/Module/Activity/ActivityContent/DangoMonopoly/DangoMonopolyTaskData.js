"use strict";
var __decorate = this && this.__decorate || function (t, o, s, e)
{
    var i;
    r = arguments.length;
    a = r < 3 ? o : null === e ? e = Object.getOwnPropertyDescriptor(o, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, o, s, e);
    else
        for (var h = t.length - 1; 0 <= h; h--)(i = t[h]) && (a = (r < 3 ? i(a) : 3 < r ? i(o, s, a) : i(o, s)) || a);
    return 3 < r && a && Object.defineProperty(o, s, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoMonopolyTaskData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager");
class DangoMonopolyTaskData
{
    constructor(t)
    {
        this.Id = 0;
        this.TaskType = 0;
        this.TaskDesc = "";
        this.RewardItemId = 0;
        this.RewardItemCount = 0;
        this.TaskState = Protocol_1.Aki.Protocol.IPc.Proto_NotCompleted;
        this.EndTime = 0;
        this.Progress = 0;
        this.TotalProgress = 0;
        this.Sort = 0;
        this.Source = 0;
        this.Id = t
    }
    static Create(t)
    {
        if (this.GVc.length)
        {
            const o = this.GVc.shift();
            return o.AU(t), o
        }
        const o = new DangoMonopolyTaskData(t.TaskId);
        return o.AU(t), o
    }
    Recycle()
    {
        DangoMonopolyTaskData.GVc.push(this)
    }
    AU(t)
    {
        this.Id = t.TaskId;
        this.TaskType = t.TaskType;
        this.TaskDesc = t.Desc;
        this.RewardItemId = t.ItemId;
        this.RewardItemCount = t.ItemNum;
        this.Sort = t.Sort;
        this.Source = t.Source
    }
    ProtoUpdateData(t)
    {
        this.TaskState = t.Y4n;
        this.Progress = t.nvs;
        this.TotalProgress = t.j6n
    }
    GetTaskStateSort()
    {
        return this.TaskState === Protocol_1.Aki.Protocol.IPc.MVS ? 0 : this.TaskState === Protocol_1.Aki.Protocol.IPc.Proto_NotCompleted ? 1 : 2
    }
    GetSortResult(t)
    {
        return this.TaskState !== t.TaskState ? this.GetTaskStateSort() - t.GetTaskStateSort() : this.Sort - t.Sort
    }
    JumpSource()
    {
        this.Source && SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Source)
    }
    IsCanReceive()
    {
        return this.TaskState === Protocol_1.Aki.Protocol.IPc.MVS
    }
    SetEndTime(t)
    {
        this.EndTime = t
    }
    LogInfo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "大富翁-任务信息", ["Id";
this.Id], ["任务类型";
this.TaskType], ["任务状态";
this.TaskState], ["任务结束时间";
this.EndTime], ["来源Id";
this.Source], ["是否可领取";
this.IsCanReceive()])
    }
}
DangoMonopolyTaskData.GVc = [], __decorate([Macro_1.MethodPruner], DangoMonopolyTaskData.prototype, "LogInfo", null);
exports.DangoMonopolyTaskData = DangoMonopolyTaskData;
//# sourceMappingURL=DangoMonopolyTaskData.js.map
