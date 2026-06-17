"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckGolemHackingId = void 0;
const UiManager_1 = require("../../Ui/UiManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckGolemHackingId extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, a)
    {

        var r = UiManager_1.UiManager.GetViewByName("GolemHackingGameView");
        return !!r && Number(e.LimitParams.get("ID")) === r.GetConfigId()
    }
}
exports.LevelConditionCheckGolemHackingId = LevelConditionCheckGolemHackingId;
//# sourceMappingURL=LevelConditionCheckGolemHacking.js.map
