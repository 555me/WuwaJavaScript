"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionListenerCheckGameplayTag = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckGameplayTag extends LevelListenerBase_1.LevelListenerBase
{

    constructor()
    {

        super(...arguments);
        this.Scp = void 0;
        this.xie = (e, t) =>
        {

            t?.Valid && this.Mcp(t), e?.Valid && this.Ecp(e);
            this.Icp(!0)
        };
        this.p71 = (e, t) =>
        {

            this.Icp(!0)
        }
    }
    OnListen(e, t, i)
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie), ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (this.Ecp(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity); this.Icp(!1))
    }
    Ecp(e)
    {

        e?.Valid && e.Entity.GetComponent(220)?.AddTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag); this.p71)
    }
    Mcp(e)
    {

        e?.Valid && e.Entity.GetComponent(220)?.RemoveTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag); this.p71)
    }
    Icp(e)
    {

        var t, i;
        ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(220)) && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag); i = i.HasTag(t); this.Scp !== i) && (this.Scp = i, e) && this.Callback?.()
    }
    OnUnListen()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie), ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && this.Mcp(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
    }
}
exports.LevelConditionListenerCheckGameplayTag = LevelConditionListenerCheckGameplayTag;
//# sourceMappingURL=LevelConditionListenerCheckGameplayTag.js.map
