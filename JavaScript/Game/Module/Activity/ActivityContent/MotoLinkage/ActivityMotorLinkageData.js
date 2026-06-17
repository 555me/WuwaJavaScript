"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityMotorLinkageData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../ActivityCommonDefine"),
    ActivityData_1 = require("../../ActivityData");
class ActivityMotorLinkageData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.eDm = new Map, this.PXf = !1
    }
    PhraseEx(e) {
        e.kLm?.nAu.forEach(e => {
            var t = new ActivityCommonDefine_1.ActivityTaskData;
            t.Id = e.s5n, t.Current = e.lMs, t.Target = e.j6n, t.Status = this.tDm(e.H6n), this.eDm.set(
                e.s5n, t)
        })
    }
    CanSubViewPlayShowView() {
        return !!this.PXf && !(this.PXf = !1)
    }
    SetCanSubViewPlayShowView(e) {
        this.PXf = e
    }
    GetSortedQuestList(e) {
        var t = [
            [],
            [],
            []
        ];
        for (const n of ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfigListByIpId(e))(
                this.IsQuestCanReceive(n.TaskId) ? t[0] : this.IsQuestRewardReceived(n.TaskId) ? t[2] : t[1])
            .push(n);
        var r = [];
        for (const i of t) {
            i.sort((e, t) => e.Sort - t.Sort);
            for (const o of i) r.push(o.TaskId)
        }
        return r
    }
    GetSortedIpList() {
        return [...ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfigAll()].sort((e, t) => e
                .Sort - t.Sort)
            .map(e => e.Id)
    }
    IsStickerReceived(e) {
        return 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e)
    }
    GetQuestCurrentProgress(e) {
        e = this.eDm.get(e);
        return e ? e.Current : 0
    }
    GetQuestTargetProgress(e) {
        e = this.eDm.get(e);
        return e ? e.Target : 0
    }
    IsQuestCanReceive(e) {
        return 0 === this.eDm.get(e)
            ?.Status
    }
    IsQuestRewardReceived(e) {
        return 2 === this.eDm.get(e)
            ?.Status
    }
    OnQuestUpdateNotify(e) {
        var t = e.vlu?.s5n,
            t = t ? this.eDm.get(t) : void 0;
        t && (t.Current = e.vlu.lMs, t.Target = e.vlu.j6n, t.Status = this.tDm(e.vlu.H6n), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id))
    }
    OnRewardReceiveNotify(e) {
        e.forEach(e => {
            e = this.eDm.get(e);
            e && (e.Status = 2)
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    HasAnyRewardCanReceive() {
        for (const e of ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfigAll())
            if (this.IpHasAnyRewardCanReceive(e.Id)) return !0;
        return !1
    }
    GetAllIpTotalProgress() {
        let t = 0;
        return ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfigAll()
            .forEach(e => {
                t += this.GetIpTotalProgress(e.Id)
            }), t
    }
    GetAllIpCurrentProgress() {
        let t = 0;
        return ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetIpConfigAll()
            .forEach(e => {
                t += this.GetIpCurrentProgress(e.Id)
            }), t
    }
    IpHasAnyRewardCanReceive(e) {
        for (const t of ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfigListByIpId(e))
            if (this.IsQuestCanReceive(t.TaskId)) return !0;
        return !1
    }
    GetIpTotalProgress(e) {
        return ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfigListByIpId(e)
            .length
    }
    GetIpCurrentProgress(e) {
        e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfigListByIpId(e);
        let t = 0;
        return e.forEach(e => {
            this.IsQuestRewardReceived(e.TaskId) && t++
        }), t
    }
    IsActivityCompleted() {
        var e = ConfigManager_1.ConfigManager.ActivityMotorLinkageConfig.GetQuestConfigAll();
        let t = 0;
        for (const r of e) this.IsQuestRewardReceived(r.TaskId) && t++;
        return t >= e.length
    }
    tDm(e) {
        switch (e) {
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                return 1;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                return 0;
            case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken:
                return 2
        }
        return 1
    }
    ReadRedDot() {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 0, 0, 0, 1), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    HasSkipRedDot() {
        return !!this.IsUnLock() && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this
            .Id, 0, 1, 0, 0)
    }
    ReadSkipRedDot() {
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 1, 0, 0, 1), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetExDataRedPointShowState() {
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, 0, 0) || !!
            this.HasSkipRedDot() || !this.IsActivityCompleted() && !!this.HasAnyRewardCanReceive()
    }
    GetExDataFinishShowState() {
        return this.IsActivityCompleted()
    }
}
exports.ActivityMotorLinkageData = ActivityMotorLinkageData;
//# sourceMappingURL=ActivityMotorLinkageData.js.map
