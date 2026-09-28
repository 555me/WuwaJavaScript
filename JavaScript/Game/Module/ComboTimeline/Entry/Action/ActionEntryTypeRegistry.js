"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.registerDefaultActionHandlers = exports.ActionEntryTypeRegistry = void 0;
const JumpActionHandler_1 = require("./JumpActionHandler");
SkillActionHandler_1 = require("./SkillActionHandler");
SwitchRoleActionHandler_1 = require("./SwitchRoleActionHandler");
class ActionEntryTypeRegistry
{
    static Register(e)
    {
        this.vYo.set(e.ActionType, e)
    }
    static Get(e)
    {
        return this.vYo.get(e)
    }
    static GetAll()
    {
        return this.vYo.values()
    }
}(exports.ActionEntryTypeRegistry = ActionEntryTypeRegistry).vYo = new Map;
let defaultsRegistered = !1;

function registerDefaultActionHandlers()
{
    defaultsRegistered || (defaultsRegistered = !0, ActionEntryTypeRegistry.Register(new SkillActionHandler_1.SkillActionHandler), ActionEntryTypeRegistry.Register(new JumpActionHandler_1.JumpActionHandler), ActionEntryTypeRegistry.Register(new SwitchRoleActionHandler_1.SwitchRoleActionHandler))
}
exports.registerDefaultActionHandlers = registerDefaultActionHandlers;
//# sourceMappingURL=ActionEntryTypeRegistry.js.map
