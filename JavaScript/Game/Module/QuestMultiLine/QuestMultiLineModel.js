"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
QuestMultiLineConfig_1 = require("./QuestMultiLineConfig");
QuestMultiLineTimePointData_1 = require("./QuestMultiLineData/QuestMultiLineTimePointData");
class QuestMultiLineModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Lbp = [];
        this.wbp = new Map;
        this.Ubp = new Map;
        this.xbp = new Map;
        this.Bbp = 0
    }
    IsBranchTimePoint()
    {
        return 0 !== this.Bbp
    }
    SetData(t)
    {
        if (this.wbp.clear(); this.Ubp.clear(); this.xbp.clear(), t.lCp)
            for (const e of t.lCp) this.wbp.set(e.s5n, e);
        if (t._Cp)
            for (const i of t._Cp) this.Ubp.set(i, !0);
        if (t.uCp)
            for (const o of t.uCp) this.xbp.set(o, !0);
        this.kbp();
        for (const n of this.Lbp) n.RefreshBranchInfo(this.wbp)
    }
    AddData(t)
    {
        if (t.lCp)
            for (const e of t.lCp) this.wbp.set(e.s5n, e);
        if (t._Cp)
            for (const i of t._Cp) this.Ubp.set(i, !0);
        if (t.uCp)
            for (const o of t.uCp) this.xbp.set(o, !0);
        this.kbp();
        for (const n of this.Lbp) n.RefreshBranchInfo(this.wbp)
    }
    kbp()
    {
        for (const t of this.Lbp) t.IsUnLock = !!this.Ubp.get(t.Id), t.RefreshUnComponentGroups(this.xbp)
    }
    GetQuestTimePoints()
    {
        return this.Lbp
    }
    GetLastUnlockTimePoint()
    {
        for (let t = this.Lbp.length - 1; 0 <= t; t--)
        {
            var e = this.Lbp[t];
            if (e.IsUnLock) return e
        }
    }
    RefreshOneBranchPage(t)
    {
        this.wbp.set(t.s5n, t);
        t = this.qbp(t.s5n);
        t && t.RefreshBranchInfo(this.wbp), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.QuestMultiLineTimePointChange; this.Lbp)
    }
    qbp(t)
    {
        for (const e of this.Lbp)
            if (e.BranchPage === t) return e
    }
    Fq()
    {
        this.Lbp = [];
        var t = QuestMultiLineConfig_1.QuestMultiLineConfig.GetAllTimePointConfigs();
        if (t)
        {
            for (const i of t)
            {
                var e = new QuestMultiLineTimePointData_1.QuestMultiLineTimePointData(i);
                this.Lbp.push(e)
            }
            this.Lbp.sort((t, e) => t.Sort - e.Sort)
        }
    }
    OnInit()
    {
        return this.Fq(), !0
    }
    GetTimePointRedDot(t)
    {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_QuestBranchSystem);
        return e.Has(t) ? 1 === e.Get(t) : (e.Set(t, 1), !0)
    }
    ClearTimePointRedDot(t)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_QuestBranchSystem).Set(t, 0)
    }
    GetComponentRedDot(t, e)
    {
        return 1 === e && ((e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_QuestBranchSystem)).Has(t) ? 1 === e.Get(t) : (e.Set(t, 1), !0))
    }
    ClearComponentRedDot(t)
    {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_QuestBranchSystem).Set(t, 0)
    }
}
exports.QuestMultiLineModel = QuestMultiLineModel;
//# sourceMappingURL=QuestMultiLineModel.js.map
