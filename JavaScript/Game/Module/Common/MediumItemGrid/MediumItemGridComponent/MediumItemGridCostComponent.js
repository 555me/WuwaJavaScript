"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MediumItemGridCostComponent = void 0;
const UE = require("ue");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
NOT_ENOUGH_COLOR = UE.Color.FromHex("E2524C");
class MediumItemGridCostComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{
    GetResourceId()
    {
        return "UiItem_ItemEnergy"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem]]
    }
    OnRefresh(e)
    {
        var t = this.GetText(0);
        o = (e.Text ? t.SetText(e.Text) : e.Cost < 0 ? t.ShowTextNew("TowerCostNotEnough") : t.SetText("" + e.Cost), e.Cost < 0 ? NOT_ENOUGH_COLOR : e.Color);
        t = (t.SetColor(o); this.GetItem(1).SetColor(o); this.GetItem(2));
        o = !e.Text && e.Cost < 0;
        void 0 === e.BeforeCost || o ? t?.SetUIActive(!1) : (t?.SetUIActive(!0); o = e.BeforeColor ?? e.Color, (t = this.GetText(3))?.SetText("" + e.BeforeCost), t?.SetColor(o); this.GetItem(4)?.SetColor(o));
        this.SetActive(!0)
    }
}
exports.MediumItemGridCostComponent = MediumItemGridCostComponent;
//# sourceMappingURL=MediumItemGridCostComponent.js.map
