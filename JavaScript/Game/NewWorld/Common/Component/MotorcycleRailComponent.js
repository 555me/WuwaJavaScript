"use strict";
var MotorcycleRailComponent_1, __decorate = this && this.__decorate || function (e, t, i, o) {
    var l, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var n = e.length - 1; 0 <= n; n--)(l = e[n]) && (r = (s < 3 ? l(r) : 3 < s ? l(t, i, r) : l(t, i)) ||
            r);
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
    MotorcycleAccelerateAlongRailMoveData_1 = require(
        "../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleAccelerateAlongRailMoveData"),
    MotorcycleRailMoveConfigs_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveConfigs"),
    MotorcycleRailMoveDefine_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveDefine"),
    MotorcycleRailMoveUtils_1 = require("../../Vehicle/Motorcycle/MotorcycleRailMove/MotorcycleRailMoveUtils");
let MotorcycleRailComponent = MotorcycleRailComponent_1 = class MotorcycleRailComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.PRm = !1, this.zie = void 0, this.Hnr = void 0, this.r1g = void 0, this.EIe =
                void 0, this.Hte = void 0, this.LEf = void 0, this.Nxf = void 0, this.Brg =
                MotorcycleRailMoveDefine_1.DEFAULT_MOTOR_RAIL_MOVE_CONFIG_NAME, this.krg = void 0, this.Hxf = [],
                this.jxf = [], this.zGf = [], this.FCg = void 0, this.kRm = e => {
                    this.PRm !== e && ((this.PRm = e) ? MotorcycleRailComponent_1.AllRailsThatPlayerInRange.add(
                        this) : MotorcycleRailComponent_1.AllRailsThatPlayerInRange.delete(this))
                }, this.qRm = () => {
                    EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), this.PRm && this.kRm(!1), this.EIe &&
                        ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(this.EIe.GetPbDataId(), this
                            .Entity.Id, 1)
                }, this.$xf = () => this.PRm && MotorcycleRailComponent_1.AllRailsThatPlayerInRange.has(this)
        }
        OnInitData(e) {
            e = e.GetParam(MotorcycleRailComponent_1)[0];
            return this.LEf = e.EnableConditions, this.Nxf = e.MaxAngle, e.MotorSlideDtName && (this.Brg = e
                .MotorSlideDtName), this.EIe = this.Entity.GetComponent(0), !!this.EIe && (this.Wxf(), !0)
        }
        OnInit() {
            return this.Hte = this.Entity.GetComponent(218), this.zie = ModelManager_1.ModelManager.GameSplineModel
                ?.LoadAndGetSplineComponent(this.EIe.GetPbDataId(), this.Entity.Id, 1), !(!this.zie?.IsValid() || (
                        this.Hnr = ModelManager_1.ModelManager.GameSplineModel?.GetSplineActorBySplineId(this.EIe
                            .GetPbDataId()), !this.Hnr?.IsValid()) || this.Hnr.SplineData?.Type !== IComponent_1
                    .ESplineType.MotorSlide)
        }
        OnStart() {
            this.Entity.GetComponent(93) && !EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.OnMyPlayerInOutRangeLocal, this.kRm) && EventSystem_1.EventSystem
                .AddWithTargetUseHoldKey(this, this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this
                    .kRm);
            var e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(this.Entity.Id);
            return e && !EventSystem_1.EventSystem.HasWithTarget(e, EventDefine_1.EEventName.RemoveEntity, this
                .qRm) && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, e, EventDefine_1.EEventName
                    .RemoveEntity, this.qRm), !0
        }
        OnActivate() {
            this.Entity.GetComponent(93) || this.kRm(!0)
        }
        OnEnd() {
            return this.qRm(), !0
        }
        Wxf() {
            this.Hxf.length = 0, this.Hxf.push(this.$xf, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .RailMoveCheckerCheckVehicleNotReverseMove, MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent,
                    MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation), this.jxf.length = 0, this.jxf
                .push(MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove,
                    MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .RailMoveCheckerCheckAngleBetweenVehicleUpAndRailUp, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckAngleBetweenVehicleForwardAndRailTangent,
                    MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .RailMoveCheckerCheckAngleBetweenVehicleVelocityAndRailTangent, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft, MotorcycleRailMoveUtils_1
                    .MotorcycleRailMoveUtils.RailMoveCheckerCheckRelativeLocation), this.zGf.length = 0, this.zGf
                .push(MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckVehicleNotReverseMove,
                    MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.RailMoveCheckerCheckRailLenLeft)
        }
        GetIsRailEnable() {
            return !(!this.zie?.IsValid() || !this.Hnr?.IsValid() || this.EIe?.GetRemoveState() || this.Hte && !this
                .Hte?.GetIsSceneInteractionLoadCompleted() || this.LEf && !LevelGeneralController_1
                .LevelGeneralController.CheckConditionNew(this.LEf, void 0, LevelGeneralContextDefine_1
                    .EntityContext.Create(this.Entity.Id)))
        }
        CheckIsRailCanJumpEnter(e) {
            return this.CheckIsRailCanJumpEnterAtDirection(e, !0) || this.CheckIsRailCanJumpEnterAtDirection(e, !1)
        }
        CheckIsRailCanJumpEnterAtDirection(e, t, i) {
            var o, l, s, r;
            return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this
                    .GetRailSplineCurve()) && this.krg && (s = (l = this.krg.JumpToRailConfig)
                    .EnterRailCondition, (r = i ?? this.FCg ?? (this.FCg = new MotorcycleRailMoveDefine_1
                        .RailMoveContext))
                    .RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel
                    .IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .CalcRailMoveTargetNotAdvanceBySpeed(r, l.ParabolaMoveConfig.MinSpeedAlongRail, l
                        .ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1
                .MotorcycleRailMoveUtils.ExecCheckList(r, s, this.Hxf, 2 <= (ModelManager_1.ModelManager.SundryModel
                        ?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0),
                    "CheckIsRailCanJumpEnterAtDirection")
        }
        CheckIsRailCanDirectlyEnter(e) {
            return this.CheckIsRailCanDirectlyEnterAtDirection(e, !0) || this
                .CheckIsRailCanDirectlyEnterAtDirection(e, !1)
        }
        CheckIsRailCanDirectlyEnterAtDirection(e, t, i) {
            var o, l, s, r;
            return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this
                .GetRailSplineCurve()) && this.krg && (s = (l = this.krg.DirectlyEnterRailConfig)
                .EnterRailCondition, !(this.GetDistanceToRail(e) > l.MaxAbsorbDist)) && ((r = i ?? this
                    .FCg ?? (this.FCg = new MotorcycleRailMoveDefine_1.RailMoveContext))
                .RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel
                .IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                .CalcRailMoveTargetNotAdvanceBySpeed(r, l.LinearMoveConfig.MinSpeed, l.LinearMoveConfig
                    .MaxSpeed))) && MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.ExecCheckList(r, s, this
                .Hxf, 2 <= (ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(
                    MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0),
                "CheckIsRailCanDirectlyEnterAtDirection")
        }
        CheckIsRailCanSwitch(e) {
            return this.CheckIsRailCanSwitchAtDirection(e, !0) || this.CheckIsRailCanSwitchAtDirection(e, !1)
        }
        CheckIsRailCanSwitchAtDirection(e, t, i) {
            var o, l, s, r;
            return !!(this.zie?.IsValid() && this.Hnr?.IsValid() && this.GetIsRailEnable() && (o = this
                    .GetRailSplineCurve()) && this.krg && (s = (l = this.krg.SwitchRailConfig)
                    .EnterRailCondition, (r = i ?? this.FCg ?? (this.FCg = new MotorcycleRailMoveDefine_1
                        .RailMoveContext))
                    .RailSpline = o, r.IsForward = t, e(r.SourceLoc, r.SourceRot, r.SourceVel)) && (r.SourceVel
                    .IsNearlyZero(1) && r.SourceVel.Reset(), MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                    .CalcRailMoveTargetAdvanceBySpeed(r, l.ParabolaMoveConfig.Duration, l.ParabolaMoveConfig
                        .MinSpeedAlongRail, l.ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1
                .MotorcycleRailMoveUtils.ExecCheckList(r, s, this.jxf, 2 <= (ModelManager_1.ModelManager.SundryModel
                        ?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0),
                    "CheckIsRailCanSwitchAtDirection")
        }
        CheckIsRailCanJumpAlongAtDirection(e, t, i) {
            var o, l, s;
            return !(!this.zie?.IsValid() || !this.Hnr?.IsValid()) && !!this.GetIsRailEnable() &&
                t instanceof MotorcycleAccelerateAlongRailMoveData_1.MotorcycleAccelerateAlongRailMoveData && t
                .RelatedRail === this && !t.IsFinishMove && !!((o = this.GetRailSplineCurve()) && this.krg && (l =
                    this.krg.JumpAlongRailConfig, (s = i ?? this.FCg ?? (this.FCg =
                        new MotorcycleRailMoveDefine_1.RailMoveContext))
                    .RailSpline = o, s.IsForward = t.GetIsMoveAlongSplineForward(), e(s.SourceLoc, s.SourceRot,
                        s.SourceVel)) && (s.SourceVel.IsNearlyZero(1) && s.SourceVel.Reset(),
                    MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.CalcRailMoveTargetAdvanceBySpeed(s, l
                        .ParabolaMoveConfig.Duration, l.ParabolaMoveConfig.MinSpeedAlongRail, l
                        .ParabolaMoveConfig.MaxSpeedAlongRail))) && MotorcycleRailMoveUtils_1
                .MotorcycleRailMoveUtils.ExecCheckList(s, void 0, this.zGf, 2 <= (ModelManager_1.ModelManager
                    .SundryModel?.GetModuleDebugLevel(MotorcycleRailMoveDefine_1.MOTOR_RAIL_MOVE_DEBUG_KEY) ?? 0
                    ), "CheckIsRailCanJumpAlongAtDirection")
        }
        GetDistanceToRail(e) {
            return this.zie?.IsValid() && this.Hnr?.IsValid() ? MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                .GetDistanceFromTargetToRail(this.zie, e) : -1
        }
        GetRelativeSideOfTarget(e) {
            if (this.zie?.IsValid() && this.Hnr?.IsValid()) return MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils
                .GetRailRelativeSideOfTarget(this.zie, e)
        }
        GetRailSplineComp() {
            if (this.zie?.IsValid() && this.Hnr?.IsValid()) return this.zie
        }
        GetRailSplineCurve() {
            return this.r1g || (this.zie?.IsValid() && this.Hnr?.IsValid() ? (this.r1g = new SplineCurve_1
                .SplineCurve, this.r1g.Init(this.zie.SplineCurves.Position, this.zie.SplineCurves
                    .ReparamTable.Points, this.zie.SplineCurves.Rotation, this.zie.SplineCurves.Scale), this
                .r1g.SetSplineTransform(Transform_1.Transform.Create(this.zie.D_GetSocketTransform(void 0)),
                    !0), this.r1g) : void 0)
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
            return this.Brg
        }
        GetRailMoveConfig() {
            return this.krg
        }
        InitRailMoveConfig(e) {
            this.krg || (this.krg = new MotorcycleRailMoveConfigs_1.MotorcycleRailMoveConfig),
                MotorcycleRailMoveUtils_1.MotorcycleRailMoveUtils.UpdateRailMoveConfig(this.Brg, this.krg, e),
                void 0 !== this.Nxf && (this.krg.DirectlyEnterRailConfig.EnterRailCondition
                    .MaxAngleBetweenForwardAndRailTangent = this.Nxf, this.krg.JumpToRailConfig.EnterRailCondition
                    .MaxAngleBetweenForwardAndRailTangent = this.Nxf)
        }
    };
MotorcycleRailComponent.AllRailsThatPlayerInRange = new Set, MotorcycleRailComponent = MotorcycleRailComponent_1 =
    __decorate([(0, RegisterComponent_1.RegisterComponent)(352)], MotorcycleRailComponent), exports
    .MotorcycleRailComponent = MotorcycleRailComponent;
//# sourceMappingURL=MotorcycleRailComponent.js.map
