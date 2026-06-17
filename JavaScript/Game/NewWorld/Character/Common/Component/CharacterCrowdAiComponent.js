"use strict";
var __decorate = this && this.__decorate || function (t, e, r, i) {
    var o, s = arguments.length,
        n = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, r, i);
    else
        for (var l = t.length - 1; 0 <= l; l--)(o = t[l]) && (n = (s < 3 ? o(n) : 3 < s ? o(e, r, n) : o(e, r)) ||
            n);
    return 3 < s && n && Object.defineProperty(e, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterCrowdAiComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    CrowdAiController_1 = require("../../Npc/Controller/CrowdAiController"),
    BaseCrowdAiComponent_1 = require("./BaseCrowdAiComponent"),
    STOP_MOVE_MAX_SPEED_SQUARED = 400;
let CharacterCrowdAiComponent = class CharacterCrowdAiComponent extends BaseCrowdAiComponent_1.BaseCrowdAiComponent {
    constructor() {
        super(...arguments), this.ActorComp = void 0, this.CurRadius = CrowdAiController_1
            .DEFAULT_ROLE_BOID_MIN_RADIUS, this.MinRadius = CrowdAiController_1.DEFAULT_ROLE_BOID_MIN_RADIUS,
            this.MaxRadius = CrowdAiController_1.DEFAULT_ROLE_BOID_MAX_RADIUS, this.MaxRadiusChangeTime =
            CrowdAiController_1.DEFAULT_ROLE_BOID_CHANGE_TIME, this.OnChangeRole = (t, e) => {
                t = t.Entity?.GetComponent(345), e = e?.Entity?.GetComponent(345);
                e && t && (t.CurRadius = e.CurRadius, t.MinRadius = e.MinRadius, t.MaxRadius = e.MaxRadius, t
                    .MaxRadiusChangeTime = e.MaxRadiusChangeTime)
            }
    }
    OnStart() {
        return super.OnStart(), this.ActorComp = this.Entity.GetComponent(3), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnChangeRole, this.OnChangeRole), !0
    }
    OnEnd() {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnChangeRole,
            this.OnChangeRole), super.OnEnd()
    }
    OnTick(t) {
        this.UpdateRadius(t * MathUtils_1.MathUtils.MillisecondToSecond)
    }
    OnBoidComponentCreated() {
        super.OnBoidComponentCreated(), this.InitFromRoleBoidParams(ControllerHolder_1.ControllerHolder
            .CrowdAiController.RoleParams)
    }
    InitFromRoleBoidParams(t) {
        t && (this.MaxRadius = t.MaxRadius, this.MinRadius = t.MinRadius, this.MaxRadiusChangeTime = t
            .MaxRadiusChangeTime)
    }
    UpdateRadius(t) {
        var e;
        this.BoidComponent && (MathUtils_1.MathUtils.CommonTempVector.DeepCopy(this.ActorComp
                .ActorLocationProxy), MathUtils_1.MathUtils.CommonTempVector.SubtractionEqual(this.ActorComp
                .LastActorLocation), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this
                .ActorComp, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector
            .SizeSquared() > t * t * STOP_MOVE_MAX_SPEED_SQUARED ? this.CurRadius = this.MinRadius : (e = (
                this.MaxRadius - this.MinRadius) / this.MaxRadiusChangeTime, this.CurRadius = Math.min(
                this.CurRadius + t * e, this.MaxRadius)), this.BoidComponent.Radius = this.CurRadius)
    }
};
CharacterCrowdAiComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(345)], CharacterCrowdAiComponent),
    exports.CharacterCrowdAiComponent = CharacterCrowdAiComponent;
//# sourceMappingURL=CharacterCrowdAiComponent.js.map
