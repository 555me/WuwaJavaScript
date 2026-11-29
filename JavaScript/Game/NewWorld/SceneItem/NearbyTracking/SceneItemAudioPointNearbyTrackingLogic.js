"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemAudioPointNearbyTrackingLogic = void 0;
class SceneItemAudioPointNearbyTrackingLogic
{
    constructor(t)
    {
        this.TrackConfigType = "AudioPoint";
        this.TrackType = 1;
        this.ShowRange = 0;
        this.HideRange = 0;
        this.AudioPointNearRadius = 0;
        this.AudioPointMiddleRadius = 0;
        this.AudioPointFarRadius = 0;
        this.ShowRange = t.FarRadius;
        this.HideRange = t.FarRadius;
        this.AudioPointNearRadius = t.NearRadius;
        this.AudioPointMiddleRadius = t.MiddleRadius;
        this.AudioPointFarRadius = t.FarRadius
    }
}
exports.SceneItemAudioPointNearbyTrackingLogic = SceneItemAudioPointNearbyTrackingLogic;
//# sourceMappingURL=SceneItemAudioPointNearbyTrackingLogic.js.map
