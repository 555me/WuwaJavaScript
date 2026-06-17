"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrMissionListItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SmallItemGrid_1 = require("../../../Common/SmallItemGrid/SmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class VillageInfrMissionListItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.xe = 0, this.Xy = 0, this.r_u = 0, this.HOi = new SmallItemGrid_1
            .SmallItemGrid, this.GGt = () => {
                var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
                    .QuestAccessPath;
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(e[this.Xy]), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.VillageInfrMissionItemClick)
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
        this.HOi.Initialize(this.GetItem(0)
            .GetOwner()), this.HOi.BindOnCanExecuteChange(() => !1), this.HOi.BindOnExtendToggleClicked(
        e => {
            e = e.Data;
            ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e[0].ItemId)
        })
    }
    Refresh(e, t, r) {
        this.xe = e.Id, this.Xy = r, this.r_u = e.SelectId, this.P5e(), this.jqe(), this.zao()
    }
    P5e() {
        var e = ConfigManager_1.ConfigManager.SkipInterfaceConfig.GetAccessPathConfig(this.xe);
        this.GetText(1)
            .ShowTextNew(e.Description)
    }
    jqe() {
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u),
            t = [...e.Requirement.keys()][0],
            r = e.FinishCondition[this.Xy],
            e = e.ItemNum[this.Xy],
            t = {
                Type: 4,
                Data: [{
                    ItemId: t,
                    IncId: 0
                }, e],
                ItemConfigId: t,
                BottomText: e.toString(),
                IsReceivedVisible: ModelManager_1.ModelManager.VillageInfrModel.GetTreeFinishConditions()
                    .includes(r)
            };
        this.HOi.Apply(t)
    }
    zao() {
        var e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u)
            .FinishCondition[this.Xy],
            e = ModelManager_1.ModelManager.VillageInfrModel.GetTreeFinishConditions()
            .includes(e);
        this.GetButton(2)
            .RootUIComp.SetUIActive(!e)
    }
}
exports.VillageInfrMissionListItem = VillageInfrMissionListItem;
//# sourceMappingURL=VillageInfrMissionListItem.js.map
