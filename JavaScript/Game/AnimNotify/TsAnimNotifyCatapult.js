"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyCatapult extends TsAnimNotifyBase_1.default
{

    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e.CharacterActorComponent.Entity?.GetComponent(37)).StartCatapult(), !0
    }
    GetNotifyName()
    {

        return "轨迹运动"
    }
}
exports.default = TsAnimNotifyCatapult;
//# sourceMappingURL=TsAnimNotifyCatapult.js.map
