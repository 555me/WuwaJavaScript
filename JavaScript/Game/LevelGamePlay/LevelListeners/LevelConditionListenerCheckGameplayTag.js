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
        super(...arguments), this.Ldp = void 0, this.xie = (e, t) => {
            t?.Valid && this.bdp(t), e?.Valid && this.wdp(e), this.Pdp(!0)
        }, this.p71 = (e, t) => {
            this.Pdp(!0)
        }
    }
    OnListen(e, t, i) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie), ModelManager_1
            .ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (this.wdp(ModelManager_1.ModelManager
                .SceneTeamModel.GetCurrentEntity), this.Pdp(!1))
    }
    wdp(e) {
        e?.Valid && e.Entity.GetComponent(221)
            ?.AddTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo
                .GameplayTag), this.p71)
    }
    bdp(e) {
        e?.Valid && e.Entity.GetComponent(221)
            ?.RemoveTagAddOrRemoveListener(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.ListeningInfo
                .GameplayTag), this.p71)
    }
    Pdp(e) {
        var t, i;
        ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && (i = ModelManager_1.ModelManager
            .SceneTeamModel.GetCurrentEntity.Entity.GetComponent(221)) && (t = GameplayTagUtils_1
            .GameplayTagUtils.GetTagIdByName(this.ListeningInfo.GameplayTag), i = i.HasTag(t), this.Ldp !==
            i) && (this.Ldp = i, e) && this.Callback?.()
    }
    OnUnListen() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), ModelManager_1
            .ModelManager.SceneTeamModel?.GetCurrentEntity?.Valid && this.bdp(ModelManager_1.ModelManager
                .SceneTeamModel.GetCurrentEntity)
    }
}
exports.LevelConditionListenerCheckGameplayTag = LevelConditionListenerCheckGameplayTag;
//# sourceMappingURL=LevelConditionListenerCheckGameplayTag.js.map
