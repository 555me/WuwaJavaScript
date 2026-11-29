"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemCompassNearbyTrackingLogic = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
SceneItemNearbyTrackingLogic_1 = require("./SceneItemNearbyTrackingLogic");
class SceneItemCompassNearbyTrackingLogic
{
    constructor(e, t)
    {
        this.Jh = e;
        this.TrackConfigType = "Compass";
        this.TrackType = 0;
        this.ShowRange = 0;
        this.HideRange = 0;
        this.IconPath = void 0;
        this.IconOffset = Vector_1.Vector.Create(0, 0, 0);
        this.CompassNearbyShowRange = void 0;
        this.CompassNearbyHideRange = void 0;
        this.CompassDetectVehicleTypes = void 0;
        this.ShowRange = t.ShowRange;
        this.HideRange = t.HideRange;
        e = t.IconTrackingConfig;
        e && (this.CompassNearbyShowRange = e.ShowRange; this.CompassNearbyHideRange = e.HideRange, e.TexturePath && (this.IconPath = (0, SceneItemNearbyTrackingLogic_1.getNearbyTrackingTexturePath)(e.TexturePath)), e.UiOffset) && this.IconOffset.FromConfigVector(e.UiOffset), t.VehicleTypes && (this.CompassDetectVehicleTypes = t.VehicleTypes)
    }
    OnEnd()
    {
        ControllerHolder_1.ControllerHolder.TreasureHuntController.RemoveCompassTrack(this.Jh.Id)
    }
}
exports.SceneItemCompassNearbyTrackingLogic = SceneItemCompassNearbyTrackingLogic;
//# sourceMappingURL=SceneItemCompassNearbyTrackingLogic.js.map
