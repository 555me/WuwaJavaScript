"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildBottomPanel = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class VillageInfrBuildBottomPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.P7C = !1, this.e0t = new ButtonItem_1.ButtonItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ]
    }
    PLr() {
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
    }
    A7C() {
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.r_u)
    }
    async OnBeforeStartAsync() {
        this.tPf(), await this.i3e()
    }
    tPf() {
        var t = this.OpenParam;
        this.tJl = t.SelectType, this.r_u = t.SelectId, this.P7C = t.IsDelivery
    }
    async i3e() {
        await this.e0t.CreateThenShowByActorAsync(this.GetButton(8)
            .GetOwner())
    }
    OnStart() {
        this.Refresh()
    }
    Refresh(t) {
        t && (this.OpenParam = t, this.tPf()), this.pmt(), this.Nqe(), this.ew1(), this.U7C(), this.ZGe()
    }
    pmt() {
        2 !== this.tJl ? this.GetItem(0)
            .SetUIActive(!1) : (this.GetItem(0)
                .SetUIActive(!0), this.GetText(1)
                .ShowTextNew(this.A7C()
                    .Name))
    }
    Nqe() {
        var t, e, i;
        2 === this.tJl ? this.r_u >= ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel() ? this
            .GetItem(3)
            .SetUIActive(!1) : (this.GetItem(3)
                .SetUIActive(!0), [i, t] = [...this.A7C()
                    .Requirement.entries()
                ][0], e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(i), i = ModelManager_1.ModelManager
                .InventoryModel.GetItemCountByConfigId(i), this.SetTextureByPath(e.Icon, this.GetTexture(4)),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "VillageInfr_Village_Quantityprops", i, t)
                ) : !(e = ModelManager_1.ModelManager.VillageInfrModel)
            .GetTreeIsUnlock(this.r_u) || e.GetTreeIsComplete(this.r_u) ? this.GetItem(3)
            .SetUIActive(!1) : (this.GetItem(3)
                .SetUIActive(!0), [i, t] = [...this.PLr()
                    .Requirement.entries()
                ][0], e = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(i), i = ModelManager_1.ModelManager
                .InventoryModel.GetItemCountByConfigId(i), this.SetTextureByPath(e.Icon, this.GetTexture(4)),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "VillageInfr_Village_Quantityprops", i, t))
    }
    ew1() {
        2 === this.tJl ? this.GetItem(6)
            .SetUIActive(this.r_u >= ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel()) : this
            .GetItem(6)
            .SetUIActive(!1)
    }
    U7C() {
        var t;
        2 === this.tJl ? this.GetItem(7)
            .SetUIActive(!1) : (t = ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(this.r_u), this
                .GetItem(7)
                .SetUIActive(t?.Status === Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete))
    }
    ZGe() {
        2 === this.tJl ? this.D7C() : this.x7C()
    }
    D7C() {
        var t = ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp();
        this.e0t.SetRedDotVisible(t), this.e0t.SetEnableClick(!0), this.P7C ? t ? this.e0t.SetShowText(
            "VillageInfr_Tree_Achieve") : (this.e0t.SetShowText("VillageInfr_Tree_InsufficientItem"), this
            .e0t.SetEnableClick(!1)) : this.e0t.SetShowText("VillageInfr_Village_Go")
    }
    x7C() {
        var t = ModelManager_1.ModelManager.VillageInfrModel,
            e = t.GetTreeData(this.r_u);
        this.e0t.SetRedDotVisible(t.GetCanTreeLevelUp(this.r_u)), this.e0t.SetEnableClick(!0), t
            .GetTreeIsUnlock(this.r_u) ? t.GetCanTreeLevelUp(this.r_u) ? this.P7C ? (this.e0t.SetShowText(
                "VillageInfr_Tree_Achieve"), this.e0t.SetEnableClick(e?.Status !== Protocol_1.Aki.Protocol
                .d8C.Proto_InfrV2StatusComplete)) : this.e0t.SetShowText("VillageInfr_Tree_Tobuilt") : this
            .P7C ? (this.e0t.SetShowText("VillageInfr_Tree_InsufficientItem"), this.e0t.SetEnableClick(!1)) :
            this.e0t.SetShowText("VillageInfr_Tree_Tobuilt") : this.e0t.SetShowText("VillageInfr_Tree_Locking")
    }
    SetBottomBtnClickCb(t) {
        this.e0t.SetFunction(t)
    }
}
exports.VillageInfrBuildBottomPanel = VillageInfrBuildBottomPanel;
//# sourceMappingURL=VillageInfrBuildBottomPanel.js.map
