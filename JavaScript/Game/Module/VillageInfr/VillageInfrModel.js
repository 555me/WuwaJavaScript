"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    VillageInfrLimitTaskData_1 = require("./Data/VillageInfrLimitTaskData");
class VillageInfrModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.AFC = new Map, this.q6c = new Map, this.UFC = 0, this.DFC = new Set, this.xFC = 0, this.BFC = 0, this.kFC = 0, this.qFC = Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusLock, this.CNe = void 0, this.Jrp = []
    }
    SetData(e) {
        this.SetAllTreeData(e.$Es), this.SetVillageData(e.j3m), this.SetTaskData(e.nAu), this.SetScoreRewardData(e.pfg), this.SetAllTreeFinishConditionData(e.rZC)
    }
    GetTreeData(e) {
        return this.AFC.get(e)
    }
    GetAllTreeData() {
        return [...this.AFC.values()]
    }
    SetAllTreeData(e) {
        this.AFC.clear(), e.RGC.forEach(e => {
            this.AFC.set(e.fcf, {
                Id: e.fcf,
                Status: e.H6n,
                CompleteTime: Number(MathUtils_1.MathUtils.LongToBigInt(e.i4m))
            })
        }), this.UFC = e.LGC, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrTreeDataUpdate)
    }
    SetTreeData(e) {
        this.AFC.set(e.fcf, {
            Id: e.fcf,
            Status: e.H6n,
            CompleteTime: Number(MathUtils_1.MathUtils.LongToBigInt(e.i4m))
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrTreeDataUpdate)
    }
    SetTraceTreeId(e) {
        this.UFC = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrTreeDataUpdate)
    }
    GetTraceTreeId() {
        return this.UFC
    }
    GetVillageExp() {
        return this.xFC
    }
    GetVillageLevel() {
        return this.BFC
    }
    GetVillageLevelReachTime() {
        return this.kFC
    }
    GetVillageStatus() {
        return this.qFC
    }
    SetVillageData(e) {
        this.xFC = Number(MathUtils_1.MathUtils.LongToBigInt(e.Y3m)), this.BFC = e.z3m, this.kFC = Number(MathUtils_1.MathUtils.LongToBigInt(e.J3m)), this.qFC = e.Z3m, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrVillageDataUpdate)
    }
    SetActivityData(e) {
        this.CNe = e
    }
    GetActivityData() {
        if (this.CNe) return this.CNe;
        Log_1.Log.CheckError() && Log_1.Log.Error("VillageInfr", 86, "VillageInfrActivityData is undefined")
    }
    SetTaskData(e) {
        this.q6c.clear(), e.forEach(e => {
            var t = new VillageInfrLimitTaskData_1.VillageInfrLimitTaskData(e.s5n);
            this.q6c.set(e.s5n, t), t.UpdateData(e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate)
    }
    SetTaskReceive(e) {
        e.forEach(e => {
            e = this.q6c.get(e);
            e && (e.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate)
    }
    SetScoreRewardData(e) {
        this.DFC.clear(), e.forEach(e => {
            this.DFC.add(e)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrScoreRewardDataUpdate)
    }
    AddScoreRewardData(e) {
        e.forEach(e => this.DFC.add(e)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrScoreRewardDataUpdate)
    }
    SetAllTreeFinishConditionData(e) {
        this.Jrp = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrTreeFinishCondDataUpdate)
    }
    IsScoreRewardReceived(e) {
        return this.DFC.has(e)
    }
    UpdateActivityTask(e) {
        let t = this.q6c.get(e.s5n);
        (t = t || new VillageInfrLimitTaskData_1.VillageInfrLimitTaskData(e.s5n)).UpdateData(e), this.q6c.set(e.s5n, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VillageInfrActivityTaskDataUpdate)
    }
    GetActivityTaskDataList() {
        var t = [...this.q6c.values()].sort((e, t) => e.Status !== t.Status ? this.Y4m(e.Status) - this.Y4m(t.Status) : e.ConfigId - t.ConfigId);
        for (let e = 0; e < t.length; e++) t[e].Index = e + 1;
        return t
    }
    Y4m(e) {
        switch (e) {
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                return 2;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 3;
            default:
                return 0
        }
    }
    GetTaskRedDot() {
        return [...this.q6c.values()].some(e => e.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish)
    }
    GetTreeIsUnlock(e) {
        return this.AFC.get(e)?.Status !== Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusLock
    }
    GetTreeIsComplete(e) {
        return this.AFC.get(e)?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete
    }
    GetCanVillageLevelUp() {
        var e, t = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel();
        return !(0 === this.BFC || this.BFC >= t) && ([t, e] = [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.BFC).Requirement.entries()][0], e <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t))
    }
    HasTreeCanLevelUp() {
        return [...this.AFC.values()].some(e => this.GetCanTreeLevelUp(e.Id))
    }
    GetCanTreeLevelUp(e) {
        var t = this.AFC.get(e);
        return !(!t || t.Status !== Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusProgress) && ([t, e] = [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(e).Requirement.entries()][0], e <= ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t))
    }
    GetCanReceiveScoreRewardIds() {
        const t = this.GetRewardScore();
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetScoreReward().filter(e => e.Score <= t && !this.IsScoreRewardReceived(e.Id)).map(e => e.Id)
    }
    HasScoreReward() {
        return 0 < this.GetCanReceiveScoreRewardIds().length
    }
    GetRewardScore() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(CommonParamById_1.configCommonParamById.GetIntConfig("InfrV2ScoreItem"))
    }
    CanShowNewTip(e, t) {
        var r, e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeIdByItemId(e);
        return !!e && ([e, r] = [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(e).Requirement.entries()][0], r <= (e = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e))) && e - t < r
    }
    GetTreeFinishConditions() {
        return this.Jrp
    }
}
exports.VillageInfrModel = VillageInfrModel;
//# sourceMappingURL=VillageInfrModel.js.map