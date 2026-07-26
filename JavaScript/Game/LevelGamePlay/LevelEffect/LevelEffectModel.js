"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEffectModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
class LevelEffectModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.Fdv = new Map
    }
    AcquireMpcParam(e, r)
    {
        this.Fdv.set(e, r)
    }
    ReleaseMpcParamIfOwner(e, r)
    {
        return this.Fdv.get(e) === r && (this.Fdv.delete(e), !0)
    }
    OnLeaveLevel()
    {
        return this.Fdv.clear(), !0
    }
    OnClear()
    {
        return this.Fdv.clear(), !0
    }
}
exports.LevelEffectModel = LevelEffectModel;
//# sourceMappingURL=LevelEffectModel.js.map
