"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillTreeSkillItemBase = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoleSkillDefine_1 = require("./RoleSkillDefine"),
    RoleSkillIconItem_1 = require("./RoleSkillIconItem");
class RoleSkillTreeSkillItemBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.pdo = void 0, this.ac = void 0, this.y_g = void 0, this.S_g = void 0, this
            .O$f = !1, this.N8e = () => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSkillTreeNodeToggleClick, this)
            }
    }
    OnStart() {
        this.pdo = new RoleSkillIconItem_1.RoleSkillIconItem(this.GetSkillIconItem(), this.IsIconTexture()),
            this.InitBranchSequencePlayer(), this.SetToggleCallBack(this.N8e)
    }
    InitBranchSequencePlayer() {
        var e = this.GetLeftBranchItem(),
            e = (e && (this.y_g = new LevelSequencePlayer_1.LevelSequencePlayer(e)), this.GetRightBranchItem());
        e && (this.S_g = new LevelSequencePlayer_1.LevelSequencePlayer(e))
    }
    Update(e, t) {
        this.pdo.SetId(e, t), this.Refresh()
    }
    GetRoleId() {
        return this.pdo.GetRoleId()
    }
    GetSkillNodeId() {
        return this.pdo.GetSkillNodeId()
    }
    GetSkillId() {
        return this.pdo.GetSkillId()
    }
    GetUpgradeSkillId() {
        return this.pdo.GetUpgradeSkillId()
    }
    GetSkillTreeNodeConfig() {
        return this.pdo.GetSkillTreeNodeConfig()
    }
    GetSkillConfig() {
        return this.pdo.GetSkillConfig()
    }
    GetUpgradeSkillConfig() {
        return this.pdo.GetUpgradeSkillConfig()
    }
    GetSkillIconItem() {}
    GetLevelText() {}
    GetNameText() {}
    GetLockItem() {}
    GetLeftBranchItem() {}
    GetLeftBranchIcon() {}
    GetRightBranchItem() {}
    GetRightBranchIcon() {}
    GetShowTagItem() {}
    GetShowTagTex() {}
    GetStrongArrowUpItem() {}
    HasActiveBranchItem() {
        return this.GetLeftBranchItem()
            ?.IsUIActiveSelf() || (this.GetRightBranchItem()
                ?.IsUIActiveSelf() ?? !1)
    }
    Refresh() {
        this.pdo.Refresh(), this.RefreshName(), this.RefreshLevel(), this.RefreshState(), this
            .RefreshSkillBranch(), this.RefreshShowTag()
    }
    RefreshName() {
        var e, t, i = this.GetNameText();
        i && (e = this.GetUpgradeSkillConfig(), t = this.GetSkillConfig(), e = e || t, t = ConfigManager_1
            .ConfigManager.RoleSkillConfig.GetSkillTypeNameLocalText(e.SkillType)) && i.SetText(t)
    }
    RefreshLevel() {
        var e = this.GetRoleId(),
            t = this.GetSkillNodeId(),
            e = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeLevel(e, t),
            i = this.GetLevelText();
        i && (t = ConfigManager_1.ConfigManager.RoleSkillConfig.GetRoleSkillMaxLevelBySkillNodeId(t), LguiUtil_1
            .LguiUtil.SetLocalTextNew(i, "RoleSkillTreeLevelText", e, t))
    }
    SetToggleCallBack(e) {
        this.pdo.SetToggleCallBack(e)
    }
    SetToggleState(e, t = !1) {
        this.pdo.SetToggleState(e, t)
    }
    GetSkillIconToggleItem() {
        return this.pdo.GetToggleItem()
    }
    RefreshState() {
        var e, t = this.GetLockItem(),
            i = this.GetStrongArrowUpItem();
        this.ac = ModelManager_1.ModelManager.RoleModel.GetRoleSkillTreeNodeState(this.GetRoleId(), this
            .GetSkillNodeId()), 1 === this.ac ? (t?.SetUIActive(!0), i?.SetUIActive(!1)) : 3 === this.ac ? (
            t?.SetUIActive(!1), i?.SetUIActive(!1)) : 2 === this.ac && (e = ModelManager_1.ModelManager
            .RoleModel.GetRoleSkillTreeNodeConsumeSatisfied(this.GetRoleId(), this.GetSkillNodeId()), t
            ?.SetUIActive(!1), i?.SetUIActive(e))
    }
    OnOtherNodeLevelChange() {
        3 !== this.ac && (this.pdo.RefreshState(), this.RefreshState())
    }
    OnSelfNodeLevelChange() {
        this.pdo.RefreshState(), this.RefreshLevel(), this.RefreshState()
    }
    OnNodeLevelChange(e) {
        e === this.GetSkillNodeId() ? this.OnSelfNodeLevelChange() : this.OnOtherNodeLevelChange()
    }
    GetType() {}
    IsIconTexture() {
        return !1
    }
    GetState() {
        return this.ac
    }
    TriggerToggle() {
        this.N8e()
    }
    RefreshShowTag() {
        var e, t, i = this.GetShowTagItem(),
            s = this.GetShowTagTex();
        i && s && (ModelManager_1.ModelManager.RoleModel.IsShowSkillShowTag ? 1 === (e = this.GetSkillConfig()
                ?.SkillShowTagType ?? 0) ? (i.SetUIActive(!0), t = ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath(RoleSkillDefine_1.RECOMMEND_SKILL_SHOW_TAG_RESOURCE_ID),
                this.SetTextureByPath(t, s)) : 2 === e ? (i.SetUIActive(!0), t = ConfigManager_1
                .ConfigManager.UiResourceConfig.GetResourcePath(RoleSkillDefine_1
                    .CORE_SKILL_SHOW_TAG_RESOURCE_ID), this.SetTextureByPath(t, s)) : i.SetUIActive(!1) : i
            .SetUIActive(!1))
    }
    RefreshSkillBranch(e = !1) {
        var t, i, s, h = this.GetLeftBranchItem(),
            r = this.GetRightBranchItem();
        this.dug() ? (s = this.GetRoleId(), t = this.GetSkillNodeId(), i = ModelManager_1.ModelManager.RoleModel
            .GetRoleCurrentBranchIndex(s), e && this.y_g && this.S_g ? (h?.SetUIActive(!0), r?.SetUIActive(!
                    0), this.y_g.StopCurrentSequence(!1, !0), this.S_g.StopCurrentSequence(!1, !0), this.y_g
                .PlayLevelSequenceByName(0 === i ? "Start" : "Close", !0), this.S_g.PlayLevelSequenceByName(
                    0 !== i ? "Start" : "Close", !0)) : (this.oWg(), h?.SetUIActive(0 === i), r
                ?.SetUIActive(0 !== i)), (e = 0 === i ? this.GetLeftBranchIcon() : this
            .GetRightBranchIcon()) && (i = ModelManager_1.ModelManager.RoleModel
                .GetSkillNodeCurrentBranchId(s, t), s = ConfigManager_1.ConfigManager.RoleConfig
                .GetSkillBranchConfigById(i), this.SetSpriteByPath(s.Icon, e, !1))) : (h?.SetUIActive(!1), r
            ?.SetUIActive(!1))
    }
    oWg() {
        this.y_g?.PlayLevelSequenceByName("Start"), this.y_g?.EndSequenceLastFrame("Start"), this.S_g
            ?.PlayLevelSequenceByName("Start"), this.S_g?.EndSequenceLastFrame("Start")
    }
    dug() {
        var e = this.GetRoleId(),
            t = this.GetSkillNodeId();
        return 0 !== e && 0 !== t && this.O$f && ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(e) &&
            ModelManager_1.ModelManager.RoleModel.IsSkillNodeHasBranch(t)
    }
    OnSkillBranchChanged() {
        this.dug() && this.RefreshSkillBranch(!0)
    }
    SetSkillBranchEnable(e) {
        this.O$f = e
    }
}
exports.RoleSkillTreeSkillItemBase = RoleSkillTreeSkillItemBase;
//# sourceMappingURL=RoleSkillTreeSkillItemBase.js.map
