"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyChangeSlot extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.ComponentName = void 0;
        this.SwitchToSlotName = void 0;
        this.SlotTransform = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return !1;
        var r = e.CharacterActorComponent;
        if (!r) return !1;
        var s = r.SkeletalMesh?.GetNumChildrenComponents();
        for (let e = 0; e < s; e++)
        {

            var i = r.SkeletalMesh?.GetChildComponent(e);
            if (i && i.GetName() === this.ComponentName && i instanceof UE.SkeletalMeshComponent)
            {

                i.K2_AttachToComponent(r.SkeletalMesh; this.SwitchToSlotName, 0, 0, 0, !0);
                this.SlotTransform && i.K2_SetRelativeTransform(this.SlotTransform, !1, void 0, !0);
                break
            }
        }
        return !0
    }
    GetNotifyName()
    {

        return "切换组件到指定插槽"
    }
}
exports.default = TsAnimNotifyChangeSlot;
//# sourceMappingURL=TsAnimNotifyChangeSlot.js.map
