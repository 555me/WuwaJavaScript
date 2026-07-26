"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateSetHitPriority extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.HitPriority = 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.CharacterMovement.HitPriority = this.HitPriority, !0)
    }
    K2_NotifyEnd(t, e)
    {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (t.GetEntityNoBlueprint().GetComponent(193).ResetHitPriorityAndGoThrough(), !0)
    }
    GetNotifyName()
    {
        return "（废弃别使用）设置帧状态事件期间碰撞等级"
    }
}
exports.default = TsAnimNotifyStateSetHitPriority;
//# sourceMappingURL=TsAnimNotifyStateSetHitPriority.js.map
