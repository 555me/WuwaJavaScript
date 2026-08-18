"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
SkillUtils_1 = require("../NewWorld/Character/Common/Component/Skill/SkillUtils");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateTimeStopRequest extends TsAnimNotifyStateBase_1.default
{
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, s)
    {
        e = e?.GetOwner();
        return this.bRestartWithReplay = !0, e instanceof TsBaseCharacter_1.default && (SkillUtils_1.SkillUtils.BeginTimeStopRequest(e.EntityId, s), !0)
    }
    K2_NotifyEnd(e, t)
    {
        e = e?.GetOwner();
        return e instanceof TsBaseCharacter_1.default && (SkillUtils_1.SkillUtils.EndTimeStopRequest(e.EntityId), !0)
    }
    GetNotifyName()
    {
        return "副本计时和所有战斗单位buff、技能冷却冻结"
    }
}
exports.default = TsAnimNotifyStateTimeStopRequest;
//# sourceMappingURL=TsAnimNotifyStateTimeStopRequest.js.map
