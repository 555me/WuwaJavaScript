"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrBuildInfoPanel = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    VillageInfrBuildInfoDescItem_1 = require("./VillageInfrBuildInfoDescItem"),
    VillageInfrMissionListItem_1 = require("./VillageInfrMissionListItem");
class VillageInfrBuildInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.B7C = void 0, this.k7C = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UITexture],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIVerticalLayout],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText]
        ]
    }
    PLr() {
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
    }
    A7C() {
        return ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.r_u)
    }
    IVm() {
        return 1 === this.tJl ? this.PLr()
            .Description : 2 === this.tJl ? this.A7C()
            .Description : ""
    }
    q7C() {
        return 1 === this.tJl ? this.PLr()
            .InfoPicturePath : 2 === this.tJl ? this.A7C()
            .InfoPicturePath : ""
    }
    G7C() {
        return 1 === this.tJl && !ModelManager_1.ModelManager.VillageInfrModel.GetTreeIsUnlock(this.r_u)
    }
    tPf() {
        var i = this.OpenParam;
        this.tJl = i.SelectType, this.r_u = i.SelectId
    }
    O7C() {
        this.B7C = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5), () =>
            new VillageInfrMissionListItem_1.VillageInfrMissionListItem)
    }
    F7C() {
        this.k7C = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(9), () =>
            new VillageInfrBuildInfoDescItem_1.VillageInfrBuildInfoDescItem)
    }
    OnStart() {
        this.tPf(), this.O7C(), this.F7C(), this.Refresh()
    }
    Refresh(i) {
        i && (this.OpenParam = i, this.tPf()), this.Oxt(), this.mGe(), this.fZu(), this.Pqe(), this.N7C()
    }
    Oxt() {
        var i;
        this.GetItem(0)
            .SetUIActive(this.G7C()), this.G7C() && (i = this.PLr()
                .LockJumpId, i = "string" == typeof (i = ConfigManager_1.ConfigManager.SkipInterfaceConfig
                    .GetAccessPathConfig(i)
                    .Val1) ? Number(i) : i, i = ModelManager_1.ModelManager.QuestNewModel.GetQuestName(i),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), "VillageInfr_Tree_LockingTips", i))
    }
    mGe() {
        this.G7C() ? this.GetItem(3)
            .SetUIActive(!1) : (this.GetItem(3)
                .SetUIActive(!0), this.GetText(4)
                .ShowTextNew(this.IVm()))
    }
    fZu() {
        this.G7C() ? this.GetVerticalLayout(1)
            .RootUIComp.SetUIActive(!1) : (this.GetVerticalLayout(1)
                .RootUIComp.SetUIActive(!0), this.SetTextureByPath(this.q7C(), this.GetTexture(2)))
    }
    N7C() {
        var i;
        this.G7C() || 2 === this.tJl ? this.B7C.SetActive(!1) : (this.B7C.SetActive(!0), i = this.PLr()
            .QuestAccessPath.map(i => ({
                Id: i,
                SelectId: this.r_u
            })), this.B7C.RefreshByData(i))
    }
    Pqe() {
        if (this.G7C() || 1 === this.tJl) this.GetItem(7)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1);
        else {
            const e = ConfigManager_1.ConfigManager.VillageInfrConfig;
            var i = ModelManager_1.ModelManager.VillageInfrModel.GetAllTreeData()
                .filter(i => i.Status !== Protocol_1.Aki.Protocol.d8C.Proto_InfrV2StatusComplete)
                .sort((i, e) => i.Id - e.Id);
            0 < i.length ? (this.GetItem(7)
                .SetUIActive(!0), this.GetItem(11)
                .SetUIActive(!1), this.k7C.RefreshByData(i.map(i => e.GetInfrTreeBuild(i.Id)
                    .Name))) : (this.GetItem(7)
                .SetUIActive(!1), this.GetItem(11)
                .SetUIActive(!0))
        }
    }
}
exports.VillageInfrBuildInfoPanel = VillageInfrBuildInfoPanel;
//# sourceMappingURL=VillageInfrBuildInfoPanel.js.map
