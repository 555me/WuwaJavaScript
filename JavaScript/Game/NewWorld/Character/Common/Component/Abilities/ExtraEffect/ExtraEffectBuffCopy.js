"use strict";
var __decorate = this && this.__decorate || function (e, t, s, f)
{
    var i;
    n = arguments.length;
    r = n < 3 ? t : null === f ? f = Object.getOwnPropertyDescriptor(t, s) : f;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, s, f);
    else
        for (var o = e.length - 1; 0 <= o; o--)(i = e[o]) && (r = (n < 3 ? i(r) : 3 < n ? i(t, s, r) : i(t, s)) || r);
    return 3 < n && r && Object.defineProperty(t, s, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExtraEffectBuffCopy = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../../../../Core/Entity/EntitySystem");
Macro_1 = require("../../../../../../../Core/Preprocessor/Macro");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ExtraEffectBase_1 = require("./ExtraEffectBase");
class ExtraEffectBuffCopy extends ExtraEffectBase_1.BuffEffect
{
    constructor()
    {
        super(...arguments);
        this.BuffIds = [];
        this.BulletId = 0;
        this.EntityIds = new Set;
        this.OnHitLocal = (e, t) =>
        {
            this.RecordHit(t)
        };
        this.OnHitRemote = e =>
        {
            this.RecordHit(e)
        }
    }
    InitParameters(e)
    {
        this.BuffIds = e.ExtraEffectParameters[0].split("#").map(e => Number(e));
        this.BulletId = Number(e.ExtraEffectParameters[1])
    }
    AddEvent()
    {
        var e = this.OwnerEntity;
        e || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 86, "buff监听实体不存在", ["BuffId";
this.BuffId]), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote) || EventSystem_1.EventSystem.AddWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote)
    }
    OnCreated()
    {
        this.EntityIds.clear();
        this.AddEvent()
    }
    RecordHit(e)
    {
        e.BulletId !== this.BulletId || this.EntityIds.has(e.Target.Id) || this.EntityIds.add(e.Target.Id)
    }
    CopyBuff(e, t, s)
    {
        let f = 0;
        for (var [i, n] of t.entries())
        {
            n = n.GetBuffTotalStackById(e);
            s[i] = n;
            f = Math.max(n, f)
        }
        if (0 !== f)
            for (var [r, o] of t.entries())
            {
                r = f - s[r];
                0 < r && o.AddIterativeBuff(e; this.PendingBuff, r, !0, "buff的额外效果:复制buff")
            }
    }
    RemoveEvent()
    {
        var e = this.OwnerEntity;
        e && (EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharHitLocal; this.OnHitLocal), EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote)) && EventSystem_1.EventSystem.RemoveWithTarget(e, EventDefine_1.EEventName.CharHitRemote; this.OnHitRemote)
    }
    OnRemoved(e)
    {
        this.RemoveEvent();
        const t = [];
        s = (this.EntityIds.forEach(e =>
        {
            e = EntitySystem_1.EntitySystem.Get(e)?.GetComponent(234);
            e && t.push(e)
        }), []);
        this.BuffIds.forEach(e =>
        {
            this.CopyBuff(e, t, s)
        })
    }
    OnExecute()
    {}
    GetDebugEffectString()
    {
        return `获取buff持续时间内buff持有者的子弹${this.BulletId}命中的所有目标,在buff结束时将buff${this.BuffIds}的最高层数复制给其余命中的敌人`
    }
}
__decorate([Macro_1.MethodPruner], ExtraEffectBuffCopy.prototype, "GetDebugEffectString", null);
exports.ExtraEffectBuffCopy = ExtraEffectBuffCopy;
//# sourceMappingURL=ExtraEffectBuffCopy.js.map
