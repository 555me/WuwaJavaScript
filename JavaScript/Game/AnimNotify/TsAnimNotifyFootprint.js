"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyFootprint extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.IsLeftFoot = !1
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(t, e)
    {

        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.GetEntityNoBlueprint()?.GetComponent(64)) && (t.TriggerFootprint(this.IsLeftFoot), !0)
    }
    GetNotifyName()
    {

        return "脚印特效"
    }
}
exports.default = TsAnimNotifyFootprint;
//# sourceMappingURL=TsAnimNotifyFootprint.js.map
