"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    MotorFightItemByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightItemByActivityId"),
    MotorFightItemTypeAll_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightItemTypeAll"),
    MotorFightLevelByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightLevelByActivityId"),
    MotorFightTalentByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTalentByActivityId"),
    MotorFightTaskByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTaskByActivityId"),
    MotorFightTaskTabByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTaskTabByActivityId"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../../ActivityCommonDefine"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityData_1 = require("../../../ActivityData"),
    MotorFightItemData_1 = require("./MotorFightItemData"),
    MotorFightLevelData_1 = require("./MotorFightLevelData"),
    MotorFightRankData_1 = require("./MotorFightRankData"),
    MotorFightRoleData_1 = require("./MotorFightRoleData"),
    MotorFightTalentData_1 = require("./MotorFightTalentData"),
    MotorFightTaskData_1 = require("./MotorFightTaskData");
class MotorFightActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.uPd = new Map, this.rMg = [], this.UCg = void 0, this.q6c = new Map, this.dPd = new Map, this.lVl = (t, i) => t.Status !== i.Status ? t.Status - i.Status : t.Id - i.Id, this.Jug = [], this.dgt = new Map, this.Zug = new Map, this.ecg = [], this.tcg = new Map, this.icg = [], this.rcg = [], this.TalentTreeItemId = 0, this.iFg = 0, this.Avc = new Map, this.Vlo = [], this.UFg = [], this.xFg = [], this.MyRankData = new MotorFightRankData_1.MotorFightRankData(!0)
    }
    OnInit(t) {
        t.txf ? (this.TalentTreeItemId = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightActivityConfig(this.Id).TalentTreeItemId, this.ocg(), this.gPd(), this.ncg(), this.scg(), this.acg()) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗活动数据不存在")
    }
    PhraseEx(t) {
        t = t.txf;
        t ? (this.UpdateLevelDataList(t.ixf), this.UpdateTaskData(t.vlu), this.UpdateMotorFightItemDataList(t.oxf), t.rxf && this.UpdateMotorFightTalentDataList(t.rxf.nxf), this.UpdateRoleData(t.uxf)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗活动数据不存在")
    }
    GetExDataRedPointShowState() {
        return !!this.IsUnLock() && (this.IsLevelHasRedDot() || this.IsTaskHasRedDot() || this.IsTalentTreeHasRedDot() || this.IsHandBookHasRedDot())
    }
    GetExDataFinishShowState() {
        for (const t of this.uPd.values())
            if (!t.IsFinished) return !1;
        for (const i of this.q6c.values())
            if (!i.IsFinished) return !1;
        return !0
    }
    ocg() {
        for (const i of MotorFightLevelByActivityId_1.configMotorFightLevelByActivityId.GetConfigList(this.Id)) {
            var t = new MotorFightLevelData_1.MotorFightLevelData(i);
            this.uPd.set(i.Id, t), this.rMg[t.Column] || (this.rMg[t.Column] = []), this.rMg[t.Column].push(t)
        }
        for (const e of this.rMg) e.sort((t, i) => t.Row - i.Row);
        for (const o of this.uPd.values()) 0 < o.PreLevelIds.length && (o.PreMotorFightLevelData = this.GetLevelDataById(o.PreLevelIds[0]))
    }
    GetLevelDataById(t) {
        var i = this.uPd.get(t);
        if (i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗关卡数据不存在", ["Id", t])
    }
    UpdateLevelDataList(t, i = !1) {
        for (const o of t) {
            var e = this.GetLevelDataById(o.gG_);
            e && (e.UnlockTime = MathUtils_1.MathUtils.LongToNumber(o.pDs), e.BestScore = o.axf, e.IsFinished = o.sxf, e.RoleId = o.cPs)
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    IsLevelHasRedDot() {
        for (const t of this.uPd.values())
            if (t.HasLevelRedDot) return !0;
        return !1
    }
    IsEndlessLevelUnlock() {
        for (const t of this.uPd.values())
            if (2 === t.Type && t.IsUnLock) return !0;
        return !1
    }
    GetLevelTreeList() {
        return this.rMg
    }
    SetLastSavedLevelData(t) {
        this.UCg = t
    }
    GetLastSavedLevelData() {
        return this.UCg
    }
    HasLastSavedLevelData() {
        return void 0 !== this.UCg
    }
    gPd() {
        for (const i of MotorFightTaskByActivityId_1.configMotorFightTaskByActivityId.GetConfigList(this.Id)) {
            var t = new MotorFightTaskData_1.MotorFightTaskData(i);
            this.q6c.set(i.Id, t), this.dPd.set(i.PageType, [...this.dPd.get(i.PageType) ?? [], t])
        }
    }
    hcg(t) {
        var i = this.q6c.get(t);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗任务配置不存在", ["taskId", t])
    }
    UpdateTaskData(t, i = !1) {
        for (const o of t) {
            var e = this.hcg(o.s5n);
            e.Status = ActivityCommonDefine_1.taskStateResolver[o.H6n], e.Current = o.lMs, e.Target = o.j6n
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    RequestTaskReward(t) {
        var i = [];
        for (const e of this.GetTaskDataList(t)) e.IsUnclaimed && i.push(e.Id);
        ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestTaskReward(i)
    }
    UpdateTaskRewardStatus(t, i = !1) {
        for (const e of t) this.hcg(e.s5n).Status = ActivityCommonDefine_1.taskStateResolver[e.H6n];
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetTaskReward(t) {
        for (const i of t) this.hcg(i).Status = 2;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    IsTaskHasRedDot() {
        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t) {
        for (const i of this.dPd.get(t) ?? [])
            if (i.IsUnclaimed) return !0;
        return !1
    }
    GetTaskDataList(t) {
        return (this.dPd.get(t) ?? []).sort(this.lVl)
    }
    GetTotalTaskNum() {
        return this.q6c.size
    }
    GetFinishedTaskNum() {
        let t = 0;
        for (const i of this.q6c.values()) i.IsFinished && t++;
        return t
    }
    GetMotorFightTaskTabList() {
        var t;
        return 0 === this.Jug.length && (t = MotorFightTaskTabByActivityId_1.configMotorFightTaskTabByActivityId.GetConfigList(this.Id), this.Jug = [...t]), this.Jug
    }
    ncg() {
        var t, i;
        for (const e of MotorFightItemByActivityId_1.configMotorFightItemByActivityId.GetConfigList(this.Id)) e.IsShowInHandBook && (t = new MotorFightItemData_1.MotorFightItemData(e), this.dgt.set(e.Id, t), i = e.Type, this.Zug.has(i) || this.Zug.set(i, []), this.Zug.get(i).push(t))
    }
    UpdateMotorFightItemDataList(t, i = !1) {
        for (const e of t) this.UpdateMotorFightItemData(e);
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    UpdateMotorFightItemData(t) {
        t = this.GetMotorFightItemData(t);
        void 0 !== t && (t.IsUnLock = !0)
    }
    GetMotorFightItemData(t) {
        var i = this.dgt.get(t),
            e = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightItemConfig(t);
        if (void 0 !== i || !e.IsShowInHandBook) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightItemData失败", ["Id", t])
    }
    GetItemUnlockNum(t) {
        let i = 0;
        t = this.Zug.get(t);
        if (!t) return [0, 0];
        for (const e of t) e.IsUnLock && i++;
        return [i, t.length]
    }
    GetAllItemUnlockNum() {
        let t = 0;
        for (const i of this.dgt.values()) i.IsUnLock && t++;
        return [t, this.dgt.size]
    }
    GetMotorFightItemDataListByType(t) {
        var i = this.Zug.get(t);
        if (i) return i.sort((t, i) => t.IsUnLock !== i.IsUnLock ? t.IsUnLock ? -1 : 1 : t.Quality !== i.Quality ? i.Quality - t.Quality : t.Id - i.Id);
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "通过类型获取MotorFightItemDataList失败", ["TypeId", t])
    }
    IsHandBookHasRedDot() {
        for (const t of this.dgt.values())
            if (t.HasItemRedDot) return !0;
        return !1
    }
    ReadHandBookRedDot() {
        for (const t of this.dgt.values()) t.HasItemRedDot && t.ReadItemRedDot()
    }
    GetMotorFightItemTypeList() {
        var t;
        return 0 === this.ecg.length && (t = MotorFightItemTypeAll_1.configMotorFightItemTypeAll.GetConfigList(), this.ecg = [...t]), this.ecg
    }
    scg() {
        for (const i of MotorFightTalentByActivityId_1.configMotorFightTalentByActivityId.GetConfigList(this.Id)) {
            var t = new MotorFightTalentData_1.MotorFightTalentData(i);
            this.tcg.set(i.Id, t), this.icg.push(t), this.rcg[t.Column] || (this.rcg[t.Column] = []), this.rcg[t.Column].push(t)
        }
        for (const e of this.rcg) e?.sort((t, i) => t.Row - i.Row);
        this.icg.sort((t, i) => t.Id - i.Id)
    }
    UpdateMotorFightTalentDataList(t, i = !1) {
        for (const o of t) {
            var e = this.GetMotorFightTalentData(o.s5n);
            void 0 !== e && (e.IsFinishPreCondition = o.CMs, e.IsUnLock = o.hxf)
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    UpdateMotorFightTalentData(t) {
        t = this.GetMotorFightTalentData(t);
        void 0 !== t && (t.IsUnLock = !0)
    }
    GetMotorFightTalentData(t) {
        var i = this.tcg.get(t);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightTalentData失败", ["Id", t])
    }
    GetTalentTreeList() {
        return this.rcg
    }
    GetTalentProgress() {
        var t = this.tcg.size;
        let i = 0;
        for (const e of this.tcg.values()) e.IsUnLock && (i += 1);
        return i + "/" + t
    }
    GetTalentCoinNum() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.TalentTreeItemId)
    }
    IsPreNodeAllUnlock(t) {
        for (const i of t.PreNode)
            if (!this.GetMotorFightTalentData(i)?.IsUnLock) return !1;
        return !0
    }
    IsTalentCanUnlock(t) {
        if (!t.IsUnLock && t.IsFinishPreCondition && this.IsPreNodeAllUnlock(t) && this.GetTalentCoinNum() >= t.Cost) return !0;
        return !1
    }
    IsTalentTreeHasRedDot() {
        for (const t of this.tcg.values())
            if (this.IsTalentCanUnlock(t)) return !0;
        return !1
    }
    GetNextCanUnlockTalentId() {
        let t = -1;
        for (const i of this.icg)
            if (-1 !== t || i.IsUnLock || (t = i.Id), this.IsTalentCanUnlock(i)) return i.Id;
        return -1 === t ? this.icg.at(-1).Id : t
    }
    get SelectedTalentNodeId() {
        return 0 === this.iFg && (this.iFg = this.GetNextCanUnlockTalentId()), this.iFg
    }
    set SelectedTalentNodeId(t) {
        this.iFg = t
    }
    acg() {
        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const e of ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightRoleList(this.Id)) {
            var i = new MotorFightRoleData_1.MotorFightRoleData(e);
            this.Avc.set(e.Id, i), this.lcg(e.Type, t) && this.Vlo.push(i)
        }
        this.Vlo.sort((t, i) => t.Id - i.Id)
    }
    lcg(t, i) {
        return 0 === t || 1 === t && 1 === i || 2 === t && 0 === i
    }
    GetMotorFightRoleData(t) {
        var i = this.Avc.get(t);
        if (i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightRoleData失败", ["id", t])
    }
    UpdateRoleData(t, i = !1) {
        for (const o of t) {
            var e = this.GetMotorFightRoleData(o);
            e && (e.IsUnLock = !0)
        }
        i && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    GetMotorFightRoleList() {
        return this.Vlo
    }
    GetLevelUsedRole(t) {
        var i = this.Vlo[0].Id,
            t = this.GetLevelDataById(t);
        return 0 === t.RoleId && (0 === (t = 0 < t.PreLevelIds.length ? t.PreLevelIds[0] : 0) || 0 === (t = this.GetLevelDataById(t)).RoleId) ? i : t.RoleId
    }
    IsRoleHasRedDot() {
        for (const t of this.Avc.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    UpdateFriendsRankList(t) {
        this.UFg = [];
        for (const e of t) {
            var i = new MotorFightRankData_1.MotorFightRankData;
            i.SetDataByServerInfo(e), this.UFg.push(i)
        }
    }
    UpdateMyRank(t) {
        this.MyRankData.SetDataByServerInfo(t)
    }
    BFg() {
        if (0 === this.xFg.length)
            for (const i of ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightRobotRankList()) {
                var t = new MotorFightRankData_1.MotorFightRankData;
                t.SetDataByConfig(i), this.xFg.push(t)
            }
        return this.xFg
    }
    GetRankList() {
        var t = [...this.UFg],
            i = (this.MyRankData.HasData && t.push(this.MyRankData), t.length);
        for (const e of this.BFg()) i < e.DisplayThreshold && t.push(e);
        return t.sort((t, i) => i.Score - t.Score), t
    }
}
exports.MotorFightActivityData = MotorFightActivityData;
//# sourceMappingURL=MotorFightActivityData.js.map