"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballFormationItem = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballRoleBdIconItem_1 = require("./PinballRoleBdIconItem");
class PinballFormationItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.oTp = !1, this.C6C = void 0, this.OnClickRoleBtnCallBack =
            void 0, this.ztC = () => {
                this.OnClickRoleBtnCallBack?.(this.dFe)
            }, this.p6C = () => {
                var i = ModelManager_1.ModelManager.PinballModel.ActivityData;
                i && (this.oTp ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "PinballFilterTrailClickTips") : (i = {
                    ActivityData: i,
                    RoleData: i.GetRoleData(this.dFe)
                }, UiManager_1.UiManager.OpenView("PinballWeaponEquipView", i)))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.SpineSkeletonAnimationComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [6, UE.UIText],
            [8, UE.UIText],
            [10, UE.UITexture],
            [9, UE.UIButtonComponent],
            [11, UE.UIItem],
            [12, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.ztC],
            [9, this.p6C]
        ]
    }
    async OnBeforeStartAsync() {
        this.C6C = new PinballRoleBdIconItem_1.PinballRoleBdIconItem, await this.C6C.CreateThenShowByActorAsync(
            this.GetItem(7)
            .GetOwner())
    }
    RefreshItem(i) {
        this.dFe = i, this.GetItem(11)
            .SetUIActive(this.dFe <= 0), this.P3l(), this.U5t(), this.a8l()
    }
    P3l() {
        var i, e;
        this.dFe <= 0 ? this.GetItem(1)
            .SetUIActive(!1) : (i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(this
                .dFe)) && ((e = [])
                .push(this.SetSpineAssetByPath(i.SpineAtlasPath, i.SpineSkeletonDataPath, this.GetSpine(3))), e
                .push(this.SetSpineAssetByPath(i.SpineAtlasPath, i.SpineSkeletonDataPath, this.GetSpine(2))),
                Promise.all(e)
                .then(() => {
                    this.GetItem(1)
                        .SetUIActive(!0), this.GetSpine(2)
                        .SetAnimation(0, "Idle_Fight", !0), this.GetSpine(3)
                        .SetAnimation(0, "Idle_Fight", !0)
                }))
    }
    U5t() {
        var i, e, t;
        this.dFe <= 0 ? (this.GetItem(4)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetTexture(12)
            .SetUIActive(!1)) : (t = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(
            this.dFe)) && (this.oTp = t.IsTrail, this.GetItem(4)
            .SetUIActive(this.oTp), this.GetItem(5)
            .SetUIActive(!0), this.GetTexture(12)
            .SetUIActive(!0), i = ConfigManager_1.ConfigManager.RoleConfig?.GetRoleConfig(t.RoleId)) && (
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), i.Name), this.C6C?.RefreshItem(t.Bd), this
            .oTp ? this.GetText(8)
            .SetText("Lv." + t.InitLevelId) : this.GetText(8)
            .SetText("Lv." + ModelManager_1.ModelManager.PinballModel.GetRoleLevel(this.dFe)), i =
            ConfigManager_1.ConfigManager.PinballConfig.GetPinballClassConfigById(t.PinballClass[0]), t =
            ResourceSystem_1.ResourceSystem.Load(i.HoverBigIcon, UE.Texture), (e = this.GetTexture(12)
                .GetOwner()
                .GetComponentByClass(UE.UITextureTransitionComponent.StaticClass()))
            .SetStateTexture(1, t), e.SetStateTexture(2, t), t = ResourceSystem_1.ResourceSystem.Load(i
                .BigIcon, UE.Texture), e.SetStateTexture(0, t))
    }
    a8l() {
        var i;
        this.dFe <= 0 ? this.GetButton(9)
            .RootUIComp.SetUIActive(!1) : this.oTp ? (i = ConfigManager_1.ConfigManager.PinballConfig
                .GetPinballRoleConfigById(this.dFe), i = ConfigManager_1.ConfigManager.PinballConfig
                .GetPinballWeaponConfigById(i.InitWeapon), this.GetButton(9)
                .RootUIComp.SetUIActive(!0), this.SetTextureByPath(i.Icon, this.GetTexture(10))) : !(i =
                ModelManager_1.ModelManager.PinballModel.GetRoleWeapon(this.dFe)) || i.Id <= 0 ? this.GetButton(
                9)
            .RootUIComp.SetUIActive(!1) : (this.GetButton(9)
                .RootUIComp.SetUIActive(!0), this.SetTextureByPath(i.Icon, this.GetTexture(10)))
    }
}
exports.PinballFormationItem = PinballFormationItem;
//# sourceMappingURL=PinballFormationItem.js.map
