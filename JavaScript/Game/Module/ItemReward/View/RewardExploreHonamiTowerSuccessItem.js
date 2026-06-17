"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RewardExploreHonamiTowerSuccessItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RewardSmallItemGrid_1 = require("./RewardSmallItemGrid");
class HonamiTowerRecordItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.RecordName), this.GetText(1)
            .SetText(e.RecordValue)
    }
}
class RewardExploreHonamiTowerSuccessItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OFt = void 0, this.blm = void 0, this.H3e = void 0, this.Rlm = () =>
            new HonamiTowerRecordItem, this.d2t = () => {
                var e = new RewardSmallItemGrid_1.RewardSmallItemGrid;
                return e.BindOnCanExecuteChange(() => !1), e.BindOnExtendToggleClicked(this.wYt), e
            }, this.wYt = e => {
                this.OFt?.SetSelected(!1, !0), this.OFt = e.MediumItemGrid;
                var e = e.Data,
                    r = e.ConfigId,
                    e = e.UniqueId;
                void 0 !== e && 0 < e ? ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemUid(e, r) : ControllerHolder_1.ControllerHolder.ItemController
                    .OpenItemTipsByItemId(r)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIHorizontalLayout]
        ]
    }
    OnStart() {
        this.blm = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.Rlm), this.H3e =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.d2t)
    }
    Refresh(e) {
        this.blm.RefreshByData(e.RecordItemList), this.KGt(e.RewardItemList)
    }
    KGt(e) {
        var r = 0 < e.length;
        this.GetItem(2)
            .SetUIActive(r), this.GetText(1)
            .SetUIActive(r), r && (e.sort((e, r) => {
                var t = e.GetDropItemType(),
                    i = r.GetDropItemType();
                return t !== i ? i - t : (i = e.GetTypeSortIndex()) !== (t = r.GetTypeSortIndex()) ? t -
                    i : (t = e.GetQualityId()) !== (i = r.GetQualityId()) ? i - t : e.ConfigId - r
                    .ConfigId
            }), this.H3e.RefreshByData(e))
    }
}
exports.RewardExploreHonamiTowerSuccessItem = RewardExploreHonamiTowerSuccessItem;
//# sourceMappingURL=RewardExploreHonamiTowerSuccessItem.js.map
