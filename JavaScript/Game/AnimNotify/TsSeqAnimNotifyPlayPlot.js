"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    Log_1 = require("../../Core/Common/Log"),
    FlowController_1 = require("../Module/Plot/Flow/FlowController");
class TsSeqAnimNotifyPlayPlot extends TsAnimNotifyBase_1.default {
    constructor() {
        super(...arguments), this.PlotName = void 0
    }
    Constructor() {
        super.Constructor()
    }
    GetNotifyName() {
        return "播客户端剧情"
    }
    K2_Notify(o, t) {
        var e, r, l = o?.GetOwner();
        return !!l && !(2 === (l = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(l.GetWorld())) || 4 ===
            l || (this.PlotName ? (l = this.PlotName.split(",")) && 3 === l.length ? (e = l[0], r = l[1],
                l = l[2], e && r && l ? (FlowController_1.FlowController.StartFlowForView(e, Number(r),
                    Number(l), {
                        AudioAttachActor: o.GetOwner()
                    }, !1), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                    "TsSeqAnimNotifyPlayPlot 不存在的播放信息", ["this.PlotName", e], ["this.PlotId", r], [
                        "this.StateId", l
                    ]), 1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 45,
                "TsSeqAnimNotifyPlayPlot PlotArray数量不对"), 1) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Plot", 45, "TsSeqAnimNotifyPlayPlot 不存在的PlotName播放信息"), 1)))
    }
}
exports.default = TsSeqAnimNotifyPlayPlot;
//# sourceMappingURL=TsSeqAnimNotifyPlayPlot.js.map
