"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowSwitchDataLayers = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    DataLayerConfigById_1 = require("../../../Core/Define/ConfigQuery/DataLayerConfigById"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowSwitchDataLayers extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.OPt = void 0
    }
    Init(e) {
        return this.OPt = e, this
    }
    OnExecute() {
        if (this.OPt) {
            const r = new Array,
                t = new Array;
            for (const a of this.OPt.UnloadDataLayers) {
                var e = DataLayerConfigById_1.configDataLayerConfigById.GetConfig(a);
                r.push(e.DataLayer)
            }
            for (const s of this.OPt.LoadDataLayers) {
                var o = DataLayerConfigById_1.configDataLayerConfigById.GetConfig(s);
                t.push(o.DataLayer)
            }
            ControllerHolder_1.ControllerHolder.GameModeController.SwitchDataLayer(r, t, e => {
                    e || Log_1.Log.CheckError() && Log_1.Log.Error("InstanceDungeon", 18, "切换DataLayer失败", [
                        "unloads", r.join()
                    ], ["newLoads", t.join()])
                }, this.OPt.TransitionOption?.SequencePath, this.OPt.TransitionOption
                ?.SeqMarkBeforeModifyMat, this.OPt.MaterialDataForLoadedLayers, this.OPt
                .MaterialDataForUnloadLayers), this.FinishExecute(!0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 18,
            "执行行为LevelFlowSwitchDataLayers失败，参数错误")
    }
}
exports.LevelFlowSwitchDataLayers = LevelFlowSwitchDataLayers;
//# sourceMappingURL=LevelFlowSwitchDataLayers.js.map
