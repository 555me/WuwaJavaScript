"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
WuWaGoDefine_1 = require("../WuWaGoDefine");
WuWaGoGameData_1 = require("./WuWaGoGameData");
class WuWaGoModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.EnableDebug = !1;
        this.ds0 = void 0
    }
    get GameData()
    {
        return this.ds0 || (this.ds0 = new WuWaGoGameData_1.WuWaGoGameData);
        this.ds0
    }
    InitGameData(e, t)
    {
        return this.GameData.Init(e, t)
    }
    ResetGameData()
    {
        this.ds0?.Reset()
    }
    GetGrid(e)
    {
        return this.GameData.GetGrid(e)
    }
    GetGridById(e)
    {
        return this.GameData.GetGridById(e)
    }
    GetUnitById(e)
    {
        if (e !== WuWaGoDefine_1.INVALID_UNIT_ID) return this.GameData.AllUnits.get(e)
    }
}
exports.WuWaGoModel = WuWaGoModel;
//# sourceMappingURL=WuWaGoModel.js.map
