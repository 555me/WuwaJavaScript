"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowModel = void 0;
const Log_1 = require("../../Core/Common/Log"),
    ModelBase_1 = require("../../Core/Framework/ModelBase"),
    Macro_1 = require("../../Core/Preprocessor/Macro"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    LevelFlowResourceManager_1 = require("./LevelFlowResourceManager"),
    LevelFlowTiTanData_1 = require("./LevelFlowTiTanData");
class LevelFlowModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.IsDebug = !1, this.IsIgnoreForceMove = !1, this.rtf = void 0, this.otf = 0, this.iMf = void 0, this.BXd = 0, this.xXd = void 0, this.aRf = !1, this.tTm = new Set, this.lZf = void 0, this.kXd = (e, t) => {
            if (t)
                if (e.SectionId !== this.xXd.SectionId) Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "section回调异常");
                else if (this.xXd.Exit(), this.BXd++, this.BXd < this.iMf.GetCapacity()) {
                const e = this.iMf.GetSection(this.BXd);
                e && (this.xXd = e, this.OXd(e))
            } else this.wXt(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnLevelFlowFinished);
            else this.ResetLevelFlow()
        }, this.Lrm = (e, t) => {
            this.aRf ? (this.wXt(), this.lZf?.(t), this.lZf = void 0) : t ? e.SectionId !== this.xXd.SectionId ? Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "section回调异常") : this.xXd.Enter() : Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "回退都失败了，怎么能成功呢")
        }, this.iTm = (e, t) => {
            t && this.tTm.delete(e)
        }
    }
    InitTaskTreeInfo(e, t) {
        this.rtf = e, this.otf = t
    }
    InitTiTanLevelFlowInfo() {
        this.iMf = new LevelFlowTiTanData_1.LevelFlowTiTanData, this.iMf.Init()
    }
    StartLevelFlow(e) {
        this.iMf.GetCapacity() <= 0 || (this.aRf = !1, this.BXd = e, (e = this.iMf.GetSection(this.BXd)) && (this.xXd = e, this.OXd(e)))
    }
    OnTick(e) {
        if (this.xXd) {
            this.xXd.Tick(e);
            for (const t of this.tTm) t.Tick(e)
        }
    }
    OXd(e) {
        e.BindCompleteCallBack(this.kXd), e.Enter()
    }
    ResetLevelFlow(e = !1) {
        this.aRf = e, this.xXd && (this.xXd.BindResetCompleteCallBack(this.Lrm), this.xXd.Reset());
        for (const t of this.tTm) t.Reset();
        this.tTm.clear()
    }
    RollBackLevelFlow(e) {
        this.xXd ? (this.lZf = e, this.ResetLevelFlow(!0)) : e(!0)
    }
    PushDynamicAction(e) {
        this.IsEnd || this.xXd && (this.tTm.add(e), e.BindCompleteCallBack(this.iTm), e.Execute())
    }
    wXt() {
        this.xXd = void 0, LevelFlowResourceManager_1.LevelFlowResourceManager.Release()
    }
    get TreeIncId() {
        return this.rtf
    }
    get TreeNodeId() {
        return this.otf
    }
    get IsEnd() {
        return this.aRf
    }
}
exports.LevelFlowModel = LevelFlowModel;
//# sourceMappingURL=LevelFlowModel.js.map