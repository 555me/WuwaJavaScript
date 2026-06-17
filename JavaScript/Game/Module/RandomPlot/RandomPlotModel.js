"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RandomPlotModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class RandomPlotModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.RandomPlotMap = new Map;
        this.InstanceTriggerGroupMap = new Map;
        this.InstanceConditionMap = void 0
    }
}
exports.RandomPlotModel = RandomPlotModel;
//# sourceMappingURL=RandomPlotModel.js.map
