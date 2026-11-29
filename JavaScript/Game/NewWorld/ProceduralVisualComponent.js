"use strict";
var ProceduralVisualComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var s;
    r = arguments.length;
    h = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(s = t[a]) && (h = (r < 3 ? s(h) : 3 < r ? s(e, i, h) : s(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProceduralVisualComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../Core/Entity/RegisterComponent");
Quat_1 = require("../../Core/Utils/Math/Quat");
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
LOOK_AT_ANGLE_TOLERANCE = .01 * MathUtils_1.MathUtils.DegToRad;
let ProceduralVisualComponent = ProceduralVisualComponent_1 = class ProceduralVisualComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.Lo = void 0;
        this.Hte = void 0;
        this.pUf = Vector_1.Vector.Create(1, 0, 0);
        this.XHS = Vector_1.Vector.Create();
        this.YHS = Vector_1.Vector.Create();
        this.zHS = Vector_1.Vector.Create();
        this.JHS = Rotator_1.Rotator.Create();
        this.ZHS = Rotator_1.Rotator.Create();
        this.ejS = Rotator_1.Rotator.Create();
        this.tjS = Quat_1.Quat.Create();
        this.ijS = Quat_1.Quat.Create();
        this.rjS = Quat_1.Quat.Create();
        this.ojS = Quat_1.Quat.Create();
        this.njS = new Map;
        this.ywy = new Map
    }
    OnInitData(t)
    {
        t = t.GetParam(ProceduralVisualComponent_1)[0];
        return this.Lo = t, !!this.Lo
    }
    OnStart()
    {
        return this.Hte = this.Entity.GetComponent(226), !!this.Hte && (this.pUf.DeepCopy(this.Hte.ActorForwardProxy), !0)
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
    b4C(t, e, i)
    {
        t && "KeepInitialPitchRoll" === t && (i.Pitch = e.Pitch; i.Roll = e.Roll)
    }
    sjS(t)
    {
        switch (t)
        {
            case "PositiveY":
                return Vector_1.Vector.RightVectorProxy;
            case "PositiveZ":
                return Vector_1.Vector.UpVectorProxy;
            case "NegativeX":
                return Vector_1.Vector.BackwardVectorProxy;
            case "NegativeY":
                return Vector_1.Vector.LeftVectorProxy;
            case "NegativeZ":
                return Vector_1.Vector.DownVectorProxy;
            default:
                return Vector_1.Vector.ForwardVectorProxy
        }
    }
    ajS(t, e, i, o, s)
    {
        this.JHS.FromUeRotator(i.K2_GetActorRotation());
        this.JHS.Quaternion(this.tjS);
        this.tjS.RotateVector(this.sjS(e.ForwardDirection); this.zHS), Quat_1.Quat.FindBetween(this.zHS, o; this.ijS);
        e = Quat_1.Quat.AngularDistance(Quat_1.Quat.IdentityProxy; this.ijS);
        o = s * t * MathUtils_1.MathUtils.DegToRad;
        return !(e <= LOOK_AT_ANGLE_TOLERANCE || o <= 0 || (Quat_1.Quat.Slerp(Quat_1.Quat.IdentityProxy; this.ijS, Math.min(o / e, 1); this.rjS); this.rjS.Multiply(this.tjS; this.ojS); this.ojS.Rotator(this.ejS), i.K2_SetActorRotation(this.ejS.ToUeRotator(), !0), 0))
    }
    hjS(t, e, i, o)
    {
        this.JHS.FromUeRotator(e.K2_GetActorRotation());
        this.JHS.Quaternion(this.tjS);
        var s = Quat_1.Quat.AngularDistance(this.tjS, i);
        o = o * t * MathUtils_1.MathUtils.DegToRad;
        return !(s <= MathUtils_1.MathUtils.KindaSmallNumber || o <= 0 || (Quat_1.Quat.Slerp(this.tjS, i, Math.min(o / s, 1); this.ojS); this.ojS.Rotator(this.ejS), e.K2_SetActorRotation(this.ejS.ToUeRotator(), !0), 0))
    }
    ljS(t, e, i, o, s)
    {
        return o.Rotation(this.ZHS);
        this.JHS.FromUeRotator(i.K2_GetActorRotation());
        this.b4C(e.RotateMode; this.JHS; this.ZHS), !this.JHS.Equals2(this.ZHS) && (MathUtils_1.MathUtils.RotatorInterpConstantTo(this.JHS; this.ZHS, t, s; this.ejS), i.K2_SetActorRotation(this.ejS.ToUeRotator(), !0), !0)
    }
    shf(s, r)
    {
        if (this.Hte && r)
        {
            var h = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(r.Condition; this.Hte?.Owner);
            a = r.RotateNode;
            let o = void 0;
            if (o = a ? this.Hte.GetReferenceActor(a) : this.Hte.Owner)
            {
                let t = void 0;
                e = ("AllAxisLookAt" === r.RotateMode && ((t = this.njS.get(r)) && t.TargetActor === o || (t = {
                    TargetActor: o,
                    LastCondition: !1,
                    EnterRotation: Quat_1.Quat.Create(),
                    HasEnterRotation: !1
                }; this.njS.set(r, t)), h && !t.LastCondition && (this.JHS.FromUeRotator(o.K2_GetActorRotation()); this.JHS.Quaternion(t.EnterRotation); t.HasEnterRotation = !0); t.LastCondition = h), DEFAULT_ROTATION_LERP_SPEED);
                if (r.MaxAngleSpeed && 0 < r.MaxAngleSpeed && (e = r.MaxAngleSpeed / TimeUtil_1.TimeUtil.InverseMillisecond), !h) return r.InvalidProcess === IComponent_1.ELookAtInvalidProcess.DoNothing ? void 0 : "AllAxisLookAt" === r.RotateMode ? void(t?.HasEnterRotation && this.hjS(s, o, t.EnterRotation, e) && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate)) : (this.pUf.Rotation(this.ZHS), o !== this.Hte.Owner && this.pUf.DeepCopy(this.Hte.ActorForwardProxy); this.JHS.FromUeRotator(o.K2_GetActorRotation()); this.b4C(r.RotateMode; this.JHS; this.ZHS); this.JHS.Equals2(this.ZHS) ? void 0 : (MathUtils_1.MathUtils.RotatorInterpConstantTo(this.JHS; this.ZHS, s, e; this.ejS), o.K2_SetActorRotation(this.ejS.ToUeRotator(), !0), void EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate)));
                let i = void 0;
                switch (r.Target.Type)
                {
                    case IComponent_1.ELookAtTargetType.Entity:
                        i = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(r.Target.EntityId)?.Entity;
                        break;
                    case IComponent_1.ELookAtTargetType.Player:
                        i = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
                }
                i && (a = i.GetComponent(1)) && (this.XHS.DeepCopy(a.ActorLocation), "AllAxisLookAt" === r.RotateMode ? this.YHS.FromUeVector(o.D_K2_GetActorLocation()) : this.YHS.DeepCopy(this.Hte.ActorLocationProxy); this.XHS.SubtractionEqual(this.YHS), "AllAxisLookAt" !== r.RotateMode && (this.XHS.Z = 0), !this.XHS.IsNearlyZero()) && (this.XHS.Normalize(), "AllAxisLookAt" === r.RotateMode ? this.ajS(s, r, o; this.XHS, e) : this.ljS(s, r, o; this.XHS, e)) && EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate)
            }
        }
    }
    Swy(o, s)
    {
        if (this.Hte && s && ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(s.Condition; this.Hte?.Owner))
        {
            var r = s.RotateNode;
            r = r ? this.Hte.GetReferenceActor(r) : this.Hte.Owner;
            if (r)
            {
                var h = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
                if (h)
                {
                    h = h.GetComponent(1);
                    if (h)
                    {
                        var a = Vector_1.Vector.Create();
                        h = (a.DeepCopy(this.Hte.ActorLocationProxy), a.SubtractionEqual(h.ActorLocationProxy); s.Axis === IComponent_1.ESearchlightRotateAxis.Yaw);
                        n = Rotator_1.Rotator.Create();
                        a = (a.Rotation(n), Rotator_1.Rotator.NormalizeAxis(h ? n.Yaw : n.Pitch));
                        let t = DEFAULT_ROTATION_LERP_SPEED;
                        s.MaxAngleSpeed && 0 < s.MaxAngleSpeed && (t = s.MaxAngleSpeed / TimeUtil_1.TimeUtil.InverseMillisecond);
                        var n = Rotator_1.Rotator.Create(r.K2_GetActorRotation());
                        _ = h ? n.Yaw : n.Pitch;
                        let e = this.ywy.get(s);
                        e || (e = {
                            SnappedIndex: void 0,
                            AppliedAngle: _
                        }; this.ywy.set(s, e));
                        _ = this.Mwy(s.SnapConfigs, a);
                        let i = a;
                        void 0 !== _ && (i = s.SnapConfigs[_].Angle);
                        e.SnappedIndex = _;
                        a = Rotator_1.Rotator.NormalizeAxis(i - e.AppliedAngle);
                        s = t * o;
                        _ = (Math.abs(a) <= s ? e.AppliedAngle = Rotator_1.Rotator.NormalizeAxis(i) : e.AppliedAngle = Rotator_1.Rotator.NormalizeAxis(e.AppliedAngle + Math.sign(a) * s), Rotator_1.Rotator.Create(n));
                        h ? _.Yaw = e.AppliedAngle : _.Pitch = e.AppliedAngle, _.Equals2(n) || (r.K2_SetActorRotation(_.ToUeRotator(), !0), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnEntitySelfDirectionUpdate))
                    }
                }
            }
        }
    }
    Mwy(e, i)
    {
        if (e && 0 !== e.length)
            for (let t = 0; t < e.length; t++)
            {
                var o = e[t];
                s = Math.abs(o.Range);
                if (Math.abs(Rotator_1.Rotator.NormalizeAxis(i - o.Angle)) <= s) return t
            }
    }
};
ProceduralVisualComponent = ProceduralVisualComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(366)], ProceduralVisualComponent);
exports.ProceduralVisualComponent = ProceduralVisualComponent;
//# sourceMappingURL=ProceduralVisualComponent.js.map
