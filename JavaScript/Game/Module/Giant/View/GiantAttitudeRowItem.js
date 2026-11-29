"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantAttitudeRowItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class GiantAttitudeRowItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.y8i = void 0;
        this.eTt = () =>
        {
            this.y8i?.()
        }
    }
    async Init(t)
    {
        await this.CreateThenShowByActorAsync(t.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UISprite], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIText]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    SetClickCallback(t)
    {
        this.y8i = t
    }
    Refresh(t, s, i, e)
    {
        this.PSS(3, 4, 5, 6, t, i);
        this.PSS(7, 8, 9, 10, s, i);
        this.GetItem(1)?.SetUIActive(!e);
        this.GetItem(2)?.SetUIActive(e)
    }
    PSS(t, s, i, e, h, a)
    {
        this.GetText(e)?.SetText(h.Text);
        this.GetItem(i)?.SetUIActive(a);
        this.GetItem(t)?.SetUIActive(!a), a || void 0 === h.IconPath || this.TrySetSpriteByPath(h.IconPath; this.GetSprite(s), !1);
        i = this.GetText(e);
        i?.SetChangeColor(a, i.changeColor)
    }
}
exports.GiantAttitudeRowItem = GiantAttitudeRowItem;
//# sourceMappingURL=GiantAttitudeRowItem.js.map
