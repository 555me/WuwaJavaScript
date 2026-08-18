"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckNewbieGuideV2 = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckNewbieGuideV2 extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        return !!e.LimitParams && !!(e = e.LimitParams.get("CheckValue")) && ModelManager_1.ModelManager.PlayerInfoModel.NewbieGuideV2 === ("TRUE" === e)
    }
}
exports.LevelConditionCheckNewbieGuideV2 = LevelConditionCheckNewbieGuideV2;
//# sourceMappingURL=LevelConditionCheckNewbieGuideV2.js.map
