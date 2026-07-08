"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BabelTowerTeamSelectPanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../../../Util/ScrollView/GenericScrollViewNew");
BabelTowerPreTeamItem_1 = require("./BabelTowerPreTeamItem");
class BabelTowerTeamSelectPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnTeamSelect = void 0;
        this.zQ0 = void 0;
        this.Ia_ = [];
        this.JQ0 = void 0;
        this.Gbv = -1;
        this.Grf = () =>
        {
            var e = new BabelTowerPreTeamItem_1.BabelTowerPreTeamItem;
            return e.OnClickCallback = (e, i) =>
            {
                this.Gbv = i;
                this.qbv();
                this.OnTeamSelect?.(e)
            }, e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.zQ0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.Grf);
        var e = this.GetItem(1);
        e && (this.JQ0 = e; this.JQ0.SetUIActive(!1))
    }
    RefreshTeamList()
    {
        this.Gbv = -1;
        this.Ia_ = ModelManager_1.ModelManager.BabelTowerModel.GetPresetTeamList();
        this.zQ0?.RefreshByData(this.Ia_, () =>
        {
            this.qbv()
        }, !0);
        this.JQ0?.SetUIActive(this.Ia_.length <= 0)
    }
    qbv()
    {
        var e = this.zQ0?.GetScrollItemList();
        e && e.forEach((e, i) =>
        {
            i = i === this.Gbv;
            e.ForceSetSelected(i)
        })
    }
}
exports.BabelTowerTeamSelectPanel = BabelTowerTeamSelectPanel;
//# sourceMappingURL=BabelTowerTeamSelectPanel.js.map
