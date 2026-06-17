"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRewardTaskItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SurvivorsRewardTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.sOn = void 0, this.OnGetBtnClick = () => {}, this.T8e = void 0, this.rOe =
        () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.nIu = () => {
                var i;
                this.sOn && (i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTask(this.sOn
                    .Id)) && SkipTaskManager_1.SkipTaskManager.RunByConfigId(i.JumpId)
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
            [4, this.OnGetBtnClick],
            [8, this.nIu]
        ]
    }
    OnStart() {
        this.T8e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.rOe)
    }
    Refresh(i, t, r) {
        this.sOn = i;
        var e, s, a, o = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTask(i.Id);
        o && (e = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(o.DropId), this.T8e
            .RefreshByData(e), e = 2 === i.Status, s = 0 === i.Status, a = 1 === i.Status, this.GetButton(4)
            .RootUIComp.SetUIActive(s), this.GetItem(7)
            .SetUIActive(s), this.GetSprite(6)
            .SetUIActive(e), this.GetText(5)
            .SetUIActive(a && 0 === o.JumpId), this.GetButton(8)
            ?.RootUIComp.SetUIActive(a && 0 < o.JumpId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                0), o.TaskName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "SurvivorsNowProgress", i.Current, i.Target))
    }
}
exports.SurvivorsRewardTaskItem = SurvivorsRewardTaskItem;
//# sourceMappingURL=SurvivorsRewardTaskItem.js.map
