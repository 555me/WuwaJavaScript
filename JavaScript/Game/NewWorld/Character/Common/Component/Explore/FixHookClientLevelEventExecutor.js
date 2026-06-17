"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FixHookClientLevelEventExecutor = void 0;
const LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine");
LevelGeneralController_1 = require("../../../../../LevelGamePlay/LevelGeneralController");
class FixHookClientLevelEventExecutor
{

    static b4g(e, t)
    {

        switch (e)
        {

            case 0:
                return t?.ClientHookActionConfig?.HookActions;
            case 1:
                return t?.ClientHookActionConfig?.ExitHookActions;
            case 2:
                return t?.ClientHookActionConfig?.FinishActions
        }
    }
    static ExecuteHookActions(e, t)
    {

        var l = t.GetHookInteractConfig();
        e = FixHookClientLevelEventExecutor.b4g(e, l);
        e && 0 !== e.length && (l = t.Entity.Id, LevelGeneralController_1.LevelGeneralController.ExecuteActionsNew(e, LevelGeneralContextDefine_1.EntityContext.Create(l)))
    }
}
exports.FixHookClientLevelEventExecutor = FixHookClientLevelEventExecutor;
//# sourceMappingURL=FixHookClientLevelEventExecutor.js.map
