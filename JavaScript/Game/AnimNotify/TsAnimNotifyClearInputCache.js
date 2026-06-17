"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyClearInputCache extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.InputAction = 0;
        this.InputState = 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (e = e.CharacterActorComponent.Entity.GetComponent(69)) && e.ClearInputCache(this.InputAction; this.InputState), !0
    }
    GetNotifyName()
    {

        return "清除角色所有输入缓存"
    }
}
exports.default = TsAnimNotifyClearInputCache;
//# sourceMappingURL=TsAnimNotifyClearInputCache.js.map
