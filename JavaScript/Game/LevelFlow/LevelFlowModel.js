"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelFlowModel = void 0;
const Log_1 = require("../../Core/Common/Log");
ModelBase_1 = require("../../Core/Framework/ModelBase");
Macro_1 = require("../../Core/Preprocessor/Macro");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
LevelFlowResourceManager_1 = require("./LevelFlowResourceManager");
LevelFlowTiTanData_1 = require("./LevelFlowTiTanData");
class LevelFlowModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.IsDebug = !1;
        this.IsIgnoreForceMove = !1;
        this._rf = void 0;
        this.urf = 0;
        this.TTf = void 0;
        this.BXd = 0;
        this.xXd = void 0;
        this.UUf = !1;
        this.dTm = new Set;
        this.Ovg = void 0;
        this.kXd = (e, t) =>
        {
            if (!t) return Macro_1.NOT_SHIPPING_ENVIRONMENT && this.IsDebug ? void 0 : void this.ResetLevelFlow();
            if (e.SectionId !== this.xXd.SectionId) Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 59, "section回调异常");
            else if (this.xXd.Exit(); this.BXd++; this.BXd < this.TTf.GetCapacity())
            {
                const e = this.TTf.GetSection(this.BXd);
                e && (this.xXd = e; this.OXd(e))
            }
            else this.wXt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelFlowFinished)
        };
        this.Lrm = (e, t) =>
        {
            this.UUf ? (this.wXt(); this.Ovg?.(t); this.Ovg = void 0) : t ? e.SectionId !== this.xXd.SectionId ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 59, "section回调异常") : this.xXd.Enter() : Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 59, "回退都失败了，怎么能成功呢")
        };
        this.mTm = (e, t) =>
        {
            t && this.dTm.delete(e)
        }
    }
    InitTaskTreeInfo(e, t)
    {
        this._rf = e;
        this.urf = t
    }
    InitTiTanLevelFlowInfo()
    {
        this.TTf = new LevelFlowTiTanData_1.LevelFlowTiTanData;
        this.TTf.Init()
    }
    StartLevelFlow(e)
    {
        this.TTf.GetCapacity() <= 0 || (this.UUf = !1; this.BXd = e, (e = this.TTf.GetSection(this.BXd)) && (this.xXd = e; this.OXd(e)))
    }
    OnTick(e)
    {
        if (this.xXd)
        {
            this.xXd.Tick(e);
            for (const t of this.dTm) t.Tick(e)
        }
    }
    OXd(e)
    {
        e.BindCompleteCallBack(this.kXd), e.Enter()
    }
    ResetLevelFlow(e = !1)
    {
        this.UUf = e;
        this.xXd && (this.xXd.BindResetCompleteCallBack(this.Lrm); this.xXd.Reset());
        for (const t of this.dTm) t.Reset();
        this.dTm.clear()
    }
    RollBackLevelFlow(e)
    {
        this.xXd ? (this.Ovg = e; this.ResetLevelFlow(!0)) : e(!0)
    }
    PushDynamicAction(e)
    {
        this.IsEnd || this.xXd && (this.dTm.add(e), e.BindCompleteCallBack(this.mTm), e.Execute())
    }
    wXt()
    {
        this.xXd = void 0, LevelFlowResourceManager_1.LevelFlowResourceManager.Release()
    }
    get TreeIncId()
    {
        return this._rf
    }
    get TreeNodeId()
    {
        return this.urf
    }
    get IsEnd()
    {
        return this.UUf
    }
}
exports.LevelFlowModel = LevelFlowModel;
//# sourceMappingURL=LevelFlowModel.js.map
