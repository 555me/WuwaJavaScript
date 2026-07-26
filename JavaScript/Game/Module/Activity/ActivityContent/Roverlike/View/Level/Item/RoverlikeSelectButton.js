"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSelectButton = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeLootStarItem_1 = require("../../Loot/Item/RoverlikeLootStarItem");
class RoverlikeSelectButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.NTt = void 0;
        this.$be = void 0;
        this.eTt = () =>
        {
            this.NTt?.()
        };
        this.zbe = () => new RoverlikeLootStarItem_1.RoverlikeLootStarItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UITexture], [6, UE.UIHorizontalLayout]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    OnStart()
    {
        this.$be = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6); this.zbe);
        this.SetLock(!1)
    }
    SetClickCallback(t)
    {
        this.NTt = t
    }
    SetText(t)
    {
        this.GetText(1)?.SetText(t)
    }
    SetLocalTextNew(t, ...e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t, ...e)
    }
    SetImage(t)
    {
        var e = this.GetTexture(5);
        e && (t ? (e.SetUIActive(!0); this.SetTextureByPath(t, e)) : e.SetUIActive(!1))
    }
    SetLock(t; e = !1)
    {
        this.GetSprite(4)?.SetUIActive(t);
        this.GetItem(3)?.SetUIActive(!t);
        this.GetButton(0)?.SetSelfInteractive(!t || e)
    }
    SetStars(e, i)
    {
        var s = [];
        for (let t = 0; t < i; t++) s.push(t < e);
        this.$be?.RefreshByData(s)
    }
    SetStarListActive(t)
    {
        this.$be?.SetActive(t)
    }
}
exports.RoverlikeSelectButton = RoverlikeSelectButton;
//# sourceMappingURL=RoverlikeSelectButton.js.map
