"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantMindsetEntryItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class GiantMindsetEntryItem extends UiPanelBase_1.UiPanelBase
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
        await this.CreateThenShowByActorAsync(t.GetOwner());
        t = this.GetExtendToggle(0);
        t?.CanExecuteChange.Bind(() => !1), t?.OnPointUpCallBack.Bind(this.eTt)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem], [5, UE.UISprite]]
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnPointUpCallBack.Unbind()
    }
    SetClickCallback(t)
    {
        this.y8i = t
    }
    Refresh(t, e)
    {
        this.GetText(3)?.SetText("Lv." + t);
        this.GetItem(4)?.SetUIActive(e);
        this.GetSprite(5)?.SetUIActive(!e)
    }
    GetRedDotItem()
    {
        return this.GetItem(2)
    }
    GetTagNewItem()
    {
        return this.GetItem(1)
    }
}
exports.GiantMindsetEntryItem = GiantMindsetEntryItem;
//# sourceMappingURL=GiantMindsetEntryItem.js.map
