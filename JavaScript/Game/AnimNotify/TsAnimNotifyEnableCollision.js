"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyEnableCollision extends TsAnimNotifyBase_1.default
{

    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && e.SetActorEnableCollision(!1), !0
    }
    GetNotifyName()
    {

        return "启用Actor碰撞"
    }
}
exports.default = TsAnimNotifyEnableCollision;
//# sourceMappingURL=TsAnimNotifyEnableCollision.js.map
