"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WuWaGoGridController = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    WuWaGoUtil_1 = require("../WuWaGoUtil"),
    WuWaGoActorMoveHelper_1 = require("./WuWaGoActorMoveHelper");
class WuWaGoGridController {
    constructor(r) {
        this.Grid = r
    }
    CreateRelocationRequest(r) {
        var e = Vector_1.Vector.Create(this.Grid.Coordinate),
            r = Vector_1.Vector.Create(r);
        return {
            GridController: this,
            Grid: this.Grid,
            StartCoordinate: e,
            TargetCoordinate: r,
            OldKey: WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(e),
            TargetKey: WuWaGoUtil_1.WuWaGoUtil.GetCoordinateKeyByVector(r),
            Participants: this.Grid.SnapshotMoveParticipants()
        }
    }
    BuildWorldMoveTargets(e) {
        var r = e.Participants.map(r => r.CreateWorldMoveTarget?.(e))
            .filter(r => !!r);
        return WuWaGoActorMoveHelper_1.WuWaGoActorMoveHelper.BuildGridMoveTargets(e.Grid, void 0, void 0, r)
    }
}
exports.WuWaGoGridController = WuWaGoGridController;
//# sourceMappingURL=WuWaGoGridController.js.map
