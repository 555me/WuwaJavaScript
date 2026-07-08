"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
WuWaGoFactory_1 = require("../WuWaGoFactory");
class AnimNotifyWuWaGoAttackHit extends UE.KuroAnimNotify
{
    Constructor()
    {}
    K2_Notify(t, o)
    {
        t = t.GetOwner();
        return !!t?.IsValid() && (WuWaGoFactory_1.WuWaGoFactory.DispatchAttackHit(t), !0)
    }
}
exports.default = AnimNotifyWuWaGoAttackHit;
//# sourceMappingURL=AnimNotifyWuWaGoAttackHit.js.map
