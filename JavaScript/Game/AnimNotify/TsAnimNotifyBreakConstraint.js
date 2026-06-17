"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyBreakConstraint extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.分离骨骼名 = void 0;
        this.Impulse = new UE.Vector(0, 0, 0);
        this.HitLocation = new UE.Vector(0, 0, 0)
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        return e.GetOwner() instanceof TsBaseCharacter_1.default && e.BreakConstraint(this.Impulse; this.HitLocation; this.分离骨骼名), !0
    }
    GetNotifyName()
    {

        return "分离骨骼网格体"
    }
}
exports.default = TsAnimNotifyBreakConstraint;
//# sourceMappingURL=TsAnimNotifyBreakConstraint.js.map
