"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionListenerCheckGameplayTag = void 0;
const GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelListenerBase_1 = require("./LevelListenerBase");
class LevelConditionListenerCheckGameplayTag extends LevelListenerBase_1.LevelListenerBase {
    constructor() {
        super(...arguments), this.Frp = void 0, this.xie = (e, t) => {
            t?.Valid && this.Nrp(t), e?.Valid && this.Vrp(e), this.Hrp(!0)
        }, this.p71 = (e, t) => {
            this.Hrp(!0)
        }
    }
    OnListen(e, t, i) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (this.Vrp(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity), this.Hrp(!1))
    }
    Vrp(e) {
        e?.Valid && e.Entity.GetComponent(220)?.AddTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag), this.p71)
    }
    Nrp(e) {
        e?.Valid && e.Entity.GetComponent(220)?.RemoveTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag), this.p71)
    }
    Hrp(e) {
        var t, i;
        ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(220)) && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag), i = i.HasTag(t), this.Frp !== i) && (this.Frp = i, e) && this.Callback?.()
    }
    OnUnListen() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && this.Nrp(ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
    }
}
exports.LevelConditionListenerCheckGameplayTag = LevelConditionListenerCheckGameplayTag;
//# sourceMappingURL=LevelConditionListenerCheckGameplayTag.js.map