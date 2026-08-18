"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoFramePanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
PhotographController_1 = require("../../PhotographController");
FightPhotoFrameItem_1 = require("./FightPhotoFrameItem");
FightPhotoTabPanelBase_1 = require("./FightPhotoTabPanelBase");
class FightPhotoFramePanel extends FightPhotoTabPanelBase_1.FightPhotoTabPanelBase
{
    constructor()
    {
        super(...arguments);
        this.gx0 = void 0;
        this.OnFrameSwitched = void 0;
        this.qyf = () =>
        {
            var e = new FightPhotoFrameItem_1.FightPhotoFrameItem;
            return e.OnToggleClick = this.N8e, e
        };
        this.N8e = e =>
        {
            this.gx0.GetGenericLayout().SelectGridProxyByKey(e.Id), PhotographController_1.PhotographController.SetFightPhotographExtraOption(1, e.Id);
            this.OnFrameSwitched?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UISprite], [3, UE.UISprite]]
    }
    async OnBeforeStartAsync()
    {
        this.gx0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.qyf);
        var e = ConfigManager_1.ConfigManager.PhotographConfig.GetAllFightPhotoFrameStyleConfig() ?? [];
        t = (await this.gx0.RefreshByDataAsync(e), ModelManager_1.ModelManager.FightPhotoModel.GetFightPhotoExtraOption(1));
        void 0 !== t && 0 !== t ? (this.gx0.GetGenericLayout().SelectGridProxyByKey(t); this.moc(t)) : 0 < e.length && this.gx0.SelectGridProxy(0);
        this.NOp(void 0);
        this.gx0.BindScrollValueChange(e =>
        {
            this.NOp(e)
        })
    }
    NOp(e)
    {
        this.gx0?.IsExpand ?? !1 ? (e = e?.Y ?? 0; this.GetSprite(2).SetUIActive(0 < e); this.GetSprite(3).SetUIActive(e < 1)) : (this.GetSprite(2).SetUIActive(!1); this.GetSprite(3).SetUIActive(!1))
    }
    moc(e)
    {
        e = this.gx0?.GetItemByKey(e);
        e && this.gx0.LateScrollTo(e)
    }
}
exports.FightPhotoFramePanel = FightPhotoFramePanel;
//# sourceMappingURL=FightPhotoFramePanel.js.map
