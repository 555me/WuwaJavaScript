"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActionEntryHandler = void 0;
const ActionEntryTypeRegistry_1 = require("./Action/ActionEntryTypeRegistry");
class ActionEntryHandler
{
    constructor()
    {
        this.Type = "Action", (0, ActionEntryTypeRegistry_1.registerDefaultActionHandlers)()
    }
    StartCapture(t)
    {
        for (const r of ActionEntryTypeRegistry_1.ActionEntryTypeRegistry.GetAll()) r.StartCapture(t)
    }
    StopCapture()
    {
        for (const t of ActionEntryTypeRegistry_1.ActionEntryTypeRegistry.GetAll()) t.StopCapture()
    }
    Apply(t, r)
    {
        return ActionEntryTypeRegistry_1.ActionEntryTypeRegistry.Get(t.ActionType)?.Apply(t, r) ?? !0
    }
    Describe(t)
    {
        return ActionEntryTypeRegistry_1.ActionEntryTypeRegistry.Get(t.ActionType)?.Describe(t) ?? `未知操作(ActionType=${t.ActionType})`
    }
}
exports.ActionEntryHandler = ActionEntryHandler;
//# sourceMappingURL=ActionEntryHandler.js.map
