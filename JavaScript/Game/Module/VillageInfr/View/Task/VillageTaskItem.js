"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageTaskItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
class VillageTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.f9C = void 0, this.T8e = void 0, this.p5t = () => {
            this.f9C?.(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [8, this.p5t]
        ]
    }
    OnStart() {
        this.T8e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
    }
    Refresh(t, i, e) {
        this.Pe = t;
        var r = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrActivityTaskConfig(this.Pe.ConfigId),
            o = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Pe.TaskReward),
            o = (this.T8e.RefreshByData(o), t.Status);
        this.GetButton(4)
            .RootUIComp.SetUIActive(!1), this.GetText(5)
            .SetUIActive(o === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning), this.GetSprite(6)
            .SetUIActive(o === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken), this.GetItem(7)
            .SetUIActive(o === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), this.GetButton(8)
            .RootUIComp.SetUIActive(o === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), this.GetText(
                0)
            .ShowTextNew(r.Desc), this.GetText(1)
            .SetText(this.Pe.Current + "/" + this.Pe.Target)
    }
    SetOnClickConfirm(t) {
        this.f9C = t
    }
}
exports.VillageTaskItem = VillageTaskItem;
//# sourceMappingURL=VillageTaskItem.js.map
