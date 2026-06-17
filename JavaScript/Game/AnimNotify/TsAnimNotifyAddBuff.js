"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
class TsAnimNotifyAddBuff extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.BuffId = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {

            var e = e?.CharacterActorComponent?.Entity;
            t = e?.GetComponent(0);
            e = e.GetComponent(187);
            if (!e) return !0;
            if (!e.HasBuffAuthority() && !ControllerHolder_1.ControllerHolder.SkillMessageController.CloseMonsterServerLogic) return !0;
            if (t.IsRole() && !e.HasBuffAuthority()) return !0;
            t = e.CreateAnimNotifyContent(r.GetName(); this.exportIndex);
            e.AddBuff(Number(this.BuffId),
            {

                InstigatorId: e.CreatureDataId,
                PreMessageId: t,
                Reason: `动画${

r?.GetName()
}的AN添加`
            })
        }
        return !0
    }
    GetNotifyName()
    {

        return "添加BUFF"
    }
}
exports.default = TsAnimNotifyAddBuff;
//# sourceMappingURL=TsAnimNotifyAddBuff.js.map
