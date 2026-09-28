"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSeasonOverviewView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
WheelTowerSeasonOverviewItem_1 = require("./WheelTowerSeasonOverviewItem");
class WheelTowerSeasonOverviewView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.auv = void 0;
        this.lqe = void 0;
        this.lbv = 0;
        this.Bqe = () =>
        {
            var e = new WheelTowerSeasonOverviewItem_1.WheelTowerSeasonOverviewItem;
            return e.SetClickCallback(this.nuv), e
        };
        this.nuv = e =>
        {
            var i = ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.GetCurrentSeasonId() ?? 0;
            e !== i && this.auv?.GetScrollItemByKey(e)?.SetSelected(!1);
            this.auv?.GetScrollItemByKey(i)?.SetSelected(!0), ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController.OpenSeasonMedalView(e)
        };
        this.huv = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(this.huv);
        this.lqe.SetHelpBtnActive(!1);
        this.auv = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.Bqe), await this.ubv();
        var e = ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.GetCurrentSeasonId() ?? 0;
        this._bv(e)
    }
    async ubv()
    {
        var e = ConfigManager_1.ConfigManager.WheelTowerConfig.GetAllSeasonConfigs() ?? [];
        const i = ModelManager_1.ModelManager.WheelTowerModel?.ActivityData.GetCurrentSeasonId() ?? 0;
        var r = [];
        e = [...e].sort((e, i) => i.Id - e.Id);
        0 !== i && e.some(e => e.Id === i) && r.push(i);
        for (const t of e) t.Id < i && r.push(t.Id);
        await this.auv?.RefreshByDataAsync(r, !0)
    }
    _bv(e)
    {
        0 !== this.lbv && this.lbv !== e && this.auv?.GetScrollItemByKey(this.lbv)?.SetSelected(!1);
        this.auv?.GetScrollItemByKey(e)?.SetSelected(!0);
        this.lbv = e
    }
}
exports.WheelTowerSeasonOverviewView = WheelTowerSeasonOverviewView;
//# sourceMappingURL=WheelTowerSeasonOverviewView.js.map
