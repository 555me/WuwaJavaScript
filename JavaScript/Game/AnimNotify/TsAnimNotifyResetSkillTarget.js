"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyResetSkillTarget extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.技能目标配置 = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        var e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && !!(e = e.CharacterActorComponent.Entity.GetComponent(45)) && (e.LockOnTargetAndSetShow(this.技能目标配置), !0)
    }
    GetNotifyName()
    {

        return "重置技能目标"
    }
}
exports.default = TsAnimNotifyResetSkillTarget;
//# sourceMappingURL=TsAnimNotifyResetSkillTarget.js.map
