"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlowActionServerAction = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    FlowNetworks_1 = require("../Flow/FlowNetworks"),
    FlowActionBase_1 = require("./FlowActionBase");
class FlowActionServerAction extends FlowActionBase_1.FlowActionBase {
    constructor() {
        super(...arguments), this.X$i = !1
    }
    Execute(t, o, e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 17, "===>服务器剧情行为开始", ["", t.Name], ["actionId", t
                .ActionId
            ], ["background", o.IsBackground]), this.Context = o, this.ActionInfo = t, this.X$i = e, this
            .Context.IsServerNotify ? (o.IsBackground ? this.OnBackgroundExecute() : this.OnExecute(), this
                .X$i && this.FinishExecute(!0)) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 26,
                "非服务器触发的剧情无法使用服务器行为！"), this.FinishExecute(!0))
    }
    OnExecute() {
        this.RequestServerAction(!this.X$i)
    }
    OnBackgroundExecute() {
        this.OnExecute()
    }
    RequestServerAction(t = !1) {
        var o = this.Context?.FlowIncId,
            e = this.ActionInfo?.ActionId;
        o && e ? FlowNetworks_1.FlowNetworks.RequestAction(o, e, () => {
            t && this.FinishExecute(!0)
        }) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 79, "服务器行为请求参数异常！", ["Context", this
            .Context], ["ActionInfo", this.ActionInfo])
    }
}
exports.FlowActionServerAction = FlowActionServerAction;
//# sourceMappingURL=FlowActionServerAction.js.map
