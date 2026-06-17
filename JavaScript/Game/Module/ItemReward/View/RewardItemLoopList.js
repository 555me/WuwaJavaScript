"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RewardItemLoopList = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
RewardSmallItemGrid_1 = require("./RewardSmallItemGrid");
class RewardItemLoopList extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.xwf = void 0;
        this.OFt = void 0;
        this.vSg = void 0;
        this.sGe = () =>
        {

            return this.Pfi()
        };
        this.wYt = e =>
        {

            this.OFt?.SetSelected(!1, !0);
            this.OFt = e.MediumItemGrid;
            var e = e.Data;
            r = e.ConfigId;
            e = e.UniqueId;
            void 0 !== e && 0 < e ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemUid(e, r; this.vSg) : ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(r; this.vSg)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UILoopScrollViewComponent], [1, UE.UIItem]];
        this.BtnBindInfo = []
    }
    OnStart()
    {

        this.xwf = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0); this.GetItem(1).GetOwner(); this.sGe)
    }
    OnBeforeDestroy()
    {

        this.xwf = void 0;
        this.OFt = void 0
    }
    Refresh(e; r = !0)
    {

        e.sort((e, r) =>
        {

            var t = e.GetDropItemType();
            i = r.GetDropItemType();
            return t !== i ? i - t : (i = e.GetTypeSortIndex()) !== (t = r.GetTypeSortIndex()) ? t - i : (t = e.GetQualityId()) !== (i = r.GetQualityId()) ? i - t : e.ConfigId - r.ConfigId
        });
        this.xwf.RefreshByData(e);
        this.vSg = r
    }
    Pfi()
    {

        var e = new RewardSmallItemGrid_1.RewardSmallItemGrid;
        return e.BindOnCanExecuteChange(() => !1), e.BindOnExtendToggleClicked(this.wYt), e
    }
}
exports.RewardItemLoopList = RewardItemLoopList;
//# sourceMappingURL=RewardItemLoopList.js.map
