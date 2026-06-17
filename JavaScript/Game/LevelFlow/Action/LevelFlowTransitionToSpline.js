"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowTransitionToSpline = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    VehiclePathMoveController_1 = require("../../NewWorld/Vehicle/Controller/VehiclePathMoveController"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowTransitionToSpline extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.TraceLength = 1e3, this.TraceStartOffset = 500, this.yem =
            0
    }
    Init(e) {
        return this.pDe = e, this
    }
    OnExecute() {
        var e, o;
        this.pDe ? (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.pDe.EntityId))
            ?.IsInit && e.Entity ? (e = e.Entity)
            .GetComponent(253) ? (o = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this
                    .pDe.SplineId, e.Id, 1)
                .D_GetTransformAtDistanceAlongSpline(0, 1), o = Transform_1.Transform.Create(o), this.pDe
                .SnapToWall && this.POm(o), (o = VehiclePathMoveController_1.VehiclePathMoveController
                    .CreateMotorcycleMoveToTask(e, o, this.pDe.Speed)) ? (o.CurveInfo.SplineId = -this.pDe
                    .SplineId, o.NeedSync = !1, o.SimulateRotation = this.pDe.SimulateRotation ?? !1, o
                    .KeepForward = this.pDe.KeepForward ?? !1, o.OnMoveEndHandle = e => {
                        this.FinishExecute(e)
                    }, VehiclePathMoveController_1.VehiclePathMoveController.AddSplineMoveTask(o)) : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("LevelFlow", 58, "CreateMotorcycleMoveToTask failed"), this
                    .FinishExecute(!1))) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelFlow", 58,
                "[MoveWithSpline]实体没有MoveComp", ["PbDataId", e.Id]), this.FinishExecute(!1)) : (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("LevelFlow", 58, "[MoveWithSpline]实体无效", ["PbDataId", this.pDe
                    .EntityId
                ]), this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "[LevelFlowTransitionToSpline]Param is undefined"), this.FinishExecute(!1))
    }
    POm(e) {
        var o = UE.NewObject(UE.TraceSphereElement.StaticClass()),
            r = (o.bIsSingle = !0, o.bIgnoreSelf = !0, o.WorldContextObject = GlobalData_1.GlobalData.World, o
                .Radius = 30, o.bTraceComplex = !1, o.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldStatic), o.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery
                    .WorldStaticIgnoreBullet), this.TraceStartOffset),
            t = this.TraceLength,
            i = Vector_1.Vector.Create(),
            l = (e.GetRotation()
                .RotateVector(Vector_1.Vector.UpVectorProxy, i), Vector_1.Vector.Create()),
            r = (i.GetSafeNormal(l), l.MultiplyEqual(r), l.AdditionEqual(e.GetLocation()), Vector_1.Vector
                .Create()),
            i = (i.GetSafeNormal(r), r.MultiplyEqual(-t), r.AdditionEqual(e.GetLocation()), TraceElementCommon_1
                .TraceElementCommon.SetStartLocation(o, l), TraceElementCommon_1.TraceElementCommon
                .SetEndLocation(o, r), TraceElementCommon_1.TraceElementCommon.SphereTrace(o, "BuildWallSpline")
                );
        i && o.HitResult && (t = Vector_1.Vector.Create(), TraceElementCommon_1.TraceElementCommon
            .GetImpactPoint(o.HitResult, 0, t), l = Vector_1.Vector.Create(), TraceElementCommon_1
            .TraceElementCommon.GetImpactNormal(o.HitResult, 0, l), l.Multiply(this.yem, l), t
            .AdditionEqual(l), e.SetLocation(t))
    }
}
exports.LevelFlowTransitionToSpline = LevelFlowTransitionToSpline;
//# sourceMappingURL=LevelFlowTransitionToSpline.js.map
