"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlacedExploreInteractPointFactory = void 0;
const SceneInteractPointDefine_1 = require("../SceneInteract/Point/SceneInteractPointDefine");
PlacedExploreInteractPoint_1 = require("./PlacedExploreInteractPoint");
class PlacedExploreInteractPointFactory extends SceneInteractPointDefine_1.SceneInteractPointFactory
{
    CreateTyped(e)
    {
        return new PlacedExploreInteractPoint_1.PlacedExploreInteractPoint(e)
    }
}
exports.PlacedExploreInteractPointFactory = PlacedExploreInteractPointFactory;
//# sourceMappingURL=PlacedExploreInteractPointFactory.js.map
