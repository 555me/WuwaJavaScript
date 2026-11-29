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
        this.rlS = new Rotator_1.Rotator;
        this.olS = Vector_1.Vector.Create(0, 0, 0);
        this.nlS = Vector_1.Vector.Create(0, 0, 0);
        this.slS = Vector_1.Vector.Create(0, 0, 0);
        this.feS = new Map;
        this.Xrn = (t, e, i, o, r) =>
        {
            this.peS()
        }
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.MoveComponent = this.Entity.CheckGetComponent(197);
        this.TagComponent = this.Entity.GetComponent(229);
        this.InputComponent = this.Entity.GetComponent(71);
        this.FlowerFlyingExtension = this.MoveComponent?.CharacterMovement?.KuroRegisterCustomMovementExtension(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING, UE.KuroCustomMovementFlowerFlying.StaticClass(), !1), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.peS();
        this.SeS(), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.MeS();
        this.ActorComp = void 0;
        this.MoveComponent = void 0, !(this.TagComponent = void 0)
    }
    OnActivate()
    {
        var t;
        e = this.Entity.GetComponent(200);
        e && this.FlowerFlyingExtension && ((t = this.ilS()) ? e.RegisterConfig(this.FlowerFlyingExtension.FlowerFlyingConfigHelper; this.FlowerFlyingExtension, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 58, "[CharacterFlowerFlyingComponent] CustomMovementDataTable 无效，跳过配置注册"))
    }
    ilS()
    {
        var t = this.MoveComponent?.DefaultMovementDataReadonly?.CustomMovementDTMap.Get(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING);
        if (void 0 !== t) return t.ToAssetPathName()
    }
    OnEnable()
    {
        this.EeS()
    }
    OnTick(t)
    {
        this.EeS()
    }
    EeS()
    {
        var t;
        this.FlowerFlyingExtension && (this.alS() && !this.Pue() ? (this.hlS(); this.FlowerFlyingExtension.SetDirectionInput(this.slS.ToUeVectorOld(), !0)) : (t = this.ActorComp.GetInputDirect(1); this.FlowerFlyingExtension.SetDirectionInput(t.ToUeVectorOld(), !1)))
    }
    Pue()
    {
        var t = this.FlowerFlyingExtension.LocationParams.InputDeadZone;
        e = this.ActorComp.GetInputDirect(1);
        return Math.abs(e.X) > t.X || Math.abs(e.Y) > t.Y
    }
    alS()
    {
        return this.TagComponent?.HasTag(865799471) ?? !1
    }
    hlS()
    {
        CameraController_1.CameraController.GetCameraRotation(this.rlS);
        this.rlS.Vector(this.olS);
        this.ActorComp.ActorQuatProxy.UnRotateVector(this.olS; this.nlS);
        var t = this.nlS;
        e = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        t = Math.atan2(t.Z, Math.sqrt(t.X * t.X + t.Y * t.Y)) * MathUtils_1.MathUtils.RadToDeg;
        i = this.FlowerFlyingExtension.FocusParams.CameraPitchDeadZone;
        i = t >= i.X && t <= i.Y ? 0 : MathUtils_1.MathUtils.Clamp((t - this.FlowerFlyingExtension.GetTargetPitchFirst()) / FOCUS_PITCH_LIMIT, -1, 1);
        t = MathUtils_1.MathUtils.Clamp(e / FOCUS_YAW_LIMIT, -1, 1);
        this.slS.Set(i, t, 0)
    }
    LeS()
    {
        var t = this.MoveComponent?.CharacterMovement;
        return !!t && 6 === t.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_FLOWER_FLYING
    }
    peS()
    {
        var t = this.LeS();
        e = void 0 !== this.HFl;
        t && e ? (this.Enable(this.HFl, "CharacterFlowerFlyingComponent自身进入喷射飞行模式"); this.HFl = void 0) : t || e || (this.HFl = this.Disable("CharacterFlowerFlyingComponent自身离开喷射飞行模式"))
    }
    SeS()
    {
        for (const e of CharacterFlowerFlyingComponent_1.ReS)
        {
            var t = this.Entity.GetComponent(e)?.Disable("CharacterFlowerFlyingComponent");
            void 0 !== t && this.feS.set(e, t)
        }
    }
    MeS()
    {
        for (var [t, e] of this.feS) this.Entity.GetComponent(t)?.Enable(e, "CharacterFlowerFlyingComponent");
        this.feS.clear()
    }
};
CharacterFlowerFlyingComponent.ReS = [86, 88, 38, 68, 39];
CharacterFlowerFlyingComponent = CharacterFlowerFlyingComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(44)], CharacterFlowerFlyingComponent);
exports.CharacterFlowerFlyingComponent = CharacterFlowerFlyingComponent;
//# sourceMappingURL=CharacterFlowerFlyingComponent.js.map
