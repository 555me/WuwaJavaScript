"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelEventDestroyDynamicEntities = void 0;
const EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventDestroyDynamicEntities extends LevelGeneralBase_1.LevelEventBase
{
    constructor()
    {
        super(...arguments);
        this.ulp = 0;
        this.clp = !1
    }
    ExecuteInGm(e, t)
    {
        this.FinishExecute(!0)
    }
    ExecuteNew(e, t)
    {
        if (e && "VisionDisplay" === e.DestroyEntitiesConfig.Type)
        {
            this.ulp = 0;
            this.clp = !0;
            for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
            {
                var s = i.Entity;
                s && s?.GetComponent(49) && (this.ulp++, EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName.VisionSummonEndByAction, () =>
                {
                    this.ulp--;
                    this.dlp()
                }))
            }
            this.clp = !1;
            this.dlp()
        }
    }
    dlp()
    {
        this.clp || this.ulp <= 0 && (this.ulp = 0; this.FinishExecute(!0))
    }
}
exports.LevelEventDestroyDynamicEntities = LevelEventDestroyDynamicEntities;
//# sourceMappingURL=LevelEventDestroyDynamicEntities.js.map
