"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SwitchRoleActionHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
CooperationController_1 = require("../../../Battle/Cooperation/CooperationController");
ActionEntryHandlerBase_1 = require("./ActionEntryHandlerBase");
class SwitchRoleActionHandler extends ActionEntryHandlerBase_1.ActionEntryHandlerBase
{
    constructor()
    {
        super(...arguments);
        this.ActionType = "SwitchRole";
        this.xie = (e, t) =>
        {
            var o = this.Context;
            o && void 0 !== (e = e?.Entity?.GetComponent(0)?.GetCreatureDataId()) && (o = o.Emit(
            {
                Type: "Action",
                ActionType: "SwitchRole",
                ActionParam: e
            }), Log_1.Log.CheckInfo()) && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Recording] 记录换人", ["Frame", o], ["CreatureDataId", e])
        }
    }
    OnStartCapture()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    OnStopCapture()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie)
    }
    Apply(e, t)
    {
        var e = e.ActionParam;
        o = t.GetMainControlEntity();
        r = o?.CheckGetComponent(0)?.GetCreatureDataId();
        if (r !== e)
        {
            r = o?.GetComponent(225)?.TagContainer;
            o = 2014048239;
            r?.UpdateExactTag(2, o, 1);
            try
            {
                CooperationController_1.CooperationController.TryCooperate(e)
            }
            finally
            {
                r?.UpdateExactTag(2, o, -1)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 复现换人(强制演示QTE)", ["CreatureDataId", e], ["回放帧";
t.GetCurrentFrame()])
        }
        return !0
    }
    Describe(e)
    {
        return `换人(CreatureDataId=${e.ActionParam})`
    }
}
exports.SwitchRoleActionHandler = SwitchRoleActionHandler;
//# sourceMappingURL=SwitchRoleActionHandler.js.map
