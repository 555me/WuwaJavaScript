"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotFindPathResult = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Stack_1 = require("../../../Core/Container/Stack"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotFindPathResult {
    constructor() {
        this.MapId = 0, this.TargetPoint = Vector_1.Vector.Create(), this.StartPoint = Vector_1.Vector.Create(), this.EndPoint = Vector_1.Vector.Create(), this.$Jf = Vector_1.Vector.Create(), this.Roadways = [], this.SplinePoints = UE.NewArray(UE.Vector2D), this.Hce = 0, this.Mkf = !1, this.azf = new Map, this.gtg = new Stack_1.Stack, this.xZf = !1, this.$8m = !1, this.j8m = 0
    }
    get PlayerPoint() {
        return ModelManager_1.ModelManager.AutoPilotModel?.ActorComp?.ActorLocationProxy ?? Vector_1.Vector.ZeroVectorProxy
    }
    GetIsShowStartPoint() {
        return !(ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() || this.$8m || this.GetIsShowPlayerToTargetLine())
    }
    GetIsShowEndPoint() {
        return !this.GetIsShowPlayerToTargetLine()
    }
    GetIsShowHighLightLine() {
        return !this.GetIsShowPlayerToTargetLine()
    }
    GetIsShowPlayerToStartLine() {
        return this.GetIsShowStartPoint() && !this.GetIsShowPlayerToTargetLine()
    }
    GetIsShowEndToTargetLine() {
        return this.GetIsShowEndPoint() && !this.GetIsShowPlayerToTargetLine()
    }
    GetIsShowPlayerToTargetLine() {
        return this.Mkf
    }
    GetTrackingPoint() {
        return this.GetIsShowStartPoint() ? this.StartPoint : this.GetIsShowEndPoint() ? this.EndPoint : void 0
    }
    RefreshSplinePoints() {
        this.Ctg(), 0 !== this.Roadways.length && (this.ptg(), this.Hce = AutoPilotUtil_1.AutoPilotUtil.GenerateAllSplinePoints(this.Roadways, this.SplinePoints, this.StartPoint, this.EndPoint, this.azf))
    }
    Ctg() {
        this.azf.forEach(t => {
            t.length = 0, this.gtg.Push(t)
        }), this.azf.clear()
    }
    ptg() {
        for (const t of this.Roadways) this.azf.set(t.Id, this.gtg.Pop() ?? [])
    }
    GetDistSquaredPlayerToEndPoint() {
        return this.j8m
    }
    RefreshHasArriveStartPoint() {
        var t, i;
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsOnNearestRoadway() && 0 !== this.Roadways.length && (t = this.Roadways[0], (i = ModelManager_1.ModelManager.AutoPilotModel?.GetNearestRoadway())?.Roadway?.Id === t.Id || i?.Roadway?.Id === t.OpposingId || AutoPilotUtil_1.AutoPilotUtil.IsNearRoadWay(t, this.PlayerPoint) || (i = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem().GetRoadWay(t.OpposingId)) && AutoPilotUtil_1.AutoPilotUtil.IsNearRoadWay(i, this.PlayerPoint)) ? this.$8m = !0 : this.$8m = !1
    }
    GetHasArriveStartPoint() {
        return this.$8m
    }
    SetIsShowPlayerToTargetLine(t, i) {
        this.Mkf !== t && (t && Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "直接连接玩家和目标点", ["reason", i]), this.Mkf = t)
    }
    RefreshData(t, i, e, s) {
        if (this.MapId = t, this.$Jf.DeepCopy(i), this.TargetPoint.DeepCopy(e), s) {
            this.StartPoint.DeepCopy(s.RoadStartPoint), this.Roadways.length = 0;
            var r = s.Roadways.Num();
            for (let t = 0; t < r; t++) this.Roadways.push(s.Roadways.Get(t));
            this.EndPoint.DeepCopy(s.RoadEndPoint), this.RefreshSplinePoints(), this.Hce < ModelManager_1.ModelManager.AutoPilotModel.GetSplineDistanceThreshold() ? this.SetIsShowPlayerToTargetLine(!0, "样条线距离过短") : (t = Vector_1.Vector.DistSquared2D(this.StartPoint, this.PlayerPoint), i = Vector_1.Vector.DistSquared2D(this.EndPoint, this.TargetPoint), Vector_1.Vector.DistSquared2D(this.PlayerPoint, this.TargetPoint) < t + i ? this.SetIsShowPlayerToTargetLine(!0, "玩家到目标点距离<起点到切入点+切出点到目标点") : (this.SetIsShowPlayerToTargetLine(!1), this.j8m = Vector_1.Vector.DistSquared(this.PlayerPoint, this.EndPoint)))
        } else this.SetIsShowPlayerToTargetLine(!0, "没有找到路径")
    }
    RefreshDataInAutoPilot() {
        this.xZf = !0, this.StartPoint.DeepCopy(this.PlayerPoint), this.j8m = Vector_1.Vector.DistSquared(this.PlayerPoint, this.EndPoint);
        var t = ModelManager_1.ModelManager.AutoPilotModel?.SplineMoveComp?.CurrentSplineMoveParams?.CurrentRouteIndex;
        if (void 0 !== t) {
            if (t === this.Roadways.length - 1)
                if (AutoPilotUtil_1.AutoPilotUtil.CheckReachEnd(this.Roadways[t].RoadSpline, this.StartPoint, this.EndPoint)) return void ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("OnReachEndPoint");
            AutoPilotUtil_1.AutoPilotUtil.ProcessSplinePointsForAutoPilotRoute(this.Roadways[t], this.SplinePoints, this.StartPoint, this.azf)
        }
    }
    GetLastRoadWay() {
        return this.Roadways[this.Roadways.length - 1]
    }
    GenerateAutopilotRoute() {
        if (this.Roadways) {
            var t = [];
            for (const i of this.Roadways) t.push(i.Id);
            return ControllerHolder_1.ControllerHolder.TransportController.GetAssembleAutopilotRoute(t, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode)
        }
    }
    IsNeedRefreshByFindPath(t) {
        var i;
        return this.xZf ? !(this.xZf = !1) : 0 !== this.Roadways.length && (t = Vector_1.Vector.DistSquared(t, this.$Jf), i = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotRoadWayWidthOffset, (i = this.Roadways[0].Width / 2 + i) * i < t)
    }
}
exports.AutoPilotFindPathResult = AutoPilotFindPathResult;
//# sourceMappingURL=AutoPilotFindPathResult.js.map