"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyRoleFinishInteract extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.Type = 3
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        e = e.GetOwner();
        if (e instanceof TsBaseCharacter_1.default)
        {

            var t = e.CharacterActorComponent.Entity.GetComponent(31);
            if (t) switch (this.Type)
            {

                case 2:
                    t.EndCatapult();
                    break;
                case 1:
                    t.EndBounce()
            }
        }
        return !0
    }
    GetNotifyName()
    {

        return "设置角色交互"
    }
}
exports.default = TsAnimNotifyRoleFinishInteract;
//# sourceMappingURL=TsAnimNotifyRoleFinishInteract.js.map
