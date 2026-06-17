"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyNpcSwitchState extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.StateName = "";
        this.NeedTransition = !1
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(t, e)
    {

        t = t.GetOwner();
        return t?.IsA(UE.TsBaseCharacter_C.StaticClass()) && "" !== this.StateName && "None" !== this.StateName && (t.CharacterActorComponent?.Entity.GetComponent(201))?.SwitchAnimState(
        {

            TargetStateName: this.StateName,
            Context: e.GetName() + ": AN",
            IsNoTransition: !this.NeedTransition
        }), !0
    }
    GetNotifyName()
    {

        return "NPC切换ABP状态"
    }
}
exports.default = TsAnimNotifyNpcSwitchState;
//# sourceMappingURL=TsAnimNotifyNpcSwitchState.js.map
