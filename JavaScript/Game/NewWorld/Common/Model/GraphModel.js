"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GraphModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class GraphModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.SceneItemGraphs = void 0
    }
    OnInit()
    {
        return this.SceneItemGraphs = new Map, !0
    }
    OnClear()
    {
        return this.SceneItemGraphs?.clear(), !(this.SceneItemGraphs = void 0)
    }
}
exports.GraphModel = GraphModel;
//# sourceMappingURL=GraphModel.js.map
