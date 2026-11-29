"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractPointFactoryRegistry = void 0;
const ExploreInteractPointFactory_1 = require("../../SceneInteractExplore/ExploreInteractPointFactory");
PlacedExploreInteractPointFactory_1 = require("../../SceneInteractExplorePlaced/PlacedExploreInteractPointFactory");
class SceneInteractPointFactoryRegistry
{
    static Create(e)
    {
        return this.tsS.get(e.GetInteractPointType()).Create(e)
    }
}(exports.SceneInteractPointFactoryRegistry = SceneInteractPointFactoryRegistry).tsS = new Map([[0, new ExploreInteractPointFactory_1.ExploreInteractPointFactory], [1, new PlacedExploreInteractPointFactory_1.PlacedExploreInteractPointFactory]]);
//# sourceMappingURL=SceneInteractPointFactoryRegistry.js.map
