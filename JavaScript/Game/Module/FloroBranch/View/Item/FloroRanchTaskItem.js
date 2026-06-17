"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchTaskItem = void 0;
const UE = require("ue"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
class FloroRanchTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnGetBtnClick = () => {}, this.T8e = void 0, this.rOe =
        () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid, this.nIu = () => {
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Pe.JumpId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIScrollViewWithScrollbarComponent],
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
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(2), this.rOe)
    }
    Refresh(i, e, t) {
        this.Pe = i, this.T8e.RefreshByData(i.RewardList, () => {
            this.T8e.ScrollToLeft(0)
        });
        var r = 2 === i.Status,
            s = 0 === i.Status,
            o = 1 === i.Status;
        this.GetButton(4)
            .RootUIComp.SetUIActive(s), this.GetItem(7)
            .SetUIActive(s), this.GetSprite(6)
            .SetUIActive(r), this.GetText(5)
            .SetUIActive(o && 0 === i.JumpId), this.GetButton(8)
            ?.RootUIComp.SetUIActive(o && 0 < i.JumpId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i
                .TaskName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "BlackCoastTheme_TaskProgress",
                i.Current, i.Target)
    }
}
exports.FloroRanchTaskItem = FloroRanchTaskItem;
//# sourceMappingURL=FloroRanchTaskItem.js.map
