"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoMainControlRole = void 0;
const WuWaGoRole_1 = require("./WuWaGoRole");
class WuWaGoMainControlRole extends WuWaGoRole_1.WuWaGoRole
{
    constructor(o, e)
    {
        super("AircraftSoldiers", o, e);
        this.Actionable = !0;
        this.MoveAbility = !0;
        this.IsAcceptingInput = !1;
        this.DeathCount = 0
    }
}
exports.WuWaGoMainControlRole = WuWaGoMainControlRole;
//# sourceMappingURL=WuWaGoMainControlRole.js.map
