"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
GachaAccumulateDefine_1 = require("./GachaAccumulateDefine");
class GachaAccumulateModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.bqp = new Map;
        this.wqp = new Map
    }
    OnInit()
    {
        return this.bqp = new Map;
        this.wqp = new Map, !0
    }
    OnClear()
    {
        return this.bqp.clear();
        this.wqp.clear(), !0
    }
    CheckAccumulateIfNeedRequest(e)
    {
        return !this.bqp.has(e)
    }
    GetAccumulateData(e)
    {
        return this.bqp.get(e)
    }
    GetAccumulateDataByGroupId(e)
    {
        return this.wqp.get(e) ?? []
    }
    GetAllAccumulateData()
    {
        return Array.from(this.bqp.values())
    }
    HasAnyClaimable()
    {
        for (const e of this.bqp.values())
            if (e.HasClaimable) return !0;
        return !1
    }
    NotifyDataUpdate(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateDataUpdate, e)
    }
    UpdateAccumulateInfo(e)
    {
        var a;
        t = e.iIp ?? 0;
        0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 28, "[GachaAccumulateModel] AccumulateId 为 0，数据异常") : ((a = new GachaAccumulateDefine_1.GachaAccumulateData).AccumulateId = t, (e = e.rIp) && (a.GroupData = this.Pqp(e)); this.bqp.set(t, a); this.Aqp(t), 0 !== (e = a.GroupData?.GroupId ?? 0) && (this.wqp.has(e) || this.wqp.set(e, []); this.wqp.get(e).push(a)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 数据更新", ["累抽组", t], ["当前抽数", a.GroupData?.CurGachaNum ?? 0], ["奖励档位数", a.GroupData?.RewardInfos.length ?? 0]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 28, "[GachaAccumulateModel] 累抽数据更新", ["AccumulateId", t]))
    }
    Aqp(a)
    {
        var e;
        t = this.bqp.get(a);
        t?.GroupData && (t = t.GroupData.GroupId; t = this.wqp.get(t)) && -1 !== (e = t.findIndex(e => e.AccumulateId === a)) && t.splice(e, 1)
    }
    Pqp(e)
    {
        var a = new GachaAccumulateDefine_1.GachaAccumulateGroupData;
        e = (a.GroupId = e.S9n ?? 0; a.CurGachaNum = e.oIp ?? 0, e.nIp ?? []);
        for (const t of e) a.RewardInfos.push(this.Uqp(t));
        return a.RewardInfos.sort((e, a) => e.GachaNum - a.GachaNum), a
    }
    Uqp(e)
    {
        var a = new GachaAccumulateDefine_1.GachaAccumulateRewardData;
        t = (a.Id = e.s5n ?? 0; a.GroupId = e.S9n ?? 0; a.GachaNum = e.sIp ?? 0; a.Status = e.H6n ?? 0; a.IsBigReward = e.S30 ?? !1; a.CycleCount = e.IAc ?? 0; a.CycleRewardedTimes = e.M30 ?? 0; a.IsPreView = e.E30 ?? !1, e.gRf ??
        {});
        for (const o of Object.keys(t))
        {
            var r = parseInt(o);
            a.RewardContent.set(r, t[o])
        }
        return a
    }
    IfGachaAccumulateNeedAutoOpenTips(e)
    {
        if (0 !== e)
        {
            var a = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GachaAccumulateFirstOpen);
            for (const t of ModelManager_1.ModelManager.GachaModel.GachaInfoArray)
                if (t.GachaAccumulateId === e && !a.Has(t.Id)) return !0
        }
        return !1
    }
    SaveGachaAccumulateAutoOpenTips(e)
    {
        var a = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GachaAccumulateFirstOpen);
        for (const t of ModelManager_1.ModelManager.GachaModel.GachaInfoArray) t.GachaAccumulateId !== e || a.Has(t.Id) || a.Add(t.Id)
    }
    TestWriteData(e)
    {
        var a = new GachaAccumulateDefine_1.GachaAccumulateData;
        a.AccumulateId = e;
        a.GroupData = new GachaAccumulateDefine_1.GachaAccumulateGroupData;
        a.GroupData.GroupId = 1;
        a.GroupData.CurGachaNum = 10;
        a.GroupData.RewardInfos = [], a.GroupData.RewardInfos.push(new GachaAccumulateDefine_1.GachaAccumulateRewardData), a.GroupData.RewardInfos[0].Id = 1, a.GroupData.RewardInfos[0].GroupId = 1, a.GroupData.RewardInfos[0].GachaNum = 10, a.GroupData.RewardInfos[0].Status = 1, a.GroupData.RewardInfos[0].RewardContent = new Map, a.GroupData.RewardInfos[0].RewardContent.set(7032001, 1);
        this.bqp.set(e, a);
        this.wqp.set(1, [a]);
        this.NotifyDataUpdate(e)
    }
}
exports.GachaAccumulateModel = GachaAccumulateModel;
//# sourceMappingURL=GachaAccumulateModel.js.map
