"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, o = arguments.length,
        r = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(h = t[n]) && (r = (o < 3 ? h(r) : 3 < o ? h(i, e, r) : h(i, e)) ||
            r);
    return 3 < o && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleSkillComponent = void 0;
const Stats_1 = require("../../../../Core/Common/Stats"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    BaseSkillComponent_1 = require("../../Character/Common/Component/Skill/BaseSkillComponent");
let VehicleSkillComponent = class VehicleSkillComponent extends BaseSkillComponent_1.BaseSkillComponent {
    constructor() {
        super(...arguments), this.Jzr = Stats_1.Stat.Create("Vehicle DoSkillBegin Target&Rotation"), this.oRe =
            void 0, this.Gce = void 0, this.fBf = void 0
    }
    static get Dependencies() {
        return [251]
    }
    OnInit() {
        return !!super.OnInit() && (this.oRe = this.Entity.GetComponent(252), this.Gce = this.Entity
            .GetComponent(253), this.fBf = this.ActorComp, !0)
    }
    GetMainAnimInstance() {
        return this.oRe.MainAnimInstance
    }
    DoSkillBeginMoveAction(t, i) {
        this.TagComp?.HasTag(1616400338) && this.Gce?.SetForceSpeed(Vector_1.Vector.ZeroVector), this.Jzr
            .Start(), this.SetSkillTargetDirection(i.SkillDirection, i.SkillTarget.SkillTargetPriority), this
            .Jzr.Stop(), this.oRe?.StartForceDisableAnimOptimization(4, !1)
    }
    SetSkillTargetDirection(t, i = 0) {
        if (this.LockOnComp?.Valid) switch (t) {
            case 0:
                this.SkillTarget?.Valid ? this.ZZr() : 6 === i ? this.ten() : this.een();
                break;
            case 4:
                this.SkillTarget?.Valid ? this.ZZr() : 6 === i && this.ten();
                break;
            case 1:
                this.een();
                break;
            case 3:
                this.ten()
        }
    }
    een() {
        this.fBf.IsAutonomousProxy && this.IsHasInputDir() && (MathUtils_1.MathUtils.LookRotationUpFirst(this
                .fBf.InputDirectProxy, this.Gce.GravityUp, this.TmpRotator), this.TmpTransform.Set(this.fBf
                .ActorLocationProxy, this.TmpRotator.Quaternion(), this.fBf.ActorScaleProxy), this.fBf
            .SetActorTransform(this.TmpTransform.ToUeTransform(), "载具.释放技能.转向输入方向", !1, 1))
    }
    IsHasInputDir() {
        var t;
        return !!this.CheckIsLoaded() && (t = this.fBf.InputDirectProxy, 0 < Math.abs(t.X) || 0 < Math.abs(t.Y))
    }
    ten() {
        this.TmpRotator.FromUeRotator(Global_1.Global.CharacterCameraManager.GetCameraRotation()), this
            .TmpRotator.Vector(this.TmpVector), MathUtils_1.MathUtils.LookRotationUpFirst(this.TmpVector, this
                .fBf?.MoveComp?.GravityUp ?? Vector_1.Vector.UpVectorProxy, this.TmpRotator), this.TmpTransform
            .Set(this.fBf.ActorLocationProxy, this.TmpRotator.Quaternion(), this.fBf.ActorScaleProxy), this.fBf
            .SetActorTransform(this.TmpTransform.ToUeTransform(), "载具.释放技能.转向摄像机方向", !1, 1)
    }
    ZZr() {
        this.SkillTarget && (this.TmpVector.FromUeVector(this.GetTargetTransform()
                .GetLocation()), this.TmpVector.SubtractionEqual(this.fBf.ActorLocationProxy), MathUtils_1
            .MathUtils.LookRotationUpFirst(this.TmpVector, this.fBf?.MoveComp?.GravityUp ?? Vector_1.Vector
                .UpVectorProxy, this.TmpRotator), this.fBf.SetActorRotation(this.TmpRotator.ToUeRotator(),
                "载具.释放技能.转向技能目标", !1))
    }
    DoSkillEndMoveAction(t) {
        this.oRe?.CancelForceDisableAnimOptimization(4)
    }
};
VehicleSkillComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(46)], VehicleSkillComponent), exports
    .VehicleSkillComponent = VehicleSkillComponent;
//# sourceMappingURL=VehicleSkillComponent.js.map
