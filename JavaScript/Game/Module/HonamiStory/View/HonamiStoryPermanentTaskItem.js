"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryPermanentTaskItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
class HonamiStoryPermanentTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnClickToGet = i => {}, this.T8e = void 0, this.rOe = () =>
            new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.nIu = () => {
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Pe.JumpId)
            }, this.sIu = () => {
                this.OnClickToGet?.(this.Pe.Id)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [3, UE.UIItem],
            [2, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIScrollViewWithScrollbarComponent],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nIu],
            [1, this.sIu]
        ]
    }
    OnStart() {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(6), this.rOe)
    }
    Refresh(i, e, t) {
        this.Pe = i;
        var r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Pe.DropId),
            r = (this.T8e.RefreshByData(r, () => {
                this.T8e.ScrollToLeft(0)
            }), 2 === i.Status),
            s = 0 === i.Status,
            a = 1 === i.Status;
        this.GetItem(7)
            .SetUIActive(s), this.GetItem(3)
            .SetUIActive(r), this.GetText(2)
            .SetUIActive(a && 0 === i.JumpId), this.GetButton(1)
            .RootUIComp.SetUIActive(s), this.GetButton(0)
            .RootUIComp.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.TaskName, i
                .Current, i.Target)
    }
}
exports.HonamiStoryPermanentTaskItem = HonamiStoryPermanentTaskItem;
//# sourceMappingURL=HonamiStoryPermanentTaskItem.js.map
