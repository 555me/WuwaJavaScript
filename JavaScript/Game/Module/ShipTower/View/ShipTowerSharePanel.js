"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShipTowerSharePanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
ShipTowerMediumItem_1 = require("./ShipTowerMediumItem");
class ShipTowerShareLineupItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.tFe = void 0;
        this.uyi = () =>
        {
            var e = new ShipTowerMediumItem_1.ShipTowerMediumItem;
            return e.RefreshCallBack = e.RefreshRecord.bind(e), e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.uyi)
    }
    Refresh(e, i, r)
    {
        this.GetText(0)?.SetText(e.Title);
        this.GetText(1)?.SetText(e.Score.toString());
        this.GetText(2)?.SetText(e.Wave.toString());
        e = [...e.TeamList,
        {
            Id: e.BuffId,
            Count: 1,
            IsBuff: !0,
            SkillBranchId: 0
        }];
        this.tFe?.RefreshByData(e)
    }
}
class ShipTowerSharePanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OpenParam = void 0;
        this.hzv = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UITexture], [3, UE.UIVerticalLayout], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText]]
    }
    OnStart()
    {
        var e, i;
        r = this.OpenParam;
        r && (this.GetText(0)?.SetText(r.TotalScore.toString()); this.GetText(1)?.SetText(r.TotalWave.toString()); this.GetText(5)?.SetText(r.DateText), (e = this.GetTexture(2)) && (i = void 0 !== r.GradeResId; e.SetUIActive(i), i) && (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(r.GradeResId); this.SetTextureByPath(i, e)); i = this.GetItem(4)?.GetOwner(); this.hzv = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(3), () => new ShipTowerShareLineupItem, i); this.hzv.RefreshByData(r.RecordList))
    }
    GetBlurOverrideActor()
    {
        return (this.RootActor?.GetComponentByClass(UE.TsUiBlur_C.StaticClass()))?.OverrideItem
    }
}
exports.ShipTowerSharePanel = ShipTowerSharePanel;
//# sourceMappingURL=ShipTowerSharePanel.js.map
