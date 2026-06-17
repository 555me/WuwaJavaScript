"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourMapModel = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GeneralLogicTreeUtil_1 = require("../../../GeneralLogicTree/GeneralLogicTreeUtil"),
    MapUtil_1 = require("../../../Map/MapUtil"),
    MotorParkourDefine_1 = require("./MotorParkourDefine");
class MotorParkourMapModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Vnr = void 0, this.kG = 1, this.Qzu = Vector2D_1.Vector2D.Create(), this.hGf =
            0, this.Q8m = Vector2D_1.Vector2D.Create(), this.CTn = Vector2D_1.Vector2D.Create(), this
            .EndPointOffset = Vector2D_1.Vector2D.Create(), this.EndPointRotator = new UE.Rotator, this
            .SplinePoints = UE.NewArray(UE.Vector2D), this.PathTakenSplinePoints = UE.NewArray(UE.Vector2D)
    }
    InitSplinePoints(t, e, i, r, o) {
        this.kG = e, this.Qzu = i, Global_1.Global.BaseCharacter ? (this.Vnr = ModelManager_1.ModelManager
                .GameSplineModel.LoadAndGetSplineComponent(t, Global_1.Global.BaseCharacter.EntityId, 1), this
                .Vnr ? (this.hGf = this.Vnr.GetDistanceAlongSplineAtSplinePoint(0), this.hGf = this.Vnr
                    .GetDistanceAlongSplineAtSplinePoint(r), e = this.Vnr.GetDistanceAlongSplineAtSplinePoint(
                    o), this.GetSplinePoints(e, this.SplinePoints, this.hGf === e), i = this.SplinePoints.Get(
                        this.SplinePoints.Num() - 1), this.EndPointOffset.Set(i.X, i.Y), r = this.Vnr
                    .D_GetArriveTangentAtSplinePoint(o, 1), this.EndPointRotator.Yaw = -(Math.atan2(r.Y, r.X) *
                        MathUtils_1.MathUtils.RadToDeg + MotorParkourDefine_1
                        .MOTORPARKOUR_WORLD_TO_UI_ROTATION_REVISE_ANGLE)) : Log_1.Log.CheckError() && Log_1.Log
                .Error("MotorParkour", 71, "摩托车跑酷spline获取失败", ["SplineId", t])) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("MotorParkour", 71, "当前角色实体不存在，样条线组件无法绑定角色实体")
    }
    GetPathTakenSplinePoints() {
        var t, e;
        return this.Vnr && (t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation()) && (t = this
                .Vnr.D_FindInputKeyClosestToWorldLocation(t.ToUeVector()), t = this.Vnr
                .GetDistanceAlongSplineAtSplineInputKey(t), this.GetSplinePoints(t, this.PathTakenSplinePoints),
                e = (0, puerts_1.$ref)(0), this.Vnr.D_GetLocationAndKeyAtDistanceAlongSpline(t, 1, e)), this
            .PathTakenSplinePoints
    }
    GetSplinePoints(t, e, i = !1) {
        var r, o;
        this.Vnr ? (e.Empty(), r = this.Vnr.GetSplineLength(), o = t < this.hGf, i || o ? (this.AddPoints(this
                .hGf, r, e), this.AddPoints(0, t, e)) : this.AddPoints(this.hGf, t, e)) : Log_1.Log
        .CheckError() && Log_1.Log.Error("MotorParkour", 71, "样条线组件不存在")
    }
    AddPoints(e, i, r) {
        if (this.Vnr) {
            let t = e;
            for (; t !== i;) {
                var o = this.Vnr.D_GetLocationAtDistanceAlongSpline(t, 1);
                this.CTn.Set(o.X, o.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn)
                    .Multiply(this.kG, this.Q8m)
                    .Subtraction(this.Qzu, this.Q8m), r.Add(this.Q8m.ToUeVector2D()), t = Math.min(t +
                        MotorParkourDefine_1.SPLINE_DISTANCE_INTERVAL, i)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "样条线组件不存在")
    }
}
exports.MotorParkourMapModel = MotorParkourMapModel;
//# sourceMappingURL=MotorParkourMapModel.js.map
