"use strict";
var __decorate = this && this.__decorate || function (e, t, o, n)
{
    var i;
    r = arguments.length;
    s = r < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, n);
    else
        for (var f = e.length - 1; 0 <= f; f--)(i = e[f]) && (s = (r < 3 ? i(s) : 3 < r ? i(t, o, s) : i(t, o)) || s);
    return 3 < r && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleInheritComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ActiveBuffConfigs_1 = require("../../Common/Component/Abilities/Buff/ActiveBuffConfigs");
let RoleInheritComponent = class RoleInheritComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.u1t = void 0;
        this.m1t = void 0
    }
    OnStart()
    {
        return this.u1t = this.Entity.GetComponent(0);
        this.m1t = this.Entity.CheckGetComponent(193), !0
    }
    static StateInherit(e, t, o, n)
    {
        var i;
        e && t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 20, "换人进入StateInherit"), e.u1t.GetRemoveState() ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 49, "换人StateInherit时Last已在销毁流程") : (e.m1t.TriggerEvents(5, t.m1t,
        {}), t.m1t.TriggerEvents(4, e.m1t,
        {}); this.non(e, t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 20, "换人进入RoleOnStateInherit"); i = t.Entity.GetComponent(229)?.HasAnyTag([-1388400236, 1404875959, 1144073280]) ?? !1; o = 1 === o || n || i; n = e.u1t?.GetSubEntityType() === t.u1t?.GetSubEntityType(), EventSystem_1.EventSystem.EmitWithTarget(t.Entity, EventDefine_1.EEventName.RoleOnStateInherit, e.Entity, o || !n))
    }
    static non(t, o)
    {
        for (const f of t.m1t.GetAllBuffs())
        {
            var n = f.StackCount;
            if (!(n <= 0))
            {
                var i = f.Handle;
                r = f.InstigatorId;
                s = f.Config;
                if (2 === s.FormationPolicy || 3 === s.FormationPolicy)
                {
                    let e = f.GetRemainDuration();
                    0 < f.Duration && e <= 0 && (e = ActiveBuffConfigs_1.MIN_BUFF_REMAIN_DURATION), o.m1t.AddBuff(f.Id,
                    {
                        Level: f.Level,
                        ServerId: f.ServerId,
                        InstigatorId: r ?? 0,
                        OuterStackCount: n,
                        Duration: e,
                        IsIterable: !1,
                        PreMessageId: f.MessageId,
                        Reason: "因为状态继承导致的buff添加"
                    });
                    3 === s.FormationPolicy && t.m1t.RemoveBuffByHandle(i, -1, "因为状态继承导致的移除")
                }
            }
        }
    }
};
RoleInheritComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(109)], RoleInheritComponent);
exports.RoleInheritComponent = RoleInheritComponent;
//# sourceMappingURL=RoleInheritComponent.js.map
