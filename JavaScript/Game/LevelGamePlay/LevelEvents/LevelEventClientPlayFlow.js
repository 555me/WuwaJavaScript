"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventClientPlayFlow = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    FlowController_1 = require("../../Module/Plot/Flow/FlowController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventClientPlayFlow extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.LOm = void 0, this.SXd = void 0, this.hWe = e => {
            this.LOm && void 0 !== this.SXd ? e.FlowIncId === this.SXd && e.FlowListName === this.LOm
                .FlowListName && e.StateId === this.LOm.StateId && e.FlowId === this.LOm.FlowId && (
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd, this.hWe),
                    this.FinishExecute(!0)) : this.FinishExecute(!0)
        }
    }
    ExecuteNew(e, t) {
        this.LOm = e, this.LOm ? 5 === t.Type ? t.IsClientTrigger ? this.IsAsync ? (FlowController_1
                .FlowController.StartFlow(this.LOm.FlowListName, this.LOm.FlowId, this.LOm.StateId, t), this
                .FinishExecute(!0)) : (this.SXd = FlowController_1.FlowController.StartFlow(this.LOm
                .FlowListName, this.LOm.FlowId, this.LOm.StateId, t), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.PlotNetworkEnd, this.hWe)) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("LevelEvent", 7, "非客户端触发器触发了客户端剧情(不播放)，请检查配置", ["Params", e], ["Context", t]), this
                .FinishExecute(!0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7,
                "ClientPlayFlow 没有支持的类型 " + t.Type, ["Params", e], ["Context", t]), this.FinishExecute(!0)) :
            this.FinishExecute(!0)
    }
    OnReset() {
        this.LOm = void 0, this.SXd = void 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
            .PlotNetworkEnd, this.hWe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .PlotNetworkEnd, this.hWe)
    }
}
exports.LevelEventClientPlayFlow = LevelEventClientPlayFlow;
//# sourceMappingURL=LevelEventClientPlayFlow.js.map
