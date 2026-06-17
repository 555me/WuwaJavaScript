"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopProjectSkillSlotItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleSkillDefine_1 = require("../../RoleSkill/RoleSkillDefine"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil");
class RoleDevelopProjectSkillSlotItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Pe = void 0, this.PWd = () => {
            var e;
            this.Pe && (e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillTreeNode(this.Pe
                .SkillNodeId), e = {
                RoleId: this.Pe.RoleId,
                SkillNodeIndex: e?.NodeIndex ?? ConfigManager_1.ConfigManager.RoleDevConfig
                    .GetDefaultSkillNodeIndex()
            }, UiManager_1.UiManager.OpenView("RoleSkillMergeView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISpriteTransition],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UITexture]
        ], this.BtnBindInfo = [
            [3, this.PWd]
        ]
    }
    Refresh(e) {
        this.Pe = e, this.Og()
    }
    Og() {
        var i = this.Pe,
            l = RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(i.RoleId),
            t = this.GetText(2);
        this.GetSprite(1)
            .SetUIActive(l);
        this.GetUiSpriteTransition(0)
            .RootUIComp.SetUIActive(!l);
        var r = this.GetSprite(0),
            r = (r?.SetChangeColor(l, r.changeColor), i.CurrentLevel);
        if (l) LguiUtil_1.LguiUtil.SetLocalText(t, "LevelRichText", r, i.TargetLevel), this.GetItem(4)
            .SetUIActive(!1);
        else {
            var l = i.TargetLevel,
                a = `Lv.${r}/` + l,
                l = (l <= r ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "RoleProject_SkillLevel01", a) : LguiUtil_1
                    .LguiUtil.SetLocalTextNew(t, "RoleProject_SkillLevel02", a), ConfigManager_1.ConfigManager
                    .RoleSkillConfig.GetSkillTreeNode(i.SkillNodeId));
            let e = "";
            e = 0 < l.SkillId ? ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(l.SkillId)
                .Icon : l.PropertyNodeIcon, this.SetSpriteTransitionByPath(e, this.GetUiSpriteTransition(0)),
                this.I9p(l.SkillId)
        }
        r = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(i.RoleId);
        this.GetButton(3)
            .SetSelfInteractive(r)
    }
    I9p(e) {
        var i = this.GetItem(4),
            l = this.GetTexture(5),
            e = ConfigManager_1.ConfigManager.RoleSkillConfig.GetSkillConfigById(e)
            .SkillShowTagType ?? 0;
        i.SetUIActive(0 !== e), 1 === e ? (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                RoleSkillDefine_1.RECOMMEND_SKILL_SHOW_TAG_RESOURCE_ID), this.SetTextureByPath(i, l)) : 2 ===
            e && (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(RoleSkillDefine_1
                .CORE_SKILL_SHOW_TAG_RESOURCE_ID), this.SetTextureByPath(i, l))
    }
}
exports.RoleDevelopProjectSkillSlotItem = RoleDevelopProjectSkillSlotItem;
//# sourceMappingURL=RoleDevelopProjectSkillSlotItem.js.map
