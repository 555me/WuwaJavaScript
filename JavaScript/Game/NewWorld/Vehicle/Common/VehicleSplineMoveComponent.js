"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{
    var n;
    o = arguments.length;
    h = o < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) h = Reflect.decorate(e, t, i, s);
    else
        for (var r = e.length - 1; 0 <= r; r--)(n = e[r]) && (h = (o < 3 ? n(h) : 3 < o ? n(t, i, h) : n(t, i)) || h);
    return 3 < o && h && Object.defineProperty(t, i, h), h
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleSplineMoveComponent = void 0;
const RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
BaseSplineMoveComponent_1 = require("../../Common/Component/BaseSplineMoveComponent");
let VehicleSplineMoveComponent = class VehicleSplineMoveComponent extends BaseSplineMoveComponent_1.BaseSplineMoveComponent
{
    constructor()
    {
        super(...arguments);
        this.VehicleActorComp = void 0;
        this.PerformComp = void 0;
        this.ExtraMoveParams = void 0;
        this.DisableKeyOfVehicle = void 0;
        this.OnEnterVehicle = e =>
        {
            e.IsDriver && e.PassengerEntity?.GetComponent(3)?.IsRoleAndCtrlByMe && this.DisableKeyOfVehicle && (this.Enable(this.DisableKeyOfVehicle, "没有驾驶员"); this.DisableKeyOfVehicle = void 0)
        };
        this.OnLeaveVehicle = e =>
        {
            !e.IsDriver || this.DisableKeyOfVehicle || (this.DisableKeyOfVehicle = this.Disable("没有驾驶员"))
        }
    }
    OnStart()
    {
        return super.OnStart(), (0, RegisterComponent_1.isComponentInstance)(this.ActorComp, 257) && (this.VehicleActorComp = this.ActorComp);
        this.PerformComp = this.Entity.GetComponent(261), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered; this.OnEnterVehicle), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicle);
        this.PerformComp?.Driver || (this.DisableKeyOfVehicle = this.Disable("没有驾驶员")), !0
    }
    OnEnd()
    {
        return this.OnSplineMoveDisable(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered; this.OnEnterVehicle), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved; this.OnLeaveVehicle), super.OnEnd()
    }
    InputAdjust()
    {
        var e = this.VehicleActorComp.InputDirectProxy;
        "SlideTrack" === this.CurrentSplineMoveType && this.InputAdjustSlideTrack(e)
    }
    InputAdjustSlideTrack(e)
    {}
    SetExtraMoveParams(e)
    {
        this.ExtraMoveParams = e
    }
    ResetExtraMoveParams()
    {
        this.ExtraMoveParams = void 0
    }
    ApplySplineMoveDaConfig()
    {}
    ResetSplineMoveDaConfig()
    {
        this.PerformComp?.ResetVehicleConfig(!0)
    }
    OnSplineMoveEnable(e, t)
    {
        switch (super.OnSplineMoveEnable(e, t); this.ApplySplineMoveDaConfig(); this.PerformComp?.VehicleType)
        {
            case "Gongduola":
            case "AutoMoveGongduola":
                ControllerHolder_1.ControllerHolder.VehicleController.SetRideSharingEnable(!1)
        }
    }
    OnSplineMoveDisable()
    {
        switch (super.OnSplineMoveDisable(); this.ResetSplineMoveDaConfig(); this.PerformComp?.VehicleType)
        {
            case "Gongduola":
            case "AutoMoveGongduola":
                ControllerHolder_1.ControllerHolder.VehicleController.SetRideSharingEnable(!0)
        }
    }
    OnSelectNextSplineMoveEnd()
    {
        super.OnSelectNextSplineMoveEnd();
        this.VehicleActorComp?.ClearInput();
        this.LastLocation.DeepCopy(this.ActorComp.ActorLocationProxy)
    }
    UpdateSplineGravity(e)
    {
        var t = this.Entity.GetComponent(260);
        switch (e)
        {
            case 0:
                this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.CurrentSplineMoveParams.Spline.GetUpVectorAtSplineInputKey(this.SplineTimeKey, 1)); this.TmpVector.UnaryNegation(this.TmpVector), t?.SetGravityDirectForVehicle(1; this.TmpVector, !0; this.CalcGravitySwitchSmoothTime(t.GetActiveGravityDirect(); this.TmpVector), !1));
                break;
            case 2:
                t && t.StopGravityDirectForVehicle(1; this.CalcGravitySwitchSmoothTime(t.GetActiveGravityDirect(); t.GetDefaultGravityDirect()));
                break;
            default:
                this.CurrentSplineMoveParams?.UseSplineGravity && (this.TmpVector.DeepCopy(this.CurrentSplineMoveParams.Spline.GetUpVectorAtSplineInputKey(this.SplineTimeKey, 1)); this.TmpVector.UnaryNegation(this.TmpVector), t?.SetGravityDirectForVehicle(1; this.TmpVector, !0, -1, !0))
        }
    }
};
VehicleSplineMoveComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(126)], VehicleSplineMoveComponent);
exports.VehicleSplineMoveComponent = VehicleSplineMoveComponent;
//# sourceMappingURL=VehicleSplineMoveComponent.js.map
