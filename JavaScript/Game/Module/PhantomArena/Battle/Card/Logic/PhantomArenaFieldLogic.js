"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaFieldLogic = void 0;
const PhantomArenaCardLogic_1 = require("./PhantomArenaCardLogic");
class PhantomArenaFieldLogic extends PhantomArenaCardLogic_1.PhantomArenaCardLogic
{

    CheckFunctionalSettingCondition(t)
    {

        return t ? [!1, ""] : [!0, ""]
    }
    CheckMonsterSettingCondition(t)
    {

        return [!1, "PhantomBattle_1134"]
    }
    OnCheckRecycleSettingConditionFromHead()
    {

        return [!1, "PhantomBattle_1135"]
    }
    OnCheckRecycleSettingConditionFromFunctional()
    {

        return [!1, "PhantomBattle_1135"]
    }
}
exports.PhantomArenaFieldLogic = PhantomArenaFieldLogic;
//# sourceMappingURL=PhantomArenaFieldLogic.js.map
