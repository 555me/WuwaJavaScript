"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    r = arguments.length;
    h = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(t, e, i, s);
    else
        for (var n = t.length - 1; 0 <= n; n--)(o = t[n]) && (h = (r < 3 ? o(h) : 3 < r ? o(e, i, h) : o(e, i)) || h);
    return 3 < r && h && Object.defineProperty(e, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharacterJetFlightComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../Camera/CameraController");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
CustomMovementDefine_1 = require("./Move/CustomMovementDefine");
FOCUS_PITCH_LIMIT = 30;
FOCUS_YAW_LIMIT = 90;
let CharacterJetFlightComponent = class CharacterJetFlightComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.ActorComp = void 0;
        this.MoveComponent = void 0;
        this.TagComponent = void 0;
        this.PeS = void 0;
        this.HFl = void 0;
        this.rlS = new Rotator_1.Rotator;
        this.olS = Vector_1.Vector.Create(0, 0, 0);
        this.nlS = Vector_1.Vector.Create(0, 0, 0);
        this.slS = Vector_1.Vector.Create(0, 0, 0);
        this.Xrn = (t, e, i, s, o) =>
        {
            this.peS()
        }
    }
    OnStart()
    {
        return this.ActorComp = this.Entity.CheckGetComponent(3);
        this.MoveComponent = this.Entity.CheckGetComponent(197);
        this.TagComponent = this.Entity.GetComponent(229);
        this.PeS = this.MoveComponent?.CharacterMovement?.KuroRegisterCustomMovementExtension(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_JET_FLIGHT, UE.KuroCustomMovementJetFlight.StaticClass(), !1);
        this.PeS.bDebugLog = !0;
        this.PeS.bDebugDraw = !0, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.peS(), !0
    }
    OnEnd()
    {
        return EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharMovementModeChanged; this.Xrn);
        this.ActorComp = void 0;
        this.MoveComponent = void 0, !(this.TagComponent = void 0)
    }
    OnActivate()
    {
        var t;
        e = this.Entity.GetComponent(200);
        e && this.PeS && ((t = this.ilS()) ? e.RegisterConfig(this.PeS.JetFlightConfigHelper; this.PeS, t) : Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 6, "[CharacterJetFlightComponent] CustomMovmentDataTable 无效，跳过配置注册"))
    }
    ilS()
    {
        var t = this.MoveComponent?.DefaultMovementDataReadonly?.CustomMovementDTMap.Get(CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_JET_FLIGHT);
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
        this.PeS && (this.alS() ? this.hlS() : (t = this.ActorComp.GetInputDirect(1); this.PeS.SetDirectionInput(t.ToUeVectorOld())))
    }
    alS()
    {
        return this.TagComponent?.HasTag(-269540621) ?? !1
    }
    hlS()
    {
        CameraController_1.CameraController.GetCameraRotation(this.rlS);
        this.rlS.Vector(this.olS);
        this.ActorComp.ActorQuatProxy.UnRotateVector(this.olS; this.nlS);
        var t = this.nlS;
        e = MathUtils_1.MathUtils.GetAngleByVector2D(t);
        t = Math.atan2(t.Z, Math.sqrt(t.X * t.X + t.Y * t.Y)) * MathUtils_1.MathUtils.RadToDeg - this.PeS.GetTargetPitchFirst();
        t = MathUtils_1.MathUtils.Clamp(t / FOCUS_PITCH_LIMIT, -1, 1);
        e = MathUtils_1.MathUtils.Clamp(e / FOCUS_YAW_LIMIT, -1, 1);
        this.slS.Set(t, e, 0);
        this.PeS.SetDirectionInput(this.slS.ToUeVectorOld())
    }
    LeS()
    {
        var t = this.MoveComponent?.CharacterMovement;
        return !!t && 6 === t.MovementMode && t.CustomMovementMode === CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_MECH_JET_FLIGHT
    }
    peS()
    {
        var t = this.LeS();
        e = void 0 !== this.HFl;
        t && e ? (this.Enable(this.HFl, "CharacterJetFlightComponent自身进入喷射飞行模式"); this.HFl = void 0) : t || e || (this.HFl = this.Disable("CharacterJetFlightComponent自身离开喷射飞行模式"))
    }
};
CharacterJetFlightComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(199)], CharacterJetFlightComponent);
exports.CharacterJetFlightComponent = CharacterJetFlightComponent;
//# sourceMappingURL=CharacterJetFlightComponent.js.map
