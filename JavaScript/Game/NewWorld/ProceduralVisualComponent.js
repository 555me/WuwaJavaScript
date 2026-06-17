"use strict";
var ProceduralVisualComponent_1, __decorate = this && this.__decorate || function (t, e, o, r) {
    var i, n = arguments.length,
        s = n < 3 ? e : null === r ? r = Object.getOwnPropertyDescriptor(e, o) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, o, r);
    else
        for (var a = t.length - 1; 0 <= a; a--)(i = t[a]) && (s = (n < 3 ? i(s) : 3 < n ? i(e, o, s) : i(e, o)) ||
            s);
    return 3 < n && s && Object.defineProperty(e, o, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ProceduralVisualComponent = void 0;
const EntityComponent_1 = require("../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../Core/Entity/RegisterComponent"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../UniverseEditor/Interface/IComponent"),
    TimeUtil_1 = require("../Common/TimeUtil"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    DEFAULT_ROTATION_LERP_SPEED = .1;
let ProceduralVisualComponent = ProceduralVisualComponent_1 = class ProceduralVisualComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.Hte = void 0, this.pUf = Vector_1.Vector.Create(1, 0, 0)
        }
        OnInitData(t) {
            t = t.GetParam(ProceduralVisualComponent_1)[0];
            return this.Lo = t, !!this.Lo
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(218), !!this.Hte && (this.pUf.DeepCopy(this.Hte
                .ActorForwardProxy), !0)
        }
        OnTick(t) {
            if (this.Lo)
                for (const e of this.Lo.Configs) e.Type === IComponent_1.EProceduralVisualType.LookAt && this.shf(t,
                    e)
        }
        b4C(t, e, o) {
            t && "KeepInitialPitchRoll" === t && (o.Pitch = e.Pitch, o.Roll = e.Roll)
        }
        shf(r, i) {
            if (this.Hte && i) {
                var n = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(i.Condition,
                        this.Hte?.Owner),
                    s = i.RotateNode;
                let o = void 0;
                if (o = s ? this.Hte.GetReferenceActor(s) : this.Hte.Owner) {
                    let t = DEFAULT_ROTATION_LERP_SPEED;
                    i.MaxAngleSpeed && 0 < i.MaxAngleSpeed && (t = i.MaxAngleSpeed / TimeUtil_1.TimeUtil
                        .InverseMillisecond);
                    s = Rotator_1.Rotator.Create();
                    if (!n) {
                        if (i.InvalidProcess === IComponent_1.ELookAtInvalidProcess.DoNothing) return;
                        n = Rotator_1.Rotator.Create();
                        this.pUf.Rotation(n), o !== this.Hte.Owner && this.pUf.DeepCopy(this.Hte.ActorForwardProxy);
                        const l = Rotator_1.Rotator.Create(o.K2_GetActorRotation());
                        return (this.b4C(i.RotateMode, l, n), l.Equals2(n)) ? void 0 : (MathUtils_1.MathUtils
                            .RotatorInterpConstantTo(l, n, r, t, s), o.K2_SetActorRotation(s.ToUeRotator(), !0),
                            void EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                                .OnEntitySelfDirectionUpdate))
                    }
                    n = Vector_1.Vector.Create();
                    let e = void 0;
                    switch (i.Target.Type) {
                        case IComponent_1.ELookAtTargetType.Entity:
                            e = ModelManager_1.ModelManager.CreatureModel?.GetEntityByPbDataId(i.Target.EntityId)
                                ?.Entity;
                            break;
                        case IComponent_1.ELookAtTargetType.Player:
                            e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity
                    }
                    if (e) {
                        var a = e.GetComponent(1);
                        a && n.DeepCopy(a.ActorLocation), n.SubtractionEqual(this.Hte.ActorLocationProxy), n.Z = 0,
                            n.Normalize();
                        const l = Rotator_1.Rotator.Create();
                        n.Rotation(l);
                        a = Rotator_1.Rotator.Create(o.K2_GetActorRotation());
                        this.b4C(i.RotateMode, a, l), a.Equals2(l) || (MathUtils_1.MathUtils
                            .RotatorInterpConstantTo(a, l, r, t, s), o.K2_SetActorRotation(s.ToUeRotator(), !0),
                            EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName
                                .OnEntitySelfDirectionUpdate))
                    }
                }
            }
        }
    };
ProceduralVisualComponent = ProceduralVisualComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(356)],
    ProceduralVisualComponent), exports.ProceduralVisualComponent = ProceduralVisualComponent;
//# sourceMappingURL=ProceduralVisualComponent.js.map
