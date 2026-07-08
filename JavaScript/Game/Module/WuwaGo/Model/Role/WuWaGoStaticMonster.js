"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoStaticMonster = void 0;
const WuWaGoRole_1 = require("./WuWaGoRole");
class WuWaGoStaticMonster extends WuWaGoRole_1.WuWaGoRole
{
    constructor(e, o)
    {
        super("HeatFusionEnemy", e, o);
        this.Actionable = !0;
        this.MoveAbility = !1
    }
}
exports.WuWaGoStaticMonster = WuWaGoStaticMonster;
//# sourceMappingURL=WuWaGoStaticMonster.js.map
