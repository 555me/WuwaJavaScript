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
        this.Npv = new Map
    }
    AcquireMpcParam(e, r)
    {
        this.Npv.set(e, r)
    }
    ReleaseMpcParamIfOwner(e, r)
    {
        return this.Npv.get(e) === r && (this.Npv.delete(e), !0)
    }
    OnLeaveLevel()
    {
        return this.Npv.clear(), !0
    }
    OnClear()
    {
        return this.Npv.clear(), !0
    }
}
exports.LevelEffectModel = LevelEffectModel;
//# sourceMappingURL=LevelEffectModel.js.map
