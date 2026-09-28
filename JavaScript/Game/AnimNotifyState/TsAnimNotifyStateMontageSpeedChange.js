"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateMontageSpeedChange extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.MontagePlayRate = -0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, s)
    {
        var a = e.GetOwner();
        return a instanceof TsBaseCharacter_1.default ? a.GetEntityNoBlueprint()?.GetComponent(195)?.MainAnimInstance?.Montage_SetPlayRate(void 0; this.MontagePlayRate) : e.GetAnimInstance()?.Montage_SetPlayRate(void 0; this.MontagePlayRate), !0
    }
    K2_NotifyEnd(e, t)
    {
        var s = e.GetOwner();
        return s instanceof TsBaseCharacter_1.default ? s.GetEntityNoBlueprint()?.GetComponent(195)?.MainAnimInstance?.Montage_SetPlayRate(void 0, 1) : e.GetAnimInstance()?.Montage_SetPlayRate(void 0, 1), !0
    }
    GetNotifyName()
    {
        return "配置蒙太奇播放速度变化"
    }
}
exports.default = TsAnimNotifyStateMontageSpeedChange;
//# sourceMappingURL=TsAnimNotifyStateMontageSpeedChange.js.map
