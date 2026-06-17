"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillAogusita = void 0;
const EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    hideBattleUiChildren = [0, 1, 2, 3, 4, 5, 6, 7, 8, 19, 22, 23, 25],
    PASSIVE_SKILL_ID = 1306666,
    JUMP_FORWARD = 100003,
    JUMP_BACKWARD = 100004;
class SpecialSkillAogusita extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Hte = void 0, this.Nce = void 0, this.cBe = void 0, this.SMd = void 0, this
            .MMd = !1, this.EMd = !0, this.IMd = (e, t) => {
                this.MMd = t, this.SpecialSkillComponent.Entity.Id === ModelManager_1.ModelManager
                    .SceneTeamModel?.GetCurrentEntity?.Entity?.Id && this.TMd(!t)
            }, this.xie = (e, t) => {
                var i = this.SpecialSkillComponent.Entity.Id;
                e.Entity?.Id === i ? this.MMd && this.TMd(!1) : t?.Entity?.Id === i && this.TMd(!0)
            }, this.Jze = () => {
                this.TMd(!0)
            }, this.qsm = e => {
                this.cBe.EndSkill(PASSIVE_SKILL_ID, "触发通用QTE，终止奥古斯塔时停被动技能")
            }, this.tTu = (e, t) => {
                ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillRowNames()
                    .includes(e.toString()) && ![JUMP_FORWARD, JUMP_BACKWARD].includes(e) && this.cBe.EndSkill(
                        PASSIVE_SKILL_ID, "触发公共技能，终止奥古斯塔时停被动技能")
            }
    }
    OnStart() {
        var e, t = this.SpecialSkillComponent.Entity;
        this.Hte = t.GetComponent(3), this.cBe = t.GetComponent(44), this.Hte?.IsRoleAndCtrlByMe && (this.Nce =
                t.GetComponent(69), e = t.GetComponent(221), this.SMd = e?.ListenForTagAddOrRemove(1519720150,
                    this.IMd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie),
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteStart, this.qsm), EventSystem_1
                .EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze)),
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this
                .tTu)
    }
    OnEnd() {
        this.Hte?.IsRoleAndCtrlByMe && this.MMd && this.TMd(!0), this.SMd?.EndTask(), this.SMd = void 0,
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeRole, this.xie) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1.EventSystem.Has(
                EventDefine_1.EEventName.CommonQteStart, this.qsm) && EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CommonQteStart, this.qsm), EventSystem_1.EventSystem.HasWithTarget(this
                .SpecialSkillComponent.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze) &&
            EventSystem_1.EventSystem.RemoveWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1
                .EEventName.CharOnRoleDeadTargetSelf, this.Jze), EventSystem_1.EventSystem.RemoveWithTarget(this
                .SpecialSkillComponent.Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.tTu)
    }
    TMd(e) {
        this.EMd !== e && (this.EMd = e, ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .SetChildrenVisible(13, hideBattleUiChildren, e), this.Nce?.SetOnlyAllowFightInput(!e))
    }
}
exports.SpecialSkillAogusita = SpecialSkillAogusita;
//# sourceMappingURL=SpecialSkillAogusita.js.map
