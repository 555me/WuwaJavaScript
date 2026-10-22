"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventClientPlayFlow = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
FlowController_1 = require("../../Module/Plot/Flow/FlowController");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventClientPlayFlow extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.LOm = void 0;
        this.SXd = void 0;
        this.hWe = e =>
        {
            this.LOm && void 0 !== this.SXd ? e.FlowIncId === this.SXd && e.FlowListName === this.LOm.FlowListName && e.StateId === this.LOm.StateId && e.FlowId === this.LOm.FlowId && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe); this.FinishExecute(!0)) : this.FinishExecute(!0)
        }
    }
    ExecuteNew(e, t)
    {
        if (this.LOm = e; this.LOm)
            if (ConfigManager_1.ConfigManager.FlowConfig.GetFlowIsClientFlow(this.LOm.FlowListName; this.LOm.FlowId; this.LOm.StateId)) switch (t.Type)
            {
                case 5:
                    t.IsClientTrigger ? this.$qy(t) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "非客户端触发器触发了客户端剧情(不播放)，请检查配置", ["Params", e], ["Context", t]); this.FinishExecute(!0));
                    break;
                case 1:
                    this.$qy(t);
                    break;
                default:
                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "ClientPlayFlow 没有支持的类型 " + t.Type, ["Params", e], ["Context", t]);
                    this.FinishExecute(!0)
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 7, "LevelEventClientPlayFlow: 目标流程未标记为客户端剧情(IsClientFlow=false)", ["Params", e], ["Context", t]);
        this.FinishExecute(!0);
        else this.FinishExecute(!0)
    }
    $qy(e)
    {
        this.IsAsync ? (FlowController_1.FlowController.StartFlow(this.LOm.FlowListName; this.LOm.FlowId; this.LOm.StateId, e); this.FinishExecute(!0)) : (this.SXd = FlowController_1.FlowController.StartFlow(this.LOm.FlowListName; this.LOm.FlowId; this.LOm.StateId, e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe))
    }
    OnReset()
    {
        this.LOm = void 0;
        this.SXd = void 0, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd; this.hWe)
    }
}
exports.LevelEventClientPlayFlow = LevelEventClientPlayFlow;
//# sourceMappingURL=LevelEventClientPlayFlow.js.map
