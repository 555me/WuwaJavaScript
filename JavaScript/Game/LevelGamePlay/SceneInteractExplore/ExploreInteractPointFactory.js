"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExploreInteractPointFactory = void 0;
const SceneInteractPointDefine_1 = require("../SceneInteract/Point/SceneInteractPointDefine");
ExploreInteractPoint_1 = require("./ExploreInteractPoint");
class ExploreInteractPointFactory extends SceneInteractPointDefine_1.SceneInteractPointFactory
{
    CreateTyped(e)
    {
        return new ExploreInteractPoint_1.ExploreInteractPoint(e)
    }
}
exports.ExploreInteractPointFactory = ExploreInteractPointFactory;
//# sourceMappingURL=ExploreInteractPointFactory.js.map
