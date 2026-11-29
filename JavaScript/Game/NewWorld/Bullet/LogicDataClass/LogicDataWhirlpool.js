"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const LogicDataBase_1 = require("./LogicDataBase");
class LogicDataWhirlpool extends LogicDataBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MoveTime = 0;
        this.WeightLimit = 0;
        this.VelocityCurve = 0;
        this.VelocityCurveAsset = void 0;
        this.TagNeed = void 0;
        this.AttackerSocketName = void 0;
        this.CancelByHit = !1;
        this.ChainEffect = void 0;
        this.ArcHeight = 15
    }
    Constructor()
    {
        super.Constructor()
    }
}
exports.default = LogicDataWhirlpool;
//# sourceMappingURL=LogicDataWhirlpool.js.map
