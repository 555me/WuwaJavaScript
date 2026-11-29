"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemNearbyTrackingLogicFactory = void 0;
const SceneItemAudioPointNearbyTrackingLogic_1 = require("./SceneItemAudioPointNearbyTrackingLogic");
SceneItemCompassNearbyTrackingLogic_1 = require("./SceneItemCompassNearbyTrackingLogic");
SceneItemIconNearbyTrackingLogic_1 = require("./SceneItemIconNearbyTrackingLogic");
SceneItemStealthNearbyTrackingLogic_1 = require("./SceneItemStealthNearbyTrackingLogic");
class SceneItemNearbyTrackingLogicFactory
{
    static Create(e, c, r)
    {
        var a = c.TrackingType;
        switch (a.Type)
        {
            case "Icon":
                return new SceneItemIconNearbyTrackingLogic_1.SceneItemIconNearbyTrackingLogic(e, a, !0 === c.IsEnbaleWhileHoming, r);
            case "AudioPoint":
                return new SceneItemAudioPointNearbyTrackingLogic_1.SceneItemAudioPointNearbyTrackingLogic(a);
            case "Compass":
                return new SceneItemCompassNearbyTrackingLogic_1.SceneItemCompassNearbyTrackingLogic(e, a);
            case "Stealth":
                return new SceneItemStealthNearbyTrackingLogic_1.SceneItemStealthNearbyTrackingLogic(a)
        }
    }
}
exports.SceneItemNearbyTrackingLogicFactory = SceneItemNearbyTrackingLogicFactory;
//# sourceMappingURL=SceneItemNearbyTrackingLogicFactory.js.map
