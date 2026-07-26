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
        this.GX0 = void 0;
        this.Ia_ = [];
        this.qX0 = void 0;
        this.b4v = -1;
        this.Grf = () =>
        {
            var e = new BabelTowerPreTeamItem_1.BabelTowerPreTeamItem;
            return e.OnClickCallback = (e, i) =>
            {
                this.b4v = i;
                this.P4v();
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
        this.GX0 = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.Grf);
        var e = this.GetItem(1);
        e && (this.qX0 = e; this.qX0.SetUIActive(!1))
    }
    RefreshTeamList()
    {
        this.b4v = -1;
        this.Ia_ = ModelManager_1.ModelManager.BabelTowerModel.GetPresetTeamList();
        this.GX0?.RefreshByData(this.Ia_, () =>
        {
            this.P4v()
        }, !0);
        this.qX0?.SetUIActive(this.Ia_.length <= 0)
    }
    P4v()
    {
        var e = this.GX0?.GetScrollItemList();
        e && e.forEach((e, i) =>
        {
            i = i === this.b4v;
            e.ForceSetSelected(i)
        })
    }
}
exports.BabelTowerTeamSelectPanel = BabelTowerTeamSelectPanel;
//# sourceMappingURL=BabelTowerTeamSelectPanel.js.map
