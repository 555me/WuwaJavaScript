"use strict";
var __decorate = this && this.__decorate || function (e, t, o, i)
{
    var r;
    n = arguments.length;
    s = n < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, o, i);
    else
        for (var l = e.length - 1; 0 <= l; l--)(r = e[l]) && (s = (n < 3 ? r(s) : 3 < n ? r(t, o, s) : r(t, o)) || s);
    return 3 < n && s && Object.defineProperty(t, o, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemElementalDetectableComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
WoodenBoxProliferateHelper_1 = require("../../WoodenBoxProliferateHelper");
BaseElementalDetectableComponent_1 = require("./BaseElementalDetectableComponent");
let SceneItemElementalDetectableComponent = class SceneItemElementalDetectableComponent extends BaseElementalDetectableComponent_1.BaseElementalDetectableComponent
{
    constructor()
    {
        super(...arguments);
        this.WUy = !1;
        this.zNy = 0;
        this.K9y = 0;
        this.Q9y = void 0;
        this.OcS = !1;
        this.YVy = void 0;
        this.zVy = new Map;
        this.JVy = new Map;
        this.ZVy = () =>
        {
            this.e5y()
        };
        this.qcS = () =>
        {
            var e, t, o;
            i = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetParamsConfig(this.Entity);
            i && (e = i.Params, !0 === this.Entity.GetComponent(216)?.ContainsTagByName(e.ProliferatedState)) && (this.OcS = !0; t = this.Entity.GetComponent(222)?.GetReferenceActor(i.ReferenceActorKey), (o = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.ResolvePlantLauncher(t)) ? WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.Restore(o, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 未取到增生效果 BP Actor", ["EntityId";
this.Entity.Id], ["ReferenceActorKey", i.ReferenceActorKey], ["class", WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetActorClassName(t)]))
        };
        this.Kla = () =>
        {
            this.Q9y || this.K9y <= 0 || (ControllerHolder_1.ControllerHolder.ElementalCasketController.StartImmuneFieldReaction(this.Entity.Id); this.Q9y = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.Entity.Id);
                this.Q9y = void 0
            }; this.K9y))
        }
    }
    OnStart()
    {
        return this.FcS(), !0
    }
    OnInitByConfig(e)
    {
        var t;
        if (super.OnInitByConfig(e), "TransportBox" === e.Range.Type) return (t = this.Entity.GetComponent(379)) ? (this.YVy = t, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnDynamicDetectableActorsChanged; this.ZVy), void this.e5y()) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 配置为运输箱范围但实体未挂 PathDrivenActorSpawnerComponent", ["EntityId";
this.Entity.Id]));
        "关卡.Common.匣子元素.水" === e.MatchConfig.Type && (t = e.MatchConfig; this.WUy = !t.CanStagnate; this.zNy = t.StagnationActorConfig?.SeqRefEntity ?? 0, 0 < (e = t.StagnationImmuneDurationAfterHit ?? 0)) && (this.K9y = e * MathUtils_1.MathUtils.SecondToMillisecond, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla))
    }
    IsImmuneTimeStop()
    {
        return this.WUy
    }
    GetAffectPbDataId()
    {
        return this.zNy
    }
    GetDynamicActorSource()
    {
        return this.YVy
    }
    ResolveActorsByShapes(e)
    {
        var t = [];
        for (const i of e)
        {
            var o = this.JVy.get(i);
            o?.IsValid() && t.push(o)
        }
        return t
    }
    e5y()
    {
        var e = this.YVy;
        if (e)
        {
            var t, o;
            e = e.GetDetectableActors();
            i = new Set(e);
            for ([t, o] of this.zVy) i.has(t) || this.t5y(t, o);
            for (const r of e) r?.IsValid() && !this.zVy.has(r) && this.i5y(r)
        }
    }
    i5y(e)
    {
        var t = e.GetComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass());
        t?.IsValid() ? (this.zVy.set(e, t); this.JVy.set(t, e), ControllerHolder_1.ControllerHolder.ElementalCasketController.AddDetectableShape(this.Entity.Id, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 动态箱子 actor 缺少预挂 KuroFastCollisionShapeComponent", ["EntityId";
this.Entity.Id])
    }
    t5y(e, t)
    {
        ControllerHolder_1.ControllerHolder.ElementalCasketController.RemoveDetectableShape(this.Entity.Id, t);
        this.zVy.delete(e);
        this.JVy.delete(t)
    }
    HasWoodenBoxProliferated()
    {
        return this.OcS
    }
    MarkWoodenBoxProliferated()
    {
        this.OcS = !0
    }
    FcS()
    {
        WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetParamsConfig(this.Entity) && EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.qcS)
    }
    OnEnd()
    {
        if (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.qcS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.qcS); this.Q9y && (this.Q9y.Remove(); this.Q9y = void 0), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla); this.YVy)
        {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnDynamicDetectableActorsChanged; this.ZVy);
            for (var [e, t] of this.zVy) this.t5y(e, t);
            this.YVy = void 0
        }
        return super.OnEnd()
    }
    OnClear()
    {
        return this.YVy = void 0;
        this.zVy.clear();
        this.JVy.clear(), super.OnClear()
    }
};
SceneItemElementalDetectableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(385)], SceneItemElementalDetectableComponent);
exports.SceneItemElementalDetectableComponent = SceneItemElementalDetectableComponent;
//# sourceMappingURL=SceneItemElementalDetectableComponent.js.map
