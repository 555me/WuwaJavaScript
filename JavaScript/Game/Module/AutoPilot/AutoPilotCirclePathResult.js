"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotCirclePathResult = void 0;
const UE = require("ue"),
    AutoPilotCirclesById_1 = require("../../../Core/Define/ConfigQuery/AutoPilotCirclesById"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TransportNetworkController_1 = require("../Transport/TransportNetworkController"),
    AutoPilotUtil_1 = require("./AutoPilotUtil");
class AutoPilotCirclePathResult {
    constructor(e, t) {
        this.MapId = 0, this.CircleId = 0, this.CircleRoadWaysIds = void 0, this.PathToCircleSplinePoints = UE.NewArray(UE.Vector2D), this._If = [], this.uIf = !0, this.nKf = Vector_1.Vector.Create(), this.azf = new Map, this.CircleId = e, this.uIf = t;
        t = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(e);
        this.MapId = t?.MapId ?? 0, this.CircleRoadWaysIds = t?.WaySplines
    }
    RefreshPathToCircleDataInAutoPilot() {
        var e, t;
        this.uIf || (e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp) && void 0 !== (t = ModelManager_1.ModelManager.AutoPilotModel?.SplineMoveComp?.CurrentSplineMoveParams?.CurrentRouteIndex) && (AutoPilotUtil_1.AutoPilotUtil.ProcessSplinePointsForAutoPilotRoute(this._If[t], this.PathToCircleSplinePoints, e.ActorLocationProxy, this.azf), this.RefreshIsInCircle())
    }
    RefreshPathToCircleData() {
        if (!this.uIf) {
            var e = ModelManager_1.ModelManager.AutoPilotModel?.EnterCircleRoadId;
            if (e) {
                e = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem().GetRoadWay(e)?.RoadSpline?.D_GetLocationAtSplinePoint(1, 1);
                if (e) {
                    this.nKf.DeepCopy(e);
                    e = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                    if (e) {
                        var t = ControllerHolder_1.ControllerHolder.TransportController.FindPath(e.ActorLocationProxy, this.nKf, !0, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode);
                        if (t) {
                            this._If.length = 0;
                            var r = t.Roadways.Num();
                            for (let e = 0; e < r; e++) {
                                var o = t.Roadways.Get(e);
                                this._If.push(o), this.azf.set(o.Id, [])
                            }
                            AutoPilotUtil_1.AutoPilotUtil.GenerateAllSplinePoints(this._If, this.PathToCircleSplinePoints, e.ActorLocationProxy, this.nKf, this.azf)
                        }
                    }
                }
            }
        }
    }
    GenerateAutopilotRoute() {
        let e = void 0;
        if (this.uIf) return this.CircleRoadWaysIds ? e = TransportNetworkController_1.TransportNetworkController.GetAssembleAutopilotRoute(this.CircleRoadWaysIds, !0, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode) : void 0;
        var t = [];
        for (const r of this._If) t.push(r.Id);
        return e = TransportNetworkController_1.TransportNetworkController.GetAssembleAutopilotRoute(t, !1, ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode)
    }
    RefreshIsInCircle() {
        var e = this.RXf();
        this.uIf !== e && (this.uIf = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCircleStateChange, e))
    }
    RXf() {
        var e;
        return !!ModelManager_1.ModelManager.AutoPilotModel?.GetIsOnNearestRoadway() && !!(e = ModelManager_1.ModelManager.AutoPilotModel?.GetNearestRoadway()) && !!(e = e.Roadway) && (this.CircleRoadWaysIds?.includes(e.Id) ?? !1)
    }
    GetIsInCircle() {
        return this.uIf
    }
}
exports.AutoPilotCirclePathResult = AutoPilotCirclePathResult;
//# sourceMappingURL=AutoPilotCirclePathResult.js.map