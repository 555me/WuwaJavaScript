"use strict";
var ProceduralVisualComponent_1;
__decorate = this && this.__decorate || function (t, e, o, r)
{
    var i;
    n = arguments.length;
    a = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, r);
    else
        for (var s = t.length - 1; 0 <= s; s--)(i = t[s]) && (a = (n < 3 ? i(a) : 3 < n ? i(e, o, a) : i(e, o)) || a);
    return 3 < n && a && Object.defineProperty(e, o, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProceduralVisualComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../Core/Utils/Math/Rotator");
Vector_1 = require("../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../Core/Utils/MathUtils");
IComponent_1 = require("../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
TimeUtil_1 = require("../Common/TimeUtil");
ControllerHolder_1 = require("../Manager/ControllerHolder");
ModelManager_1 = require("../Manager/ModelManager");
DEFAULT_ROTATION_LERP_SPEED = .1;
let ProceduralVisualComponent = ProceduralVisualComponent_1 = class ProceduralVisualComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.Hte = void 0;
        this.pUf = Vector_1.Vector.Create(1, 0, 0);
        this.ywy = new Map
    }
    OnInitData(t)
    {
        t = t.GetParam(ProceduralVisualComponent_1)[0];
        return this.Lo = t, !!this.Lo
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(224), !!this.Hte && (this.pUf.DeepCopy(this.Hte.ActorForwardProxy), !0)
    }
    OnTick(t)
    {
        if (this.Lo)
            for (const e of this.Lo.Configs) switch (e.Type)
            {
                case IComponent_1.EProceduralVisualType.LookAt:
                    this.shf(t, e);
                    break;
                case IComponent_1.EProceduralVisualType.SearchlightRotate:
                    this.Swy(t, e)
            }
    }
    b4C(t, e, o)
    {
        t && "KeepInitialPitchRoll" === t && (o.Pitch = e.Pitch; o.Roll = e.Roll)
    }
    shf(r, i)
    {
        if (this.Hte && i)
        {
            var n = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i.Condition; this.Hte?.Owner);
            a = i.RotateNode;
            let o = void 0;
            if (o = a ? this.Hte.GetReferenceActor(a) : this.Hte.Owner)
            {
                let t = DEFAULT_ROTATION_LERP_SPEED;
                i.MaxAngleSpeed && 0 < i.MaxAngleSpeed && (t = i.MaxAngleSpeed / TimeUtil_1.TimeUtil.InverseMillisecond);
                a = Rotator_1.Rotator.Create();
                if (!n)
                {
                    if (i.InvalidProcess === IComponent_1.ELookAtInvalidProcess.DoNothing) return;
                    n = Rotator_1.Rotator.Create();
                    this.pUf.Rotation(n), o !== this.Hte.Owner && this.pUf.DeepCopy(this.Hte.ActorForwardProxy);
                    const _ = Rotator_1.Rotator.Create(o.K2_GetActorRotation());
                    return (this.b4C(i.RotateMode, _, n), _.Equals2(n)) ? void 0 : (MathUtils_1.MathUtils.RotatorInterpConstantTo(_, n, r, t, a), o.K2_SetActorRotation(a.ToUeRotator(), !0), void EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate))
                }
                n = Vector_1.Vector.Create();
                let e = void 0;
                switch (i.Target.Type)
                {
                    case IComponent_1.ELookAtTargetType.Entity:
                        e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(i.Target.EntityId)?.Entity;
                        break;
                    case IComponent_1.ELookAtTargetType.Player:
                        e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
                }
                if (e)
                {
                    var s = e.GetComponent(1);
                    s && n.DeepCopy(s.ActorLocation), n.SubtractionEqual(this.Hte.ActorLocationProxy);
                    n.Z = 0, n.Normalize();
                    const _ = Rotator_1.Rotator.Create();
                    n.Rotation(_);
                    s = Rotator_1.Rotator.Create(o.K2_GetActorRotation());
                    this.b4C(i.RotateMode, s, _), s.Equals2(_) || (MathUtils_1.MathUtils.RotatorInterpConstantTo(s, _, r, t, a), o.K2_SetActorRotation(a.ToUeRotator(), !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate))
                }
            }
        }
    }
    Swy(r, i)
    {
        if (this.Hte && i && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i.Condition; this.Hte?.Owner))
        {
            var n = i.RotateNode;
            n = n ? this.Hte.GetReferenceActor(n) : this.Hte.Owner;
            if (n)
            {
                var a = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
                if (a)
                {
                    a = a.GetComponent(1);
                    if (a)
                    {
                        var s = Vector_1.Vector.Create();
                        a = (s.DeepCopy(this.Hte.ActorLocationProxy), s.SubtractionEqual(a.ActorLocationProxy); i.Axis === IComponent_1.ESearchlightRotateAxis.Yaw);
                        _ = Rotator_1.Rotator.Create();
                        s = (s.Rotation(_), Rotator_1.Rotator.NormalizeAxis(a ? _.Yaw : _.Pitch));
                        let t = DEFAULT_ROTATION_LERP_SPEED;
                        i.MaxAngleSpeed && 0 < i.MaxAngleSpeed && (t = i.MaxAngleSpeed / TimeUtil_1.TimeUtil.InverseMillisecond);
                        var _ = Rotator_1.Rotator.Create(n.K2_GetActorRotation());
                        l = a ? _.Yaw : _.Pitch;
                        let e = this.ywy.get(i);
                        e || (e = {
                            SnappedIndex: void 0,
                            AppliedAngle: l
                        }; this.ywy.set(i, e));
                        l = this.Mwy(i.SnapConfigs, s);
                        let o = s;
                        void 0 !== l && (o = i.SnapConfigs[l].Angle);
                        e.SnappedIndex = l;
                        s = Rotator_1.Rotator.NormalizeAxis(o - e.AppliedAngle);
                        i = t * r;
                        l = (Math.abs(s) <= i ? e.AppliedAngle = Rotator_1.Rotator.NormalizeAxis(o) : e.AppliedAngle = Rotator_1.Rotator.NormalizeAxis(e.AppliedAngle + Math.sign(s) * i), Rotator_1.Rotator.Create(_));
                        a ? l.Yaw = e.AppliedAngle : l.Pitch = e.AppliedAngle, l.Equals2(_) || (n.K2_SetActorRotation(l.ToUeRotator(), !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate))
                    }
                }
            }
        }
    }
    Mwy(e, o)
    {
        if (e && 0 !== e.length)
            for (let t = 0; t < e.length; t++)
            {
                var r = e[t];
                i = Math.abs(r.Range);
                if (Math.abs(Rotator_1.Rotator.NormalizeAxis(o - r.Angle)) <= i) return t
            }
    }
};
ProceduralVisualComponent = ProceduralVisualComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(364)], ProceduralVisualComponent);
exports.ProceduralVisualComponent = ProceduralVisualComponent;
//# sourceMappingURL=ProceduralVisualComponent.js.map
