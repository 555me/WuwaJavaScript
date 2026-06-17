"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowRemoveCueAction = void 0;
const Log_1 = require("../../../Core/Common/Log");
ModelManager_1 = require("../../Manager/ModelManager");
FollowUtils_1 = require("../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils");
LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowRemoveCueAction extends LevelFlowActionBase_1.LevelFlowActionBase
{

    constructor()
    {

        super(...arguments);
        this.EntityId = 0;
        this.IsFloater = !1;
        this.CueIdList = []
    }
    Init(e, o; t = !1)
    {

        return this.EntityId = e;
        this.IsFloater = t;
        this.CueIdList = o, this
    }
    OnExecute()
    {

        let e = void 0;
        if (e = this.IsFloater ? FollowUtils_1.FollowUtils.GetPlayerFollowShooter(ModelManager_1.ModelManager.CreatureModel.GetPlayerId()) : ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.EntityId))
        {

            var o = e.Entity;
            if (o)
            {

                var t = o.GetComponent(241);
                if (t)
                {

                    for (const i of this.CueIdList) t.RemoveCue(i);
                    this.FinishExecute(!0)
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "实体没有BaseGameplayCueComponent", ["EntityId";
this.EntityId]);
                this.FinishExecute(!1)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "未找到实体", ["EntityId";
this.EntityId]);
            this.FinishExecute(!1)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58, "Entity加载超时或已被移除", ["EntityId";
this.EntityId]);
        this.FinishExecute(!1)
    }
}
exports.LevelFlowRemoveCueAction = LevelFlowRemoveCueAction;
//# sourceMappingURL=LevelFlowRemoveCueAction.js.map
