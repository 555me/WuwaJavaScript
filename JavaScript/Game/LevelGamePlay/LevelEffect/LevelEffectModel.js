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
        this.O1v = new Map
    }
    AcquireMpcParam(e, r)
    {
        this.O1v.set(e, r)
    }
    ReleaseMpcParamIfOwner(e, r)
    {
        return this.O1v.get(e) === r && (this.O1v.delete(e), !0)
    }
    OnLeaveLevel()
    {
        return this.O1v.clear(), !0
    }
    OnClear()
    {
        return this.O1v.clear(), !0
    }
}
exports.LevelEffectModel = LevelEffectModel;
//# sourceMappingURL=LevelEffectModel.js.map
