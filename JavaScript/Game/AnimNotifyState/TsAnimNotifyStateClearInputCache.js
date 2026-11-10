"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateClearInputCache extends TsAnimNotifyStateBase_1.default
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
    K2_NotifyEnd(t, e)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t = t.CharacterActorComponent.Entity.GetComponent(71)) && t.ClearInputCache(this.InputAction; this.InputState), !0
    }
}
exports.default = TsAnimNotifyStateClearInputCache;
//# sourceMappingURL=TsAnimNotifyStateClearInputCache.js.map
