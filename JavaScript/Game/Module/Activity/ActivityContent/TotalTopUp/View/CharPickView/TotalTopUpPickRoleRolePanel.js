"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpPickRoleRolePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    RoleDescribeComponent_1 = require("../../../../../Gacha/GachaMainView/RoleDescribeComponent"),
    SpineRoleGachaPoolItem_1 = require("../../../../../Gacha/GachaMainView/SpineRoleGachaPoolItem"),
    TotalTopUpDefine_1 = require("../../TotalTopUpDefine");
class TotalTopUpPickRoleRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$hu = new Map, this.mWt = void 0, this.ko_ = 0, this.j7g = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            i = (this.mWt = new RoleDescribeComponent_1.RoleDescribeComponent, this.mWt.CreateByActorAsync(this
                .GetItem(1)
                .GetOwner()));
        e.push(i), await Promise.all(e), this.mWt?.SetUiActive(!0), this.mWt?.SetLookBtnActive(!0), this.mWt &&
            (this.mWt.OnClickLookCallback = () => {
                this.j7g?.()
            })
    }
    Refresh(e) {
        var i;
        e.CurrentRoleId <= 0 || (this.ko_ = e.CurrentRoleId, this.j7g = e.PreviewAllRoles, this.dkg(e
                .CurrentRoleId), this.mWt?.Update(e.CurrentRoleId), i = e.CurrentRoleChainNum, this.GetItem(
                6)
            ?.SetUIActive(!e.CurrentRoleOwned), this.GetItem(2)
            ?.SetUIActive(e.CurrentRoleOwned), this.NFg(e.CurrentIsFullChain), this.GetText(5)
            ?.SetText(i.toString()))
    }
    async dkg(e) {
        const i = this.$hu.get(e);
        if (!i) {
            var o = ConfigManager_1.ConfigManager.TotalTopUpConfig?.GetRoleViewConfigByRoleIdOrItemId(e);
            if (!o) return void TotalTopUpDefine_1.TotalTopUpUtil.Error(
                "TotalTopUpPickRoleRolePanel.RefreshRoleSpineItem 找不到角色卡池配置", ["RoleId", e]);
            o = o.SpinePrefabResource;
            if (!o || 0 === o.length) return void TotalTopUpDefine_1.TotalTopUpUtil.Error(
                "TotalTopUpPickRoleRolePanel.RefreshRoleSpineItem 角色卡池配置缺少SpinePrefabResource", [
                    "RoleId", e
                ]);
            TotalTopUpDefine_1.TotalTopUpUtil.Debug(
                "TotalTopUpPickRoleRolePanel.RefreshRoleSpineItem 创建Spine角色", ["RoleId", e], ["Resource", o]
                );
            const i = new SpineRoleGachaPoolItem_1.SpineRoleGachaPoolItem(4);
            await i.CreateByResourceIdAsync(o, this.GetItem(0)), i.SetUiActive(!0), i.SetDescUiActive(!1), this
                .$hu.set(e, i)
        }
        this.mkg(this.ko_)
    }
    mkg(o) {
        this.$hu.forEach((e, i) => {
            i = i === o;
            e.SetUiActive(i), i && e.RefreshAnimation()
        })
    }
    NFg(e) {
        var i = this.GetText(3),
            i = (i?.SetChangeColor(e, i.changeColor), this.GetSprite(4)),
            i = (i?.SetChangeColor(e, i.changeColor), this.GetText(5));
        i?.SetChangeColor(e, i.changeColor)
    }
}
exports.TotalTopUpPickRoleRolePanel = TotalTopUpPickRoleRolePanel;
//# sourceMappingURL=TotalTopUpPickRoleRolePanel.js.map
