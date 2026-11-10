"use strict";
var CharacterFlowerFlyingComponent_1;
__decorate = this && this.__decorate || function (t, e, i, o)
{
    var r;
    n = arguments.length;
    s = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (s = (n < 3 ? r(s) : 3 < n ? r(e, i, s) : r(e, i)) || s);
    return 3 < n && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterFlowerFlyingComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../../Camera/CameraController");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
CustomMovementDefine_1 = require("./CustomMovementDefine");
FOCUS_PITCH_LIMIT = 30;
FOCUS_YAW_LIMIT = 90;
let CharacterFlowerFlyingComponent = CharacterFlowerFlyingComponent_1 = class CharacterFlowerFlyingComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComponent = void 0;
        this.TagComponent = void 0;
        this.InputComponent = void 0;
        this.FlowerFlyingExtension = void 0;
        this.HFl = void 0;
        this.qGM = new Rotator_1.Rotator;
        this.FGM = Vector_1.Vector.Create(0, 0, 0);
        this.NGM = Vector_1.Vector.Create(0, 0, 0);
        this.VGM = Vector_1.Vector.Create(0, 0, 0);
        this.HGM = new Map;
        this.Xrn = (t, e, i, o, r) =>
        {
            this.jGM()
        }
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.MoveComponent = this.Entity.CheckGetComponent(197);
        this.TagComponent = this.Entity.GetComponent(227);
        this.InputComponent = this.Entity.GetComponent(71);
        this.FlowerFlyingExtension = this.MoveComponent?.CharacterMovement?.KuroRegisterCustomMovementExtension(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING, UE.KuroCustomMovementFlowerFlying.StaticClass(), !1), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.jGM();
        this.$GM(), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.WGM();
        this.ActorComp = void 0;
        this.MoveComponent = void 0, !(this.TagComponent = void 0)
    }
    OnActivate()
    {
        var t;
        e = this.Entity.GetComponent(200);
        e && this.FlowerFlyingExtension && ((t = this.KGM()) ? e.RegisterConfig(this.FlowerFlyingExtension.FlowerFlyingConfigHelper; this.FlowerFlyingExtension, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 58, "[CharacterFlowerFlyingComponent] CustomMovementDataTable 无效，跳过配置注册"))
    }
    KGM()
    {
        var t = this.MoveComponent?.DefaultMovementDataReadonly?.CustomMovementDTMap.Get(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING);
        if (void 0 !== t) return t.ToAssetPathName()
    }
    OnEnable()
    {
        this.QGM()
    }
    OnTick(t)
    {
        this.QGM()
    }
    QGM()
    {
        this.FlowerFlyingExtension && (this.XGM() && !this.Pue() ? (this.YGM(); this.FlowerFlyingExtension.SetDirectionInput(this.VGM.ToUeVectorOld(), !0)) : this.FlowerFlyingExtension.SetDirectionInput(this.ActorComp.InputDirectProxy.ToUeVectorOld(), !1))
    }
    Pue()
    {
        var t = this.FlowerFlyingExtension.LocationParams.InputDeadZone;
        e = this.ActorComp.InputDirectProxy;
        return Math.abs(e.X) > t.X || Math.abs(e.Y) > t.Y
    }
    XGM()
    {
        return this.TagComponent?.HasTag(865799471) ?? !1
    }
    YGM()
    {
        CameraController_1.CameraController.GetCameraRotation(this.qGM);
        this.qGM.Vector(this.FGM);
        this.ActorComp.ActorQuatProxy.UnRotateVector(this.FGM; this.NGM);
        var t = this.NGM;
        e = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        t = Math.atan2(t.Z, Math.sqrt(t.X * t.X + t.Y * t.Y)) * MathUtils_1.MathUtils.RadToDeg;
        i = this.FlowerFlyingExtension.FocusParams.CameraPitchDeadZone;
        i = t >= i.X && t <= i.Y ? 0 : MathUtils_1.MathUtils.Clamp((t - this.FlowerFlyingExtension.GetTargetPitchFirst()) / FOCUS_PITCH_LIMIT, -1, 1);
        t = MathUtils_1.MathUtils.Clamp(e / FOCUS_YAW_LIMIT, -1, 1);
        this.VGM.Set(i, t, 0)
    }
    zGM()
    {
        var t = this.MoveComponent?.CharacterMovement;
        return !!t && 6 === t.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING
    }
    jGM()
    {
        var t = this.zGM();
        e = void 0 !== this.HFl;
        t && e ? (this.Enable(this.HFl, "CharacterFlowerFlyingComponent自身进入喷射飞行模式"); this.HFl = void 0) : t || e || (this.HFl = this.Disable("CharacterFlowerFlyingComponent自身离开喷射飞行模式"))
    }
    $GM()
    {
        for (const e of CharacterFlowerFlyingComponent_1.JGM)
        {
            var t = this.Entity.GetComponent(e)?.Disable("CharacterFlowerFlyingComponent");
            void 0 !== t && this.HGM.set(e, t)
        }
    }
    WGM()
    {
        for (var [t, e] of this.HGM) this.Entity.GetComponent(t)?.Enable(e, "CharacterFlowerFlyingComponent");
        this.HGM.clear()
    }
};
CharacterFlowerFlyingComponent.JGM = [86, 88, 38, 68, 39];
CharacterFlowerFlyingComponent = CharacterFlowerFlyingComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(44)], CharacterFlowerFlyingComponent);
exports.CharacterFlowerFlyingComponent = CharacterFlowerFlyingComponent;
//# sourceMappingURL=CharacterFlowerFlyingComponent.js.map
