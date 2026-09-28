"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DirectTrainModel = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DirectTrainSubActivityViewModel_1 = require("./DirectTrainSubActivityViewModel");
class DirectTrainModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Tu0 = new Map;
        this.Lu0 = new Map;
        this.wu0 = 0;
        this.nGv = [];
        this.sGv = []
    }
    GetMainSubActivityIds()
    {
        return this.nGv
    }
    GetProSubActivityIds()
    {
        return this.sGv
    }
    SetMainSubActivityIds(i)
    {
        this.nGv.length = 0, i && this.nGv.push(...i)
    }
    GetProMainActivityId()
    {
        return this.wu0
    }
    GetProMainActivityHelpId()
    {
        return this.wu0 ? (ConfigManager_1.ConfigManager.ActivityConfig?.GetActivityConfig(this.wu0))?.HelpId ?? 0 : 0
    }
    GetSubActivityCache(i)
    {
        return this.Tu0.get(i)
    }
    GetAllSubActivityCaches()
    {
        return this.Tu0
    }
    GetAllProSubActivityCaches()
    {
        return this.Lu0
    }
    BuildSubActivityViewModel(i)
    {
        var t;
        i = this.Tu0.get(i) ?? this.Lu0.get(i);
        if (i) return (t = new DirectTrainSubActivityViewModel_1.DirectTrainSubActivityViewModel).LoadConfig(i), t
    }
    BuildSubActivityViewModels(t, e, r)
    {
        const o = new Map;
        var n = [];
        for (let i = 0; i < t.length; i++)
        {
            var s;
            a = t[i];
            a = (o.set(a, i), e.get(a));
            a && ((s = new DirectTrainSubActivityViewModel_1.DirectTrainSubActivityViewModel).LoadConfig(a); s.MainActivityId = r, n.push(s))
        }
        const c = Number.MAX_SAFE_INTEGER;
        return n.sort((i, t) =>
        {
            return i.IsFinish !== t.IsFinish ? i.IsFinish ? 1 : -1 : (o.get(i.SubActivityId) ?? c) - (o.get(t.SubActivityId) ?? c)
        }), n
    }
    RefreshSubActivityCache(i)
    {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(i);
        t ? (t = {
            Id: i,
            IsUnLock: t.IsUnLock(),
            IsFinish: t.FinishShowState,
            InShowTime: t.CheckIfInShowTime()
        }; this.Tu0.set(i, t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] RefreshSubActivityCache", ["subActivityId", i], ["解锁", t.IsUnLock], ["完成", t.IsFinish], ["展示中", t.InShowTime])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] RefreshSubActivityCache 子活动数据缺失，跳过", ["subActivityId", i])
    }
    RefreshProSubActivityCache(i)
    {
        var t = ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(i);
        if (t)
        {
            var e = this.Lu0.get(i);
            if (e) e.IsUnLock = t.IsUnLock();
            e.IsFinish = t.FinishShowState;
            e.InShowTime = t.CheckIfInShowTime();
            else
            {
                if (!this.sGv.includes(i)) return void(Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] RefreshProSubActivityCache 子活动不在下发列表，跳过", ["subActivityId", i]));
                this.Lu0.set(i,
                {
                    Id: i,
                    IsUnLock: t.IsUnLock(),
                    IsFinish: t.FinishShowState,
                    InShowTime: t.CheckIfInShowTime()
                })
            }
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] RefreshProSubActivityCache", ["subActivityId", i], ["解锁", t.IsUnLock()], ["完成", t.FinishShowState], ["展示中", t.CheckIfInShowTime()])
        }
    }
    LoadFromProInfoProto(i)
    {
        if (this.Lu0.clear(); this.wu0 = 0; this.sGv.length = 0, i)
        {
            this.wu0 = i.Y10?.s5n ?? 0;
            var t = i.Y10?.Q10?.Jps;
            t = (t && this.sGv.push(...t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] 主活动下发子活动列表", ["Jps", t]), i.kjm ?? []);
            if (t.length <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] 子活动数据为空");
            else
            {
                var e = [];
                for (const n of t)
                {
                    var r = n.s5n;
                    o = ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(r);
                    o = {
                        Id: r,
                        IsUnLock: o?.IsUnLock() ?? !1,
                        IsFinish: o?.FinishShowState ?? !1,
                        InShowTime: o?.CheckIfInShowTime() ?? !1
                    };
                    this.Lu0.set(r, o), e.push(`子活动${r}: 解锁=${o.IsUnLock}, 完成=${o.IsFinish}, 展示中=` + o.InShowTime)
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] 数据刷新完成", ["子活动列表", e.join(" | ")])
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainPro] proto 为空，跳过")
    }
    Pu0()
    {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_ThroughTrainFirstCheck)
    }
    HasUnReadSubActivity()
    {
        for (const i of this.Tu0.keys())
            if (this.IsSubActivityRedDotOn(i)) return !0;
        for (const t of this.Lu0.keys())
            if (this.IsSubActivityRedDotOn(t)) return !0;
        return !1
    }
    IsSubActivityUnRead(i)
    {
        var t = this.Pu0();
        return !!t && !t.Has(i)
    }
    IsSubActivityRedDotOn(i)
    {
        var t = this.Tu0.get(i) ?? this.Lu0.get(i);
        return !!t && !(t.IsFinish || !t.IsUnLock) && this.IsSubActivityUnRead(i)
    }
    MarkSubActivityAsRead(i)
    {
        var t = this.Tu0.get(i) ?? this.Lu0.get(i);
        t && t.IsUnLock && (t = this.Pu0()) && !t.Has(i) && (t.Add(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[DirectTrainMain] 标记已读", ["id", i]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, 0))
    }
}
exports.DirectTrainModel = DirectTrainModel;
//# sourceMappingURL=DirectTrainModel.js.map
