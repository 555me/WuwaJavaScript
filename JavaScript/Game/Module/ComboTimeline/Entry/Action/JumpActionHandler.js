"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.JumpActionHandler = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ActionEntryHandlerBase_1 = require("./ActionEntryHandlerBase");
class JumpActionHandler extends ActionEntryHandlerBase_1.ActionEntryHandlerBase
{
    constructor()
    {
        super(...arguments);
        this.ActionType = "Jump";
        this.BAy = e =>
        {
            var t = this.Context;
            t && this.IsMainControl(e) && (e = t.Emit(
            {
                Type: "Action",
                ActionType: "Jump",
                ActionParam: 0
            }), Log_1.Log.CheckInfo()) && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Recording] 记录跳跃", ["Frame", e])
        }
    }
    OnStartCapture()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharJump; this.BAy)
    }
    OnStopCapture()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharJump; this.BAy)
    }
    Apply(e, t)
    {
        var n = t.GetMainControlEntity()?.CheckGetComponent(196);
        if (!n) return !1;
        const o = t.GetMainControlEntityId();
        let r = !1;
        var i = e =>
        {
            e === o && (r = !0)
        };
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharJump, i), n.JumpPress(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharJump, i), r && Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 复现跳跃", ["回放帧";
t.GetCurrentFrame()]), r
    }
    Describe(e)
    {
        return "跳跃"
    }
}
exports.JumpActionHandler = JumpActionHandler;
//# sourceMappingURL=JumpActionHandler.js.map
