"use strict";
var __decorate = this && this.__decorate || function (e, t, r, i) {
    var a, o = arguments.length,
        n = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, r) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, r, i);
    else
        for (var s = e.length - 1; 0 <= s; s--)(a = e[s]) && (n = (o < 3 ? a(n) : 3 < o ? a(t, r, n) : a(t, r)) ||
            n);
    return 3 < o && n && Object.defineProperty(t, r, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterDamageComponent = void 0;
const Time_1 = require("../../../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../../Core/Define/ConfigCommon/CommonParamById"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    BaseDamageComponent_1 = require("./BaseDamageComponent"),
    CharacterAttributeTypes_1 = require("./CharacterAttributeTypes"),
    CharacterDamageCalculations_1 = require("./CharacterDamageCalculations");
let CharacterDamageComponent = class CharacterDamageComponent extends BaseDamageComponent_1.BaseDamageComponent {
    constructor() {
        super(...arguments), this.ActorComponent = void 0, this.$br = void 0, this.HBr = void 0, this.o4o =
            void 0, this.eqr = 0, this.tqr = 0
    }
    OnStart() {
        return !!super.OnStart() && (this.ActorComponent = this.Entity.CheckGetComponent(3), this.$br = this
            .Entity.CheckGetComponent(68), this.HBr = this.Entity.GetComponent(189), this.o4o = this.Entity
            .GetComponent(192), this.eqr = this.oqr(), !0)
    }
    OnTick(e) {
        (this.o4o?.GravityDirect ?? Vector_1.Vector.DownVectorProxy)
        .DotProduct(this.ActorComponent.ActorVelocityProxy) >= this.eqr ? 0 === this.tqr && (this.tqr = Time_1
            .Time.WorldTimeSeconds) : this.tqr = 0
    }
    FallInjure() {
        var e, t, r, i;
        this.TagComponent.HasTag(1918148596) || !this.HBr?.IsInGame || ModelManager_1.ModelManager
            .DeadReviveModel.SkipFallInjure || this.TagComponent.HasTag(560942831) || (e = (this.o4o
                    ?.GravityUp ?? Vector_1.Vector.UpVectorProxy)
                .DotProduct(this.ActorComponent.ActorVelocityProxy), r = this.Pqr(), -e < this.eqr && (this
                    .tqr = 0), t = this.tqr ? Time_1.Time.WorldTimeSeconds - this.tqr : 0, r = Math.ceil(this
                    .xqr(-e, r, t)), this.Entity.GetComponent(127)
                ?.DumpVelocityCacheInfo("跌落伤害处理"), r <= 0) || (i = this.CreatureDataComponent
                .GetCreatureDataId(), this.Entity.GetComponent(75)
                .CollectSampleAndSend(), ControllerHolder_1.ControllerHolder.CreatureController
                .LandingDamageRequest(i, e, t * CommonDefine_1.MILLIONSECOND_PER_SECOND), EventSystem_1
                .EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharOnFallInjure, r, !1), this
                .BuffComponent?.RemoveBuffByEffectType(36, "跌落伤害移除冰冻buff"), this.$br.NeedCalculateFallInjure = !
                1)
    }
    xqr(e, t, r) {
        let i = 0;
        var a = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n);
        return (i = this.CreatureDataComponent.IsRealMonster() ? CharacterDamageCalculations_1.Calculation
            .LandingDamageCalculationMonster(t, a) : CharacterDamageCalculations_1.Calculation
            .LandingDamageCalculationRole(e, r, a)) <= 0 ? 0 : i
    }
    Pqr() {
        var e, t;
        return this.$br.NeedCalculateFallInjure && (e = this.$br.BeHitLocation.Z, (t = this.ActorComponent
            .ActorLocationProxy.Z) < e) ? e - t : 0
    }
    oqr() {
        return CommonParamById_1.configCommonParamById.GetIntArrayConfig("landing_damage_args_role")[1]
    }
};
CharacterDamageComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(22)], CharacterDamageComponent),
    exports.CharacterDamageComponent = CharacterDamageComponent;
//# sourceMappingURL=CharacterDamageComponent.js.map
