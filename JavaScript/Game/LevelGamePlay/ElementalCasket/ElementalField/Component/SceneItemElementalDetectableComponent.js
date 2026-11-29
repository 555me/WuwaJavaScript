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
        this.RFy = !1;
        this.ijy = 0;
        this.eZy = 0;
        this.tZy = void 0;
        this.HPS = !1;
        this.EKy = void 0;
        this.IKy = new Map;
        this.TKy = new Map;
        this.RKy = () =>
        {
            this.wKy()
        };
        this.jPS = () =>
        {
            var e, t, o;
            i = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetParamsConfig(this.Entity);
            i && (e = i.Params, !0 === this.Entity.GetComponent(220)?.ContainsTagByName(e.ProliferatedState)) && (this.HPS = !0; t = this.Entity.GetComponent(226)?.GetReferenceActor(i.ReferenceActorKey), (o = WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.ResolvePlantLauncher(t)) ? WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.Restore(o, e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 未取到增生效果 BP Actor", ["EntityId";
this.Entity.Id], ["ReferenceActorKey", i.ReferenceActorKey], ["class", WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetActorClassName(t)]))
        };
        this.Kla = () =>
        {
            this.tZy || this.eZy <= 0 || (ControllerHolder_1.ControllerHolder.ElementalCasketController.StartImmuneFieldReaction(this.Entity.Id); this.tZy = TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.ElementalCasketController.StopImmuneFieldReaction(this.Entity.Id);
                this.tZy = void 0
            }; this.eZy))
        }
    }
    OnStart()
    {
        return this.$PS(), !0
    }
    OnInitByConfig(e)
    {
        var t;
        if (super.OnInitByConfig(e), "TransportBox" === e.Range.Type) return (t = this.Entity.GetComponent(383)) ? (this.EKy = t, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnDynamicDetectableActorsChanged; this.RKy), void this.wKy()) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 配置为运输箱范围但实体未挂 PathDrivenActorSpawnerComponent", ["EntityId";
this.Entity.Id]));
        "关卡.Common.匣子元素.水" === e.MatchConfig.Type && (t = e.MatchConfig; this.RFy = !t.CanStagnate; this.ijy = t.StagnationActorConfig?.SeqRefEntity ?? 0, 0 < (e = t.StagnationImmuneDurationAfterHit ?? 0)) && (this.eZy = e * MathUtils_1.MathUtils.SecondToMillisecond, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla))
    }
    IsImmuneTimeStop()
    {
        return this.RFy
    }
    GetAffectPbDataId()
    {
        return this.ijy
    }
    GetDynamicActorSource()
    {
        return this.EKy
    }
    ResolveActorsByShapes(e)
    {
        var t = [];
        for (const i of e)
        {
            var o = this.TKy.get(i);
            o?.IsValid() && t.push(o)
        }
        return t
    }
    wKy()
    {
        var e = this.EKy;
        if (e)
        {
            var t, o;
            e = e.GetDetectableActors();
            i = new Set(e);
            for ([t, o] of this.IKy) i.has(t) || this.LKy(t, o);
            for (const r of e) r?.IsValid() && !this.IKy.has(r) && this.bKy(r)
        }
    }
    bKy(e)
    {
        var t = e.GetComponentByClass(UE.KuroFastCollisionShapeComponent.StaticClass());
        t?.IsValid() ? (this.IKy.set(e, t); this.TKy.set(t, e), ControllerHolder_1.ControllerHolder.ElementalCasketController.AddDetectableShape(this.Entity.Id, t)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 102, "[SceneItemElementalDetectableComponent] 动态箱子 actor 缺少预挂 KuroFastCollisionShapeComponent", ["EntityId";
this.Entity.Id])
    }
    LKy(e, t)
    {
        ControllerHolder_1.ControllerHolder.ElementalCasketController.RemoveDetectableShape(this.Entity.Id, t);
        this.IKy.delete(e);
        this.TKy.delete(t)
    }
    HasWoodenBoxProliferated()
    {
        return this.HPS
    }
    MarkWoodenBoxProliferated()
    {
        this.HPS = !0
    }
    $PS()
    {
        WoodenBoxProliferateHelper_1.WoodenBoxProliferateHelper.GetParamsConfig(this.Entity) && EventSystem_1.EventSystem.OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.jPS)
    }
    OnEnd()
    {
        if (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.jPS) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionShowCompleted; this.jPS); this.tZy && (this.tZy.Remove(); this.tZy = void 0), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemEntityHit; this.Kla); this.EKy)
        {
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnDynamicDetectableActorsChanged; this.RKy);
            for (var [e, t] of this.IKy) this.LKy(e, t);
            this.EKy = void 0
        }
        return super.OnEnd()
    }
    OnClear()
    {
        return this.EKy = void 0;
        this.IKy.clear();
        this.TKy.clear(), super.OnClear()
    }
};
SceneItemElementalDetectableComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(389)], SceneItemElementalDetectableComponent);
exports.SceneItemElementalDetectableComponent = SceneItemElementalDetectableComponent;
//# sourceMappingURL=SceneItemElementalDetectableComponent.js.map
