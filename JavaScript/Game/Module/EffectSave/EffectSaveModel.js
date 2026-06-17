"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.EffectSaveModel = void 0;
const UE = require("ue");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
class EffectSaveModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.TempTransform = new UE.TransformDouble;
        this.TempPosition = new UE.VectorDouble;
        this.TempRotation = new UE.Rotator;
        this.EffectSaveMap = new Map
    }
    OnInit()
    {

        return this.EffectSaveMap.clear(), !0
    }
}
exports.EffectSaveModel = EffectSaveModel;
//# sourceMappingURL=EffectSaveModel.js.map
