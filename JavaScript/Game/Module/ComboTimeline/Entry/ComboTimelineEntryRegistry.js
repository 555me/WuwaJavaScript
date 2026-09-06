"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.registerDefaultEntryHandlers = exports.ComboTimelineEntryRegistry = void 0;
const ActionEntryHandler_1 = require("./ActionEntryHandler");
InputEntryHandler_1 = require("./InputEntryHandler");
class ComboTimelineEntryRegistry
{
    static Register(e)
    {
        this.vYo.set(e.Type, e)
    }
    static Get(e)
    {
        return this.vYo.get(e)
    }
    static GetAll()
    {
        return this.vYo.values()
    }
}(exports.ComboTimelineEntryRegistry = ComboTimelineEntryRegistry).vYo = new Map;
let defaultsRegistered = !1;

function registerDefaultEntryHandlers()
{
    defaultsRegistered || (defaultsRegistered = !0, ComboTimelineEntryRegistry.Register(new InputEntryHandler_1.InputEntryHandler), ComboTimelineEntryRegistry.Register(new ActionEntryHandler_1.ActionEntryHandler))
}
exports.registerDefaultEntryHandlers = registerDefaultEntryHandlers;
//# sourceMappingURL=ComboTimelineEntryRegistry.js.map
