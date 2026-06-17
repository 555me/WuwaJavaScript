"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const UE = require("ue");
GameplayCueController_1 = require("../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController");
entityCueMap = new Map;
class TsAnimNotifyStateAddGameplayCue extends UE.KuroAnimNotifyState
{

    constructor()
    {

        super(...arguments);
        this.Buff特效Id列表 = void 0
    }
    Constructor()
    {}
    K2_NotifyBegin(e, t, r)
    {

        e = e.GetOwner()?.CharacterActorComponent;
        if (!e?.Valid) return !1;
        var e = e.Entity;
        o = e?.GetComponent(23);
        if (!o) return !1;
        if (this.Buff特效Id列表)
        {

            let t = entityCueMap.get(e.Id);
            t || (t = [], entityCueMap.set(e.Id, t));
            for (let e = 0; e < this.Buff特效Id列表.Num(); e++)
            {

                var i = this.Buff特效Id列表.Get(e);
                i = o.AddCue(Number(i));
                i !== GameplayCueController_1.INVALID_CUE_HANDLE && t.push(i)
            }
        }
        return !0
    }
    K2_NotifyEnd(e, t)
    {

        e = e.GetOwner()?.CharacterActorComponent;
        if (!e?.Valid) return !1;
        var e = e.Entity;
        r = e?.GetComponent(23);
        if (!r) return !1;
        var o = entityCueMap.get(e.Id);
        if (o)
        {

            for (const i of o) r?.RemoveCueByHandle(i);
            entityCueMap.delete(e.Id)
        }
        return !0
    }
    GetNotifyName()
    {

        return "播放Buff特效"
    }
}
exports.default = TsAnimNotifyStateAddGameplayCue;
//# sourceMappingURL=TsAnimNotifyStateAddGameplayCue.js.map
