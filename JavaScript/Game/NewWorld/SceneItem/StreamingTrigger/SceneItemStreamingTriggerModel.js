"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneItemStreamingTriggerModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class SceneItemStreamingTriggerModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Triggers = void 0;
        this.TimerHandle = void 0
    }
    OnInit()
    {
        return !0
    }
    OnClear()
    {
        return this.TimerHandle?.Remove();
        this.TimerHandle = void 0;
        this.Triggers?.clear(), !(this.Triggers = void 0)
    }
}
exports.SceneItemStreamingTriggerModel = SceneItemStreamingTriggerModel;
//# sourceMappingURL=SceneItemStreamingTriggerModel.js.map
