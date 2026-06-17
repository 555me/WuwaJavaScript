"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GachaAccumulateModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GachaAccumulateDefine_1 = require("./GachaAccumulateDefine");
class GachaAccumulateModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.bqp = new Map, this.wqp = new Map
    }
    OnInit() {
        return this.bqp = new Map, this.wqp = new Map, !0
    }
    OnClear() {
        return this.bqp.clear(), this.wqp.clear(), !0
    }
    CheckAccumulateIfNeedRequest(e) {
        return !this.bqp.has(e)
    }
    GetAccumulateData(e) {
        return this.bqp.get(e)
    }
    GetAccumulateDataByGroupId(e) {
        return this.wqp.get(e) ?? []
    }
    GetAllAccumulateData() {
        return Array.from(this.bqp.values())
    }
    HasAnyClaimable() {
        for (const e of this.bqp.values())
            if (e.HasClaimable) return !0;
        return !1
    }
    NotifyDataUpdate(e) {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.GachaAccumulateDataUpdate, e)
    }
    UpdateAccumulateInfo(e) {
        var t, a = e.iIp ?? 0;
        0 === a ? Log_1.Log.CheckError() && Log_1.Log.Error("Gacha", 27,
            "[GachaAccumulateModel] AccumulateId 为 0，数据异常") : ((t = new GachaAccumulateDefine_1
                .GachaAccumulateData)
            .AccumulateId = a, (e = e.rIp) && (t.GroupData = this.Pqp(e)), this.bqp.set(a, t), this.Aqp(a),
            0 !== (e = t.GroupData?.GroupId ?? 0) && (this.wqp.has(e) || this.wqp.set(e, []), this.wqp.get(
                    e)
                .push(t)), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 27,
                "[GachaAccumulateModel] 累抽数据更新", ["AccumulateId", a]))
    }
    Aqp(t) {
        var e, a = this.bqp.get(t);
        a?.GroupData && (a = a.GroupData.GroupId, a = this.wqp.get(a)) && -1 !== (e = a.findIndex(e => e
            .AccumulateId === t)) && a.splice(e, 1)
    }
    Pqp(e) {
        var t = new GachaAccumulateDefine_1.GachaAccumulateGroupData,
            e = (t.GroupId = e.S9n ?? 0, t.CurGachaNum = e.oIp ?? 0, e.nIp ?? []);
        for (const a of e) t.RewardInfos.push(this.Uqp(a));
        return t.RewardInfos.sort((e, t) => e.GachaNum - t.GachaNum), t
    }
    Uqp(e) {
        var t = new GachaAccumulateDefine_1.GachaAccumulateRewardData,
            a = (t.Id = e.s5n ?? 0, t.GroupId = e.S9n ?? 0, t.GachaNum = e.sIp ?? 0, t.Status = e.H6n ?? 0, e
                .gRf ?? {});
        for (const o of Object.keys(a)) {
            var r = parseInt(o);
            t.RewardContent.set(r, a[o])
        }
        return t
    }
    IfGachaAccumulateNeedAutoOpenTips(e) {
        if (0 !== e) {
            var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_GachaAccumulateFirstOpen);
            for (const a of ModelManager_1.ModelManager.GachaModel.GachaInfoArray)
                if (a.GachaAccumulateId === e && !t.Has(a.Id)) return !0
        }
        return !1
    }
    SaveGachaAccumulateAutoOpenTips(e) {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
            .Proto_GachaAccumulateFirstOpen);
        for (const a of ModelManager_1.ModelManager.GachaModel.GachaInfoArray) a.GachaAccumulateId !== e || t
            .Has(a.Id) || t.Add(a.Id)
    }
    TestWriteData(e) {
        var t = new GachaAccumulateDefine_1.GachaAccumulateData;
        t.AccumulateId = e, t.GroupData = new GachaAccumulateDefine_1.GachaAccumulateGroupData, t.GroupData
            .GroupId = 1, t.GroupData.CurGachaNum = 10, t.GroupData.RewardInfos = [], t.GroupData.RewardInfos
            .push(new GachaAccumulateDefine_1.GachaAccumulateRewardData), t.GroupData.RewardInfos[0].Id = 1, t
            .GroupData.RewardInfos[0].GroupId = 1, t.GroupData.RewardInfos[0].GachaNum = 10, t.GroupData
            .RewardInfos[0].Status = 1, t.GroupData.RewardInfos[0].RewardContent = new Map, t.GroupData
            .RewardInfos[0].RewardContent.set(7032001, 1), this.bqp.set(e, t), this.wqp.set(1, [t]), this
            .NotifyDataUpdate(e)
    }
}
exports.GachaAccumulateModel = GachaAccumulateModel;
//# sourceMappingURL=GachaAccumulateModel.js.map
