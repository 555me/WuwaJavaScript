"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrMissionListItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class VillageInfrMissionListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = 0, this.r_u = 0, this.HOi = new SmallItemGrid_1.SmallItemGrid, this.GGt = () => {
            UiManager_1.UiManager.OpenView("QuestView", this.xe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.GGt]
        ]
    }
    OnStart() {
        this.HOi.Initialize(this.GetItem(0).GetOwner()), this.HOi.BindOnCanExecuteChange(() => !1), this.HOi.BindOnExtendToggleClicked(e => {
            e = e.Data;
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e[0].ItemId)
        })
    }
    Refresh(e, r, i) {
        this.xe = e.Id, this.r_u = e.SelectId, this.P5e(), this.jqe(), this.zao()
    }
    P5e() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.xe);
        e && this.GetText(1).ShowTextNew(e.TidName)
    }
    jqe() {
        var e = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(this.xe);
        if (e) {
            e = e.RewardId;
            if (e) {
                const r = [...ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u).Requirement.keys()][0];
                var e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e).find(e => e[0].ItemId === r);
                e ? (e = {
                    Type: 4,
                    Data: e,
                    ItemConfigId: r
                }, this.HOi.Apply(e)) : this.HOi.SetActive(!1)
            } else this.HOi.SetActive(!1)
        }
    }
    zao() {
        var e = ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(this.xe);
        this.GetButton(2).RootUIComp.SetUIActive(!e)
    }
}
exports.VillageInfrMissionListItem = VillageInfrMissionListItem;
//# sourceMappingURL=VillageInfrMissionListItem.js.map