"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckEntitiesExist = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEntitiesExist extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, r)
    {

        var a = e;
        if (!a) return !1;
        let t = !0;
        for (const i of a.EntityIds)
        {

            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i);
            s = (n?.Valid && n?.Entity?.Valid) ?? !1;
            if (s !== a.IsExist)
            {

                t = !1;
                break
            }
            if (s && a.IsFinishLoading && !n?.Entity?.IsInit)
            {

                t = !1;
                break
            }
        }
        return t
    }
}
exports.LevelConditionCheckEntitiesExist = LevelConditionCheckEntitiesExist;
//# sourceMappingURL=LevelConditionCheckEntitiesExist.js.map
