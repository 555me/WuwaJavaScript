"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckIsTargetHoldElementalBox = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGamePlayUtils_1 = require("../LevelGamePlayUtils");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckIsTargetHoldElementalBox extends LevelGeneralBase_1.LevelConditionBase
{
    CheckNew(e, l, a)
    {
        if (!e) return !1;
        l = this.MES(e, l, a);
        let r = void 0 !== l;
        return r && (void 0 !== e.TargetElementalType && l.ElementalType !== e.TargetElementalType || void 0 !== e.ElementalBoxId && l.ElementalBoxId !== e.ElementalBoxId) && (r = !1), e.IsHolding ? r : !r
    }
    MES(e, l, a)
    {
        return "Player" === e.Target.Type ? ModelManager_1.ModelManager.ElementalCasketModel.PlayerElementalCoreData : (e = LevelGamePlayUtils_1.LevelGamePlayUtils.GetEntityHandleByCheckTargetEntityConfig(e.Target, l, a)?.Entity)?.Valid ? e.GetComponent(389)?.GetElementalCoreData() : void 0
    }
}
exports.LevelConditionCheckIsTargetHoldElementalBox = LevelConditionCheckIsTargetHoldElementalBox;
//# sourceMappingURL=LevelConditionCheckIsTargetHoldElementalCore.js.map
