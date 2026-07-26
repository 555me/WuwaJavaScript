"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BuffModel = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
ModelBase_1 = require("../../../../../../Core/Framework/ModelBase");
class BuffModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.HandlePrefix = 0;
        this.LastHandle = 1;
        this.SQo = new Map
    }
    OnClear()
    {
        return this.SQo.clear(), !0
    }
    Add(e, o)
    {
        this.SQo.set(e, o)
    }
    Get(e)
    {
        return this.SQo.get(e)
    }
    ClearAllDefs()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CombatInfo", 103, "[热更][db_buff.db] 清空解析后缓存", ["清空前条数";
this.SQo.size]);
        this.SQo.clear()
    }
}
exports.BuffModel = BuffModel;
//# sourceMappingURL=CharacterBuffModel.js.map
