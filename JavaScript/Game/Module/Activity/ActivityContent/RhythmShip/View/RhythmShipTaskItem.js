"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipTaskItem = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    CommonItemSmallItemGrid_1 = require("../../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew"),
    RhythmShipController_1 = require("../RhythmShipController");
class RhythmShipTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BOe = 0, this.bOe = void 0, this.Fy1 = () => {
            RhythmShipController_1.RhythmShipController.RhythmTaskOneKeyRewardRequest(this.BOe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.Fy1]
        ]
    }
    OnStart() {
        this.GetButton(5)
            .RootUIComp.SetUIActive(!1), this.bOe = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(3), () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid)
    }
    Refresh(e, r, t) {
        var i, o, l = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(e);
        l && (i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), l.TaskName), o = ConfigManager_1.ConfigManager.RewardConfig
            .GetDropPackagePreviewItemList(l.DropId), this.bOe?.RefreshByData(o), o = (l.TaskType ===
                Protocol_1.Aki.Protocol._eC.Proto_Resident ? i.TaskInfoMap : i.LimitTaskInfoMap)
            .get(e)) && (this.BOe = e, this.GetText(2)
            .SetText(o.lMs + "/" + o.j6n), l = o.H6n, this.GetButton(6)
            .RootUIComp.SetUIActive(l === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish), this
            .GetItem(7)
            .SetUIActive(l === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning), this.GetItem(8)
            .SetUIActive(l === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken))
    }
}
exports.RhythmShipTaskItem = RhythmShipTaskItem;
//# sourceMappingURL=RhythmShipTaskItem.js.map
