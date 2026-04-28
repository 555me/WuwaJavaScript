"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    FlowController_1 = require("../Module/Plot/Flow/FlowController");
class TsSeqAnimNotifyPlayPlot extends UE.KuroAnimNotify {
    constructor() {
        super(...arguments), this.PlotName = void 0
    }
    Constructor() {}
    GetNotifyName() {
        return "播客户端剧情"
    }
    K2_Notify(o, t) {
        var e, l, r = o?.GetOwner();
        return !!r && !(2 === (r = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(r.GetWorld())) || 4 === r || (this.PlotName ? (r = this.PlotName.split(",")) && 3 === r.length ? (e = r[0], l = r[1], r = r[2], e && l && r ? (FlowController_1.FlowController.StartFlowForView(e, Number(l), Number(r), {
            AudioAttachActor: o.GetOwner()
        }, !1), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "TsSeqAnimNotifyPlayPlot 不存在的播放信息", ["this.PlotName", e], ["this.PlotId", l], ["this.StateId", r]), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "TsSeqAnimNotifyPlayPlot PlotArray数量不对"), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45, "TsSeqAnimNotifyPlayPlot 不存在的PlotName播放信息"), 1)))
    }
}
exports.default = TsSeqAnimNotifyPlayPlot;
//# sourceMappingURL=TsSeqAnimNotifyPlayPlot.js.map