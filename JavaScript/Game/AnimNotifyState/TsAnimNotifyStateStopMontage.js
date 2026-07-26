"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
QUIT_BLEND_TIME = .1;
class TsAnimNotifyStateStopMontage extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyTick(t, e, s)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent?.Entity) && (t.GetComponent(193)?.HasMoveInput && (t = t.GetComponent(192)) && t.MainAnimInstance.Montage_Stop(QUIT_BLEND_TIME), !0)
    }
}
exports.default = TsAnimNotifyStateStopMontage;
//# sourceMappingURL=TsAnimNotifyStateStopMontage.js.map
