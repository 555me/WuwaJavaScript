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
    constructor(t, e) {
        this.MapId = 0, this.CircleId = 0, this.CircleRoadWaysIds = void 0, this.PathToCircleSplinePoints = UE
            .NewArray(UE.Vector2D), this.Vwf = [], this.Hwf = !0, this.ihg = Vector_1.Vector.Create(), this.hgg =
            new Map, this.RefreshPathToCircleDataInAutoPilot = () => {
                var t = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                if (t) {
                    var e = ModelManager_1.ModelManager.AutoPilotModel?.SplineMoveComp?.CurrentSplineMoveParams
                        ?.CurrentRouteIndex;
                    if (void 0 !== e) {
                        if (e === this.Vwf.length - 1)
                            if (AutoPilotUtil_1.AutoPilotUtil.CheckReachEnd(this.Vwf[e].RoadSpline, t
                                    .ActorLocationProxy, this.ihg)) return void this.RefreshIsInCircle(!0);
                        AutoPilotUtil_1.AutoPilotUtil.ProcessSplinePointsForAutoPilotRoute(this.Vwf[e], this
                            .PathToCircleSplinePoints, t.ActorLocationProxy, this.hgg)
                    }
                }
            }, this.CircleId = t, this.Hwf = e;
        e = AutoPilotCirclesById_1.configAutoPilotCirclesById.GetConfig(t);
        this.MapId = e?.MapId ?? 0, this.CircleRoadWaysIds = e?.WaySplines
    }
    RefreshPathToCircleData() {
        if (!this.Hwf) {
            var t = ModelManager_1.ModelManager.AutoPilotModel?.EnterCircleRoadId;
            if (t) {
                t = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem()
                    .GetRoadWay(t)
                    ?.RoadSpline?.D_GetLocationAtSplinePoint(1, 1);
                if (t) {
                    this.ihg.DeepCopy(t);
                    t = ModelManager_1.ModelManager.AutoPilotModel?.ActorComp;
                    if (t) {
                        var e = ControllerHolder_1.ControllerHolder.TransportController.FindPath(t
                            .ActorLocationProxy, this.ihg, !0, !1, ModelManager_1.ModelManager.AutoPilotModel
                            ?.IsDebugMode);
                        if (e) {
                            this.Vwf.length = 0;
                            var r = e.Roadways.Num();
                            for (let t = 0; t < r; t++) {
                                var i = e.Roadways.Get(t);
                                this.Vwf.push(i), this.hgg.set(i.Id, [])
                            }
                            AutoPilotUtil_1.AutoPilotUtil.GenerateAllSplinePoints(this.Vwf, this
                                    .PathToCircleSplinePoints, t.ActorLocationProxy, this.ihg, this.hgg),
                                ControllerHolder_1.ControllerHolder.AutoPilotController.AddTick(this
                                    .RefreshPathToCircleDataInAutoPilot)
                        }
                    }
                }
            }
        }
    }
    GenerateAutopilotRoute() {
        let t = void 0;
        if (this.Hwf) return this.CircleRoadWaysIds ? t = TransportNetworkController_1.TransportNetworkController
            .GetAssembleAutopilotRoute(this.CircleRoadWaysIds, !0, ModelManager_1.ModelManager.AutoPilotModel
                ?.IsDebugMode) : void 0;
        var e = [];
        for (const r of this.Vwf) e.push(r.Id);
        return t = TransportNetworkController_1.TransportNetworkController.GetAssembleAutopilotRoute(e, !1,
            ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode)
    }
    RefreshIsInCircle(t) {
        this.Hwf !== t && ((this.Hwf = t) && ControllerHolder_1.ControllerHolder.AutoPilotController.RemoveTick(this
            .RefreshPathToCircleDataInAutoPilot), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnCircleStateChange, t))
    }
    GetIsInCircle() {
        return this.Hwf
    }
}
exports.AutoPilotCirclePathResult = AutoPilotCirclePathResult;
//# sourceMappingURL=AutoPilotCirclePathResult.js.map
