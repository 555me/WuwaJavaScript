"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const GameplayCueController_1 = require("../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
entityCueMap = new Map;
class TsAnimNotifyStateAddGameplayCue extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Buff特效Id列表 = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    K2_NotifyBegin(e, t, r)
    {
        e = e.GetOwner()?.CharacterActorComponent;
        if (!e?.Valid) return !1;
        var e = e.Entity;
        i = e?.GetComponent(23);
        if (!i) return !1;
        if (this.Buff特效Id列表)
        {
            let t = entityCueMap.get(e.Id);
            t || (t = [], entityCueMap.set(e.Id, t));
            for (let e = 0; e < this.Buff特效Id列表.Num(); e++)
            {
                var a = this.Buff特效Id列表.Get(e);
                a = i.AddCue(Number(a));
                a !== GameplayCueController_1.INVALID_CUE_HANDLE && t.push(a)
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
        var i = entityCueMap.get(e.Id);
        if (i)
        {
            for (const a of i) r?.RemoveCueByHandle(a);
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
