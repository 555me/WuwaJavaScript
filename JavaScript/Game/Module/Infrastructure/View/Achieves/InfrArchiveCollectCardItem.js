"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrArchiveCollectCardItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiLayerType_1 = require("../../../../Ui/Define/UiLayerType"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    InfrastructureController_1 = require("../../InfrastructureController");
class InfrArchiveCollectCardItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.cTf = 0, this.Y3m = () => {
            var r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetArchiveItemConfig(this.cTf),
                e = 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(r.ItemId);
            r && e && (ModelManager_1.ModelManager.InfrastructureModel.GetArchiveIsUnRead(this.cTf) && InfrastructureController_1.InfrastructureController.RequestInfrArchiveReadRequest([this.cTf]), ControllerHolder_1.ControllerHolder.InfoDisplayController.OpenInfoDisplay(r.InfoDisplayId, void 0, void 0, !1, UiLayerType_1.ELayerType.Pop))
        }, this.z3m = () => {
            var r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetArchiveItemConfig(this.cTf);
            r && SkipTaskManager_1.SkipTaskManager.RunByConfigId(r.AccessPath)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UITexture],
            [9, UE.UIItem],
            [10, UE.UINiagara]
        ], this.BtnBindInfo = [
            [0, this.Y3m],
            [4, this.z3m]
        ]
    }
    Refresh(r) {
        this.cTf = r, this.J3m()
    }
    J3m() {
        var r = ConfigManager_1.ConfigManager.InfrastructureConfig.GetArchiveItemConfig(this.cTf),
            e = 0 < ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(r.ItemId),
            i = ConfigManager_1.ConfigManager.ItemConfig.GetConfig(r.ItemId),
            e = (this.GetItem(1).SetUIActive(!e), this.GetItem(5).SetUIActive(e), this.SetTextureByPath(i.Icon, this.GetTexture(2)), this.SetTextureByPath(i.Icon, this.GetTexture(6)), this.GetText(7).ShowTextNew(i.Name), ConfigManager_1.ConfigManager.InfrastructureConfig.GetArchiveItemQualityPath(i.QualityId));
        this.SetTextureByPath(e, this.GetTexture(8)), this.GetItem(9).SetUIActive(ModelManager_1.ModelManager.InfrastructureModel.GetArchiveIsUnRead(this.cTf)), this.GetUiNiagara(10).SetNiagaraVarInt("Subuv", r.EffectId)
    }
}
exports.InfrArchiveCollectCardItem = InfrArchiveCollectCardItem;
//# sourceMappingURL=InfrArchiveCollectCardItem.js.map