"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemStealthNearbyTrackingLogic = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
class SceneItemStealthNearbyTrackingLogic
{
    constructor(t)
    {
        this.TrackConfigType = "Stealth";
        this.TrackType = 0;
        this.ShowRange = 0;
        this.HideRange = 0;
        this.IconPath = void 0;
        this.IconOffset = Vector_1.Vector.Create(0, 0, 0);
        this.EnableConditionalPerception = !0;
        this.ShowRange = t.ShowRange;
        this.HideRange = t.HideRange;
        this.IconPath = t.Icon, t.IconOffset && (this.IconOffset = Vector_1.Vector.Create(t.IconOffset.X ?? 0, t.IconOffset.Y ?? 0, t.IconOffset.Z ?? 0))
    }
}
exports.SceneItemStealthNearbyTrackingLogic = SceneItemStealthNearbyTrackingLogic;
//# sourceMappingURL=SceneItemStealthNearbyTrackingLogic.js.map
