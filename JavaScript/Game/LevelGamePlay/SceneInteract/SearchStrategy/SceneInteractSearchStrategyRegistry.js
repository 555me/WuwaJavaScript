"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractSearchStrategyRegistry = void 0;
const ExploreInteractSearchStrategy_1 = require("../../SceneInteractExplore/ExploreInteractSearchStrategy");
PlacedExploreInteractPointSearchStrategy_1 = require("../../SceneInteractExplorePlaced/PlacedExploreInteractPointSearchStrategy");
class SceneInteractSearchStrategyRegistry
{
    static GetStrategyByType(e)
    {
        return this.uqv.get(e)
    }
    static Clear()
    {
        for (const e of this.uqv.values()) e.Dispose();
        this.uqv.clear()
    }
}(exports.SceneInteractSearchStrategyRegistry = SceneInteractSearchStrategyRegistry).uqv = new Map([[1, new PlacedExploreInteractPointSearchStrategy_1.PlacedExploreInteractPointSearchStrategy], [0, new ExploreInteractSearchStrategy_1.ExploreInteractSearchStrategy]]);
//# sourceMappingURL=SceneInteractSearchStrategyRegistry.js.map
