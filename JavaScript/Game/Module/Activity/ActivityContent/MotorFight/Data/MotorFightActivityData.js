"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
MotorFightItemByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightItemByActivityId");
MotorFightItemTypeAll_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightItemTypeAll");
MotorFightLevelByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightLevelByActivityId");
MotorFightTalentByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTalentByActivityId");
MotorFightTaskByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTaskByActivityId");
MotorFightTaskTabByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/MotorFightTaskTabByActivityId");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../../ActivityCommonDefine");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityData_1 = require("../../../ActivityData");
MotorFightItemData_1 = require("./MotorFightItemData");
MotorFightLevelData_1 = require("./MotorFightLevelData");
MotorFightRankData_1 = require("./MotorFightRankData");
MotorFightRoleData_1 = require("./MotorFightRoleData");
MotorFightTalentData_1 = require("./MotorFightTalentData");
MotorFightTaskData_1 = require("./MotorFightTaskData");
class MotorFightActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.uPd = new Map;
        this.iMg = [];
        this.TCg = void 0;
        this.q6c = new Map;
        this.dPd = new Map;
        this.lVl = (t, e) => t.Status !== e.Status ? t.Status - e.Status : t.Id - e.Id;
        this.Zug = [];
        this.dgt = new Map;
        this.ecg = new Map;
        this.tcg = [];
        this.icg = new Map;
        this.rcg = [];
        this.ocg = [];
        this.TalentTreeItemId = 0;
        this.YFg = 0;
        this.Avc = new Map;
        this.Vlo = [];
        this.RNg = [];
        this.LNg = [];
        this.MyRankData = new MotorFightRankData_1.MotorFightRankData(!0)
    }
    OnInit(t)
    {

        t.sxf ? (this.TalentTreeItemId = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightActivityConfig(this.Id).TalentTreeItemId; this.ncg(); this.gPd(); this.scg(); this.acg(); this.hcg()) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗活动数据不存在")
    }
    PhraseEx(t)
    {

        t = t.sxf;
        t ? (this.UpdateLevelDataList(t.axf); this.UpdateTaskData(t.vlu); this.UpdateMotorFightItemDataList(t.lxf), t.hxf && this.UpdateMotorFightTalentDataList(t.hxf._xf); this.UpdateRoleData(t.gxf)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗活动数据不存在")
    }
    GetExDataRedPointShowState()
    {

        return !!this.IsUnLock() && (this.IsLevelHasRedDot() || this.IsTaskHasRedDot() || this.IsTalentTreeHasRedDot() || this.IsHandBookHasRedDot())
    }
    GetExDataFinishShowState()
    {

        for (const t of this.uPd.values())
            if (!t.IsFinished) return !1;
        for (const e of this.q6c.values())
            if (!e.IsFinished) return !1;
        return !0
    }
    ncg()
    {

        for (const e of MotorFightLevelByActivityId_1.configMotorFightLevelByActivityId.GetConfigList(this.Id))
        {

            var t = new MotorFightLevelData_1.MotorFightLevelData(e);
            this.uPd.set(e.Id, t);
            this.iMg[t.Column] || (this.iMg[t.Column] = []);
            this.iMg[t.Column].push(t)
        }
        for (const i of this.iMg) i.sort((t, e) => t.Row - e.Row);
        for (const o of this.uPd.values()) 0 < o.PreLevelIds.length && (o.PreMotorFightLevelData = this.GetLevelDataById(o.PreLevelIds[0]))
    }
    GetLevelDataById(t)
    {

        var e = this.uPd.get(t);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗关卡数据不存在", ["Id", t])
    }
    UpdateLevelDataList(t; e = !1)
    {

        for (const o of t)
        {

            var i = this.GetLevelDataById(o.gG_);
            i && (i.UnlockTime = MathUtils_1.MathUtils.LongToNumber(o.pDs); i.BestScore = o.cxf; i.IsFinished = o.uxf; i.RoleId = o.cPs)
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsLevelHasRedDot()
    {

        for (const t of this.uPd.values())
            if (t.HasLevelRedDot) return !0;
        return !1
    }
    IsEndlessLevelUnlock()
    {

        for (const t of this.uPd.values())
            if (2 === t.Type && t.IsUnLock) return !0;
        return !1
    }
    GetLevelTreeList()
    {

        return this.iMg
    }
    SetLastSavedLevelData(t)
    {

        this.TCg = t
    }
    GetLastSavedLevelData()
    {

        return this.TCg
    }
    HasLastSavedLevelData()
    {

        return void 0 !== this.TCg
    }
    gPd()
    {

        for (const e of MotorFightTaskByActivityId_1.configMotorFightTaskByActivityId.GetConfigList(this.Id))
        {

            var t = new MotorFightTaskData_1.MotorFightTaskData(e);
            this.q6c.set(e.Id, t);
            this.dPd.set(e.PageType, [...this.dPd.get(e.PageType) ?? [], t])
        }
    }
    lcg(t)
    {

        var e = this.q6c.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗任务配置不存在", ["taskId", t])
    }
    UpdateTaskData(t; e = !1)
    {

        for (const o of t)
        {

            var i = this.lcg(o.s5n);
            i.Status = ActivityCommonDefine_1.taskStateResolver[o.H6n];
            i.Current = o.lMs;
            i.Target = o.j6n
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    RequestTaskReward(t)
    {

        var e = [];
        for (const i of this.GetTaskDataList(t)) i.IsUnclaimed && e.push(i.Id);
        ActivityControllerHolder_1.ActivityControllerHolder.MotorFightController.RequestTaskReward(e)
    }
    UpdateTaskRewardStatus(t; e = !1)
    {

        for (const i of t) this.lcg(i.s5n).Status = ActivityCommonDefine_1.taskStateResolver[i.H6n];
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetTaskReward(t)
    {

        for (const e of t) this.lcg(e).Status = 2;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsTaskHasRedDot()
    {

        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t)
    {

        for (const e of this.dPd.get(t) ?? [])
            if (e.IsUnclaimed) return !0;
        return !1
    }
    GetTaskDataList(t)
    {

        return (this.dPd.get(t) ?? []).sort(this.lVl)
    }
    GetTotalTaskNum()
    {

        return this.q6c.size
    }
    GetFinishedTaskNum()
    {

        let t = 0;
        for (const e of this.q6c.values()) e.IsFinished && t++;
        return t
    }
    GetMotorFightTaskTabList()
    {

        var t;
        return 0 === this.Zug.length && (t = MotorFightTaskTabByActivityId_1.configMotorFightTaskTabByActivityId.GetConfigList(this.Id); this.Zug = [...t]);
        this.Zug
    }
    scg()
    {

        var t, e;
        for (const i of MotorFightItemByActivityId_1.configMotorFightItemByActivityId.GetConfigList(this.Id)) i.IsShowInHandBook && (t = new MotorFightItemData_1.MotorFightItemData(i); this.dgt.set(i.Id, t); e = i.Type; this.ecg.has(e) || this.ecg.set(e, []); this.ecg.get(e).push(t))
    }
    UpdateMotorFightItemDataList(t; e = !1)
    {

        for (const i of t) this.UpdateMotorFightItemData(i);
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateMotorFightItemData(t)
    {

        t = this.GetMotorFightItemData(t);
        void 0 !== t && (t.IsUnLock = !0)
    }
    GetMotorFightItemData(t)
    {

        var e = this.dgt.get(t);
        i = ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightItemConfig(t);
        if (void 0 !== e || !i.IsShowInHandBook) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightItemData失败", ["Id", t])
    }
    GetItemUnlockNum(t)
    {

        let e = 0;
        t = this.ecg.get(t);
        if (!t) return [0, 0];
        for (const i of t) i.IsUnLock && e++;
        return [e, t.length]
    }
    GetAllItemUnlockNum()
    {

        let t = 0;
        for (const e of this.dgt.values()) e.IsUnLock && t++;
        return [t;
this.dgt.size]
    }
    GetMotorFightItemDataListByType(t)
    {

        var e = this.ecg.get(t);
        if (e) return e.sort((t, e) => t.IsUnLock !== e.IsUnLock ? t.IsUnLock ? -1 : 1 : t.Quality !== e.Quality ? e.Quality - t.Quality : t.Id - e.Id);
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "通过类型获取MotorFightItemDataList失败", ["TypeId", t])
    }
    IsHandBookHasRedDot()
    {

        for (const t of this.dgt.values())
            if (t.HasItemRedDot) return !0;
        return !1
    }
    ReadHandBookRedDot()
    {

        for (const t of this.dgt.values()) t.HasItemRedDot && t.ReadItemRedDot();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetMotorFightItemTypeList()
    {

        var t;
        return 0 === this.tcg.length && (t = MotorFightItemTypeAll_1.configMotorFightItemTypeAll.GetConfigList(); this.tcg = [...t]);
        this.tcg
    }
    acg()
    {

        for (const e of MotorFightTalentByActivityId_1.configMotorFightTalentByActivityId.GetConfigList(this.Id))
        {

            var t = new MotorFightTalentData_1.MotorFightTalentData(e);
            this.icg.set(e.Id, t);
            this.rcg.push(t);
            this.ocg[t.Column] || (this.ocg[t.Column] = []);
            this.ocg[t.Column].push(t)
        }
        for (const i of this.ocg) i?.sort((t, e) => t.Row - e.Row);
        this.rcg.sort((t, e) => t.Id - e.Id)
    }
    UpdateMotorFightTalentDataList(t; e = !1)
    {

        for (const o of t)
        {

            var i = this.GetMotorFightTalentData(o.s5n);
            void 0 !== i && (i.IsFinishPreCondition = o.CMs; i.IsUnLock = o.dxf)
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    UpdateMotorFightTalentData(t)
    {

        t = this.GetMotorFightTalentData(t);
        void 0 !== t && (t.IsUnLock = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    GetMotorFightTalentData(t)
    {

        var e = this.icg.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightTalentData失败", ["Id", t])
    }
    GetTalentTreeList()
    {

        return this.ocg
    }
    GetTalentProgress()
    {

        var t = this.icg.size;
        let e = 0;
        for (const i of this.icg.values()) i.IsUnLock && (e += 1);
        return e + "/" + t
    }
    GetTalentCoinNum()
    {

        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.TalentTreeItemId)
    }
    IsPreNodeAllUnlock(t)
    {

        for (const e of t.PreNode)
            if (!this.GetMotorFightTalentData(e)?.IsUnLock) return !1;
        return !0
    }
    IsTalentCanUnlock(t)
    {

        if (!t.IsUnLock && t.IsFinishPreCondition && this.IsPreNodeAllUnlock(t) && this.GetTalentCoinNum() >= t.Cost) return !0;
        return !1
    }
    IsTalentTreeHasRedDot()
    {

        for (const t of this.icg.values())
            if (this.IsTalentCanUnlock(t)) return !0;
        return !1
    }
    GetNextCanUnlockTalentId()
    {

        let t = -1;
        for (const e of this.rcg)
            if (-1 !== t || e.IsUnLock || (t = e.Id); this.IsTalentCanUnlock(e)) return e.Id;
        return -1 === t ? this.rcg.at(-1).Id : t
    }
    get SelectedTalentNodeId()
    {

        return 0 === this.YFg && (this.YFg = this.GetNextCanUnlockTalentId());
        this.YFg
    }
    set SelectedTalentNodeId(t)
    {

        this.YFg = t
    }
    hcg()
    {

        var t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        for (const i of ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightRoleList(this.Id))
        {

            var e = new MotorFightRoleData_1.MotorFightRoleData(i);
            this.Avc.set(i.Id, e);
            this._cg(i.Type, t) && this.Vlo.push(e)
        }
        this.Vlo.sort((t, e) => t.Id - e.Id)
    }
    _cg(t, e)
    {

        return 0 === t || 1 === t && 1 === e || 2 === t && 0 === e
    }
    GetMotorFightRoleData(t)
    {

        var e = this.Avc.get(t);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "获取MotorFightRoleData失败", ["id", t])
    }
    UpdateRoleData(t; e = !1)
    {

        for (const o of t)
        {

            var i = this.GetMotorFightRoleData(o);
            i && (i.IsUnLock = !0)
        }
        e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    GetMotorFightRoleList()
    {

        return this.Vlo
    }
    GetLevelUsedRole(t)
    {

        var e = this.Vlo[0].Id;
        t = this.GetLevelDataById(t);
        return 0 === t.RoleId && (0 === (t = 0 < t.PreLevelIds.length ? t.PreLevelIds[0] : 0) || 0 === (t = this.GetLevelDataById(t)).RoleId) ? e : t.RoleId
    }
    IsRoleHasRedDot()
    {

        for (const t of this.Avc.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    UpdateFriendsRankList(t)
    {

        this.RNg = [];
        for (const i of t)
        {

            var e = new MotorFightRankData_1.MotorFightRankData;
            e.SetDataByServerInfo(i);
            this.RNg.push(e)
        }
    }
    UpdateMyRank(t)
    {

        this.MyRankData.SetDataByServerInfo(t)
    }
    wNg()
    {

        if (0 === this.LNg.length)
            for (const e of ConfigManager_1.ConfigManager.MotorFightConfig.GetMotorFightRobotRankList())
            {

                var t = new MotorFightRankData_1.MotorFightRankData;
                t.SetDataByConfig(e);
                this.LNg.push(t)
            }
        return this.LNg
    }
    GetRankList()
    {

        var t = [...this.RNg];
        e = (this.MyRankData.HasData && t.push(this.MyRankData), t.length);
        for (const i of this.wNg()) e < i.DisplayThreshold && t.push(i);
        return t.sort((t, e) => e.Score - t.Score), t
    }
}
exports.MotorFightActivityData = MotorFightActivityData;
//# sourceMappingURL=MotorFightActivityData.js.map
