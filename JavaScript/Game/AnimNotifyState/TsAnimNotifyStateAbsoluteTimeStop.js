"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SkillUtils_1 = require("../NewWorld/Character/Common/Component/Skill/SkillUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateAbsoluteTimeStop extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.副本计时停止 = !1;
        this.角色战斗机制停止 = !0;
        this.怪物战斗机制停止 = !0;
        this.是否冻结移动效果 = !0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, s)
    {
        t = t.GetOwner();
        return this.bRestartWithReplay = !0, t instanceof TsBaseCharacter_1.default && (SkillUtils_1.SkillUtils.BeginAbsoluteTimeStop(t.EntityId, s; this.是否冻结移动效果), !0)
    }
    K2_NotifyEnd(t, e)
    {
        t = t?.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (SkillUtils_1.SkillUtils.EndAbsoluteTimeStop(t.EntityId), !0)
    }
    GetNotifyName()
    {
        return "动画和子弹冻结"
    }
}
exports.default = TsAnimNotifyStateAbsoluteTimeStop;
//# sourceMappingURL=TsAnimNotifyStateAbsoluteTimeStop.js.map
