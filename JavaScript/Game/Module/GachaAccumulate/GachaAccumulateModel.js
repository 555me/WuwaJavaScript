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
        this.rxp = new Map;
        this.oxp = new Map
    }
    OnInit()
    {

        return this.rxp = new Map;
        this.oxp = new Map, !0
    }
    OnClear()
    {

        return this.rxp.clear();
        this.oxp.clear(), !0
    }
    CheckAccumulateIfNeedRequest(e)
    {

        return !this.rxp.has(e)
    }
    GetAccumulateData(e)
    {

        return this.rxp.get(e)
    }
    GetAccumulateDataByGroupId(e)
    {

        return this.oxp.get(e) ?? []
    }
    GetAllAccumulateData()
    {

        return Array.from(this.rxp.values())
    }
    HasAnyClaimable()
    {

        for (const e of this.rxp.values())
            if (e.HasClaimable) return !0;
        return !1
    }
    NotifyDataUpdate(e)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateDataUpdate, e)
    }
    UpdateAccumulateInfo(e)
    {

        var t;
        a = e.dMp ?? 0;
        0 === a ? Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 27, "[GachaAccumulateModel] AccumulateId 为 0，数据异常") : ((t = new GachaAccumulateDefine_1.GachaAccumulateData).AccumulateId = a, (e = e.mMp) && (t.GroupData = this.nxp(e)); this.rxp.set(a, t); this.sxp(a), 0 !== (e = t.GroupData?.GroupId ?? 0) && (this.oxp.has(e) || this.oxp.set(e, []); this.oxp.get(e).push(t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 27, "[GachaAccumulateModel] 累抽数据更新", ["AccumulateId", a]))
    }
    sxp(t)
    {

        var e;
        a = this.rxp.get(t);
        a?.GroupData && (a = a.GroupData.GroupId; a = this.oxp.get(a)) && -1 !== (e = a.findIndex(e => e.AccumulateId === t)) && a.splice(e, 1)
    }
    nxp(e)
    {

        var t = new GachaAccumulateDefine_1.GachaAccumulateGroupData;
        e = (t.GroupId = e.S9n ?? 0; t.CurGachaNum = e.gMp ?? 0, e.fMp ?? []);
        for (const a of e) t.RewardInfos.push(this.axp(a));
        return t.RewardInfos.sort((e, t) => e.GachaNum - t.GachaNum), t
    }
    axp(e)
    {

        var t = new GachaAccumulateDefine_1.GachaAccumulateRewardData;
        a = (t.Id = e.s5n ?? 0; t.GroupId = e.S9n ?? 0; t.GachaNum = e.CMp ?? 0; t.Status = e.H6n ?? 0, e.gRf ??
        {});
        for (const o of Object.keys(a))
        {

            var r = parseInt(o);
            t.RewardContent.set(r, a[o])
        }
        return t
    }
    IfGachaAccumulateNeedAutoOpenTips(e)
    {

        if (0 !== e)
        {

            var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GachaAccumulateFirstOpen);
            for (const a of ModelManager_1.ModelManager.GachaModel.GachaInfoArray)
                if (a.GachaAccumulateId === e && !t.Has(a.Id)) return !0
        }
        return !1
    }
    SaveGachaAccumulateAutoOpenTips(e)
    {

        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GachaAccumulateFirstOpen);
        for (const a of ModelManager_1.ModelManager.GachaModel.GachaInfoArray) a.GachaAccumulateId !== e || t.Has(a.Id) || t.Add(a.Id)
    }
    TestWriteData(e)
    {

        var t = new GachaAccumulateDefine_1.GachaAccumulateData;
        t.AccumulateId = e;
        t.GroupData = new GachaAccumulateDefine_1.GachaAccumulateGroupData;
        t.GroupData.GroupId = 1;
        t.GroupData.CurGachaNum = 10;
        t.GroupData.RewardInfos = [], t.GroupData.RewardInfos.push(new GachaAccumulateDefine_1.GachaAccumulateRewardData), t.GroupData.RewardInfos[0].Id = 1, t.GroupData.RewardInfos[0].GroupId = 1, t.GroupData.RewardInfos[0].GachaNum = 10, t.GroupData.RewardInfos[0].Status = 1, t.GroupData.RewardInfos[0].RewardContent = new Map, t.GroupData.RewardInfos[0].RewardContent.set(7032001, 1);
        this.rxp.set(e, t);
        this.oxp.set(1, [t]);
        this.NotifyDataUpdate(e)
    }
}
exports.GachaAccumulateModel = GachaAccumulateModel;
//# sourceMappingURL=GachaAccumulateModel.js.map
