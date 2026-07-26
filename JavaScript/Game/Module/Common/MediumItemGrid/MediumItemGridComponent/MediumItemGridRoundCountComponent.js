"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MediumItemGridRoundCountComponent = void 0;
const UE = require("ue");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridRoundCountComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{
    GetResourceId()
    {
        return "UiItem_ItemGridRound"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    OnRefresh(e)
    {
        var t;
        void 0 === e ? this.SetActive(!1) : ((t = this.GetSprite(0)).SetChangeColor(0 === e, t.changeColor); this.SetRound(e); this.SetActive(!0))
    }
    SetRound(e)
    {
        this.GetText(1).SetText(e.toString())
    }
}
exports.MediumItemGridRoundCountComponent = MediumItemGridRoundCountComponent;
//# sourceMappingURL=MediumItemGridRoundCountComponent.js.map
