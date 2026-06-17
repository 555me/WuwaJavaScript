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
        this.ahp = 0;
        this.hhp = !1
    }
    ExecuteInGm(e, t)
    {

        this.FinishExecute(!0)
    }
    ExecuteNew(e, t)
    {

        if (e && "VisionDisplay" === e.DestroyEntitiesConfig.Type)
        {

            this.ahp = 0;
            this.hhp = !0;
            for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
            {

                var s = i.Entity;
                s && s?.GetComponent(48) && (this.ahp++, EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName.VisionSummonEndByAction, () =>
                {

                    this.ahp--;
                    this.lhp()
                }))
            }
            this.hhp = !1;
            this.lhp()
        }
    }
    lhp()
    {

        this.hhp || this.ahp <= 0 && (this.ahp = 0; this.FinishExecute(!0))
    }
}
exports.LevelEventDestroyDynamicEntities = LevelEventDestroyDynamicEntities;
//# sourceMappingURL=LevelEventDestroyDynamicEntities.js.map
