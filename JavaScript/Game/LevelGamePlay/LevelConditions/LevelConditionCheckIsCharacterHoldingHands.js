"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckIsCharacterHoldingHands = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckIsCharacterHoldingHands extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, a)
    {

        var r;
        return !!e && !!(r = this.m7u(e.Target)) && !!(r = r.Entity?.GetComponent(330)) && e.IsHoldingHands === (0 !== r.GetRoleState())
    }
    m7u(e)
    {

        switch (e.Type)
        {

            case "Entity":
                return ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityId);
            case "Player":
                return ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            default:
                return
        }
    }
}
exports.LevelConditionCheckIsCharacterHoldingHands = LevelConditionCheckIsCharacterHoldingHands;
//# sourceMappingURL=LevelConditionCheckIsCharacterHoldingHands.js.map
