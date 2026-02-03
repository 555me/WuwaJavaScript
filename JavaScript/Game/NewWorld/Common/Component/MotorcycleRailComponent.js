"use strict";
var MotorcycleRailComponent_1, __decorate = this && this.__decorate || function(e, t, i, o) {
    var l, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var n = e.length - 1; 0 <= n; n--)(l = e[n]) && (r = (s < 3 ? l(r) : 3 < s ? l(t, i, r) : l(t, i)) || r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleRailComponent = void 0;
const EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    SplineCurve_1 = require("../../../../Core/Utils/Curve/SplineCurve"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralController_1 = require("../../../LevelGamePlay/LevelGeneralController"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    MotorcycleAccelerateAlongRailMoveData_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleAccelerateAlongRailMoveData"),
    MotorcycleRailMoveConfigs_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDefine_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveUtils");
let MotorcycleRailComponent = MotorcycleRailComponent_1 = class MotorcycleRailComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.PRm = !1, this.zie = void 0, this.Hnr = void 0, this.i1g = void 0, this.EIe = void 0, this.Hte = void 0, this.fEf = void 0, this.Pxf = void 0, this.xrg = MotorcycleRailMoveDefine_1.DEFAULT_MOTOR_RAIL_MOVE_CONFIG_NAME, this.Brg = void 0, this.Dxf = [], this.Uxf = [], this.iFf = [], this.GCg = void 0, this.kRm = e => {
            this.PRm !== e && ((this.PRm = e) ? MotorcycleRailComponent_1.AllRailsThatPlayerInRange.add(this) : MotorcycleRailComponent_1.AllRailsThatPlayerInRange.delete(this))
        }, this.qRm = () => {
            EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.PRm && this.kRm(!1), this.EIe && ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(this.EIe.GetPbDataId(), this.Entity.Id, 1)
        }, this.xxf = () => this.PRm && MotorcycleRailComponent_1.AllRailsThatPlayerInRange.has(this)
    }
    OnInitData(e) {
        e = e.GetParam(MotorcycleRailComponent_1)[0];
        return this.fEf = e.EnableConditions, this.Pxf = e.MaxAngle, e.MotorSlideDtName && (this.xrg = e.MotorSlideDtName), this.EIe = this.Entity.GetComponent(0), !!this.EIe && (this.Bxf(), !0)
    }
    OnInit() {
        return this.Hte = this.Entity.GetComponent(214), this.zie = ModelManager_1.ModelManager.GameSplineModel?.LoadAndGetSplineComponent(this.EIe.GetPbDataId(), this.Entity.Id, 1), !(!this.zie?.IsValid() || (this.Hnr = ModelManager_1.ModelManager.GameSplineModel?.GetSplineActorBySplineId(this.EIe.GetPbDataId()), !this.Hnr?.IsValid()) || this.Hnr.SplineData?.Type !== IComponent_1.ESplineType.MotorSlide)
    }
    OnStart() {
        this.Entity.GetComponent(91) && !EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.kRm) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.kRm);
        var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(this.Entity.Id);
        return e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this.qRm) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName.RemoveEntity, this.qRm), !0
    }
    OnActivate() {
        this.Entity.GetComponent(91) || this.kRm(!0)
    }
    OnEnd() {
        return this.qRm(), !0
    }
    Bxf() {
        this.Dxf.length = 0, this.Dxf.push(this.xxf, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation), this.Uxf.length = 0, this.Uxf.push(MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation), this.iFf.length = 0, this.iFf.push(MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft)
    }
    GetIsRailEnable() {
        return !(!this.zie?.IsValid() || !this.Hnr?.IsValid() || this.EIe?.GetRemoveState() || this.Hte && !this.Hte?.GetIsSceneInteractionLoadCompleted() || this.fEf && !LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.fEf, void 0, LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id)))
    }
    CheckIsRailCanJumpEnter(e) {
        return this.CheckIsRailCanJumpEnterAtDirection(e, !0) || this.CheckIsRailCanJumpEnterAtDirection(e, !1)
    }
    CheckIsRailCanJumpEnterAtDirection(e, t, i) {
        var o, l, s, r;
        return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this.GetRailSplineCurve()) && this.Brg && (s = (l = this.Brg.JumpToRailConfig).EnterRailCondition, (r = i ?? this.GCg ?? (this.GCg = new MotorcycleRailMoveDefine_1.RailMoveContext)).RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel.IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetNotAdvanceBySpeed(r, l.ParabolaMoveConfig.MinSpeedAlongRail, l.ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(r, s, this.Dxf, 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0), "CheckIsRailCanJumpEnterAtDirection")
    }
    CheckIsRailCanDirectlyEnter(e) {
        return this.CheckIsRailCanDirectlyEnterAtDirection(e, !0) || this.CheckIsRailCanDirectlyEnterAtDirection(e, !1)
    }
    CheckIsRailCanDirectlyEnterAtDirection(e, t, i) {
        var o, l, s, r;
        return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this.GetRailSplineCurve()) && this.Brg && (s = (l = this.Brg.DirectlyEnterRailConfig).EnterRailCondition, !(this.GetDistanceToRail(e) > l.MaxAbsorbDist)) && ((r = i ?? this.GCg ?? (this.GCg = new MotorcycleRailMoveDefine_1.RailMoveContext)).RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel.IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetNotAdvanceBySpeed(r, l.LinearMoveConfig.MinSpeed, l.LinearMoveConfig.MaxSpeed))) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(r, s, this.Dxf, 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0), "CheckIsRailCanDirectlyEnterAtDirection")
    }
    CheckIsRailCanSwitch(e) {
        return this.CheckIsRailCanSwitchAtDirection(e, !0) || this.CheckIsRailCanSwitchAtDirection(e, !1)
    }
    CheckIsRailCanSwitchAtDirection(e, t, i) {
        var o, l, s, r;
        return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this.GetRailSplineCurve()) && this.Brg && (s = (l = this.Brg.SwitchRailConfig).EnterRailCondition, (r = i ?? this.GCg ?? (this.GCg = new MotorcycleRailMoveDefine_1.RailMoveContext)).RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel.IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetAdvanceBySpeed(r, l.ParabolaMoveConfig.Duration, l.ParabolaMoveConfig.MinSpeedAlongRail, l.ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(r, s, this.Uxf, 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0), "CheckIsRailCanSwitchAtDirection")
    }
    CheckIsRailCanJumpAlongAtDirection(e, t, i) {
        var o, l, s;
        return !(!this.zie?.IsValid() || !this.Hnr?.IsValid()) && !!this.GetIsRailEnable() && t instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData && t.RelatedRail === this && !t.IsFinishMove && !!((o = this.GetRailSplineCurve()) && this.Brg && (l = this.Brg.JumpAlongRailConfig, (s = i ?? this.GCg ?? (this.GCg = new MotorcycleRailMoveDefine_1.RailMoveContext)).RailSpline = o, s.IsForward = t.GetIsMoveAlongSplineForward(), e(s.SourceLoc, s.SourceRot, s.SourceVel)) && (s.SourceVel.IsNearlyZero(1) && s.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetAdvanceBySpeed(s, l.ParabolaMoveConfig.Duration, l.ParabolaMoveConfig.MinSpeedAlongRail, l.ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(s, void 0, this.iFf, 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0), "CheckIsRailCanJumpAlongAtDirection")
    }
    GetDistanceToRail(e) {
        return this.zie?.IsValid() && this.Hnr?.IsValid() ? MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.GetDistanceFromTargetToRail(this.zie, e) : -1
    }
    GetRelativeSideOfTarget(e) {
        if (this.zie?.IsValid() && this.Hnr?.IsValid()) return MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.GetRailRelativeSideOfTarget(this.zie, e)
    }
    GetRailSplineComp() {
        if (this.zie?.IsValid() && this.Hnr?.IsValid()) return this.zie
    }
    GetRailSplineCurve() {
        return this.i1g || (this.zie?.IsValid() && this.Hnr?.IsValid() ? (this.i1g = new SplineCurve_1.SplineCurve, this.i1g.Init(this.zie.SplineCurves.Position, this.zie.SplineCurves.ReparamTable.Points, this.zie.SplineCurves.Rotation, this.zie.SplineCurves.Scale), this.i1g.SetSplineTransform(Transform_1.Transform.Create(this.zie.D_GetSocketTransform(void 0)), !0), this.i1g) : void 0)
    }
    GetRailSplineId() {
        return this.EIe ? this.EIe.GetPbDataId() : 0
    }
    GetRailCreatureDataId() {
        return this.EIe ? this.EIe.GetCreatureDataId() : 0
    }
    GetRailSplineData() {
        if (this.zie?.IsValid() && this.Hnr?.IsValid()) return this.Hnr.SplineData
    }
    GetRailSplineType() {
        if (this.zie?.IsValid() && this.Hnr?.IsValid()) return this.Hnr.SplineData?.Type
    }
    GetRailMoveConfigRowName() {
        return this.xrg
    }
    GetRailMoveConfig() {
        return this.Brg
    }
    InitRailMoveConfig(e) {
        this.Brg || (this.Brg = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.UpdateRailMoveConfig(this.xrg, this.Brg, e), void 0 !== this.Pxf && (this.Brg.DirectlyEnterRailConfig.EnterRailCondition.MaxAngleBetweenForwardAndRailTangent = this.Pxf, this.Brg.JumpToRailConfig.EnterRailCondition.MaxAngleBetweenForwardAndRailTangent = this.Pxf)
    }
};
MotorcycleRailComponent.AllRailsThatPlayerInRange = new Set, MotorcycleRailComponent = MotorcycleRailComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(339)], MotorcycleRailComponent), exports.MotorcycleRailComponent = MotorcycleRailComponent;
//# sourceMappingURL=MotorcycleRailComponent.js.map