"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckEntitiesExist = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine");
class LevelConditionCheckEntitiesExist extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, n, ...t)
    {
        var i = e;
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 79, "[CheckEntitiesExist] conditionInfo为空"), !1;
        var r;
        e = t[0];
        o = this.YEv(e);
        let a = !0;
        for (const l of i.EntityIds)
        {
            let e = !1;
            if ((e = o !== l && (((r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l))?.Valid && r?.Entity?.Valid) ?? !1)) !== i.IsExist)
            {
                a = !1;
                break
            }
            if (e && i.IsFinishLoading)
                if (!ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l)?.Entity?.IsInit)
                {
                    a = !1;
                    break
                }
        }
        return a
    }
    YEv(e)
    {
        if (e)
        {
            e = LevelGeneralContextDefine_1.GeneralContext.ExtractContext(e, 10);
            if (e && e.EventName === EventDefine_1.EEventName.RemoveEntity) return e.Params?.[1]?.PbDataId
        }
    }
}
exports.LevelConditionCheckEntitiesExist = LevelConditionCheckEntitiesExist;
//# sourceMappingURL=LevelConditionCheckEntitiesExist.js.map
