"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckEntityHasSceneItemAttributeTag = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckEntityHasSceneItemAttributeTag extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, r, t)
    {

        var a = e;
        let n = void 0;
        if (-1e4 === a.EntityId)
        {

            if (!t || 1 !== t.Type || void 0 === t.EntityId) return !1;
            n = ModelManager_1.ModelManager.CreatureModel.GetEntityById(t.EntityId)
        }
        else n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a.EntityId);
        var s = n?.Entity?.GetComponent(220);
        if (s) switch (a.CheckType)
        {

            case 0:
                return s.HasAllTag(a.Tags);
            case 1:
                return s.HasAnyTag(a.Tags);
            case 2:
                return !s.HasAnyTag(a.Tags)
        }
        return !1
    }
}
exports.LevelConditionCheckEntityHasSceneItemAttributeTag = LevelConditionCheckEntityHasSceneItemAttributeTag;
//# sourceMappingURL=LevelConditionCheckEntityHasSceneItemAttributeTag.js.map
