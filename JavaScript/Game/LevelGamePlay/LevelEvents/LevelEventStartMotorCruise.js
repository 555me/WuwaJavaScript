"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventStartMotorCruise = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TransportNetworkController_1 = require("../../Module/Transport/TransportNetworkController"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventStartMotorCruise extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.jwu = void 0, this.v0f = e => {
            e || (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 87, "StartMotorCruise:巡航完成"),
                ModelManager_1.ModelManager.AutoPilotModel?.SetIsCanShowSkipBtn(!1), ModelManager_1
                .ModelManager.AutoPilotModel?.ClearTrackingData(), this.FinishExecute(!0))
        }
    }
    ExecuteNew(e, t) {
        this.jwu = e;
        var r, e = TransportNetworkController_1.TransportNetworkController.GetTransportSystem()
            .GetRoadWay(this.jwu.StartPoint.Spline);
        e ? (r = e.RoadSpline?.D_GetLocationAtSplinePoint(this.jwu.StartPoint.PointId, 1), e = e.RoadSpline
            ?.GetRotationAtSplinePoint(this.jwu.StartPoint.PointId, 1), r && e ? this.kwf(r, e) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("LevelEvent", 87, "巡航起点样条线上的点id不存在", ["PointId", this.jwu
                    .StartPoint.PointId
                ]), this.FinishExecute(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 87,
            "巡航起点样条线id不存在", ["SplineId", this.jwu.StartPoint.Spline]), this.FinishExecute(!1))
    }
    async kwf(e, t) {
        await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle({
            ClientReason: "LevelEventStartMotorCruise",
            TargetPosition: e,
            TargetRotation: t,
            TeleportMode: 0
        }) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelEvent", 87, "StartMotorCruise:传送到起点"), this
        .qwf()) : this.FinishExecute(!1)
    }
    async qwf() {
        var e;
        this.jwu ? (e = TransportNetworkController_1.TransportNetworkController.GetTransportSystem()
                .GetRoadWay(this.jwu.EndPoint.Spline)) ? (e = e.RoadSpline?.D_GetLocationAtSplinePoint(this.jwu
                .EndPoint.PointId, 1)) ? (e = {
                    TargetPos: Vector_1.Vector.Create(e),
                    MapId: ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId
                }, ModelManager_1.ModelManager.AutoPilotModel?.SetIsCanShowSkipBtn(this.jwu.AllowSkip),
                ModelManager_1.ModelManager.AutoPilotModel?.SetTrackingData(e), await ControllerHolder_1
                .ControllerHolder.AutoPilotController.EnterAutoPilot() ? EventSystem_1.EventSystem.Once(
                    EventDefine_1.EEventName.OnAutoPilotStateChange, this.v0f) : this.FinishExecute(!1)) : (
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 87, "巡航终点样条线上的点id不存在", ["PointId", this
                    .jwu.EndPoint.PointId
                ]), this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 87,
                "巡航终点样条线id不存在", ["SplineId", this.jwu.EndPoint.Spline]), this.FinishExecute(!1)) : this
            .FinishExecute(!1)
    }
    ExecuteInGm(e, t) {
        this.FinishExecute(!0)
    }
}
exports.LevelEventStartMotorCruise = LevelEventStartMotorCruise;
//# sourceMappingURL=LevelEventStartMotorCruise.js.map
