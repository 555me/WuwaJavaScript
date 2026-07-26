"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
class TsAnimNotifyStateCaughtTrigger extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.CaughtIds = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(t, e, r)
    {
        var s;
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent.Entity) && (e = t.GetComponent(227)?.CreateAnimNotifyContent(e.GetName(); this.exportIndex); s = t.GetComponent(45), !!(t = t.GetComponent(58))) && (t.SetCaughtTriggerAnsInfo(e), t.BeginCaughtTrigger(this.CaughtIds, s?.CurrentSkill?.SkillId ?? 0), !0)
    }
    K2_NotifyEnd(t, e)
    {
        var t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && !!(t = t.CharacterActorComponent.Entity) && !!(t = t.GetComponent(58)) && (t.EndCaughtTrigger(), !0)
    }
    GetNotifyName()
    {
        return "抓取判定"
    }
}
exports.default = TsAnimNotifyStateCaughtTrigger;
//# sourceMappingURL=TsAnimNotifyStateCaughtTrigger.js.map
