"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevSkillSlotItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevUtils_1 = require("../RoleDevUtils");
class RoleDevSkillSlotItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.Mmo = 0, this.Wft = 0, this.dxd = 0, this.mxd = 0, this.fxd = !
            1, this.gxd = !1, this.NTt = void 0, this.PWd = () => {
                this.NTt?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISpriteTransition],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.PWd]
        ]
    }
    Refresh(i) {
        i && (this.dFe = i.RoleId, this.Mmo = i.SkillNodeId, this.Wft = i.CurrentLevel, this.dxd = i
            .NormalTargetLevel, this.mxd = i.PerfectTargetLevel, this.gxd = 0 === RoleDevUtils_1
            .RoleDevUtils.GetRoleTypeTagByRoleId(this.dFe), this._do(), this.Whd(), this.wke(), i =
            ModelManager_1.ModelManager.RoleModel?.IsRoleOwned(this.dFe) ?? !1, this.GetButton(3)
            ?.SetSelfInteractive(i))
    }
    _do() {
        if (!this.gxd) {
            var e = ConfigManager_1.ConfigManager.RoleSkillConfig?.GetSkillTreeNode(this.Mmo);
            if (e) {
                var t = this.GetUiSpriteTransition(0);
                let i = void 0;
                (i = 0 < e.SkillId ? (ConfigManager_1.ConfigManager.RoleSkillConfig?.GetSkillConfigById(e
                        .SkillId))
                    ?.Icon : e.PropertyNodeIcon) && this.SetSpriteTransitionByPath(i, t)
            }
        }
    }
    Whd() {
        var i, e = this.GetText(2);
        this.gxd ? LguiUtil_1.LguiUtil.SetLocalText(e, "LevelRichText", 1, 10) : this.fxd ? (i =
            `Lv.${this.Wft}/` + this.mxd, this.Wft >= this.mxd ? LguiUtil_1.LguiUtil.SetLocalTextNew(e,
                "RoleProject_SkillLevel01", [i]) : LguiUtil_1.LguiUtil.SetLocalTextNew(e,
                "RoleProject_SkillLevel02", [i])) : (i = `Lv.${this.Wft}/` + this.dxd, this.Wft >= this
            .dxd ? LguiUtil_1.LguiUtil.SetLocalTextNew(e, "RoleProject_SkillLevel01", [i]) : LguiUtil_1
            .LguiUtil.SetLocalTextNew(e, "RoleProject_SkillLevel02", [i]))
    }
    wke() {
        var i = this.gxd,
            e = this.GetSprite(1),
            t = this.GetUiSpriteTransition(0);
        e?.SetUIActive(i), t?.RootUIComp.SetUIActive(!i), t && t.RootUIComp.SetChangeColor(i, t.RootUIComp
            .changeColor)
    }
    SetIsPerfectPlan(i) {
        this.fxd = i
    }
    SetClickCallback(i) {
        this.NTt = i
    }
}
exports.RoleDevSkillSlotItem = RoleDevSkillSlotItem;
//# sourceMappingURL=RoleDevSkillSlotItem.js.map
