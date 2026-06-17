"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MenuScrollSettingBaseItem = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class MenuScrollSettingBaseItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.FireSaveMenuChange = t =>
        {};
        this.PlaySequenceByName = t =>
        {};
        this.wqe = void 0
    }
    Initialize(t, e, i)
    {

        this.FireSaveMenuChange = e;
        this.PlaySequenceByName = i;
        this.wqe = t
    }
    async Init()
    {

        await this.CreateByActorAsync(this.wqe.GetOwner(), void 0, !0)
    }
    OnRegisterComponent()
    {}
    OnStart()
    {}
    OnBeforeDestroy()
    {

        this.Clear()
    }
    ClearItem()
    {

        this.Destroy()
    }
    Clear()
    {

        this.OnClear()
    }
    OnClear()
    {}
    async ClearAsync()
    {}
    OnRemoveEvents()
    {}
    PlaySequenceFromName(t)
    {}
    GetItemClickLimit(t)
    {

        return !t.GetSelfInteractive() && (this.Data?.BtnDisableTipsEnable || (this.Data && this.Data.BtnDisableTips ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(this.Data.BtnDisableTips) : ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("NotModify")), !0)
    }
    ExecuteUpdate(t, e)
    {

        this.Data = t;
        this.Update(t, e);
        this.SetDetailVisible(t.GetIsDetailTextVisible())
    }
    SetDetailVisible(t)
    {

        !this.Data || t && !this.Data.HasDetailText() || (this.Data.SetDetailTextVisible(t); this.OnSetDetailVisible(t))
    }
    OnSetDetailVisible(t)
    {}
    async SetToggleSprite(t, e, i, s)
    {

        s = this.GetSprite(s);
        this.SetSpriteByPath(t, s, !1), await this.SetExtendToggleSpriteTransitionByStateList(e; this.GetUiExtendToggleSpriteTransition(i), [7, 6, 8]), await this.SetExtendToggleSpriteTransitionByStateList(t; this.GetUiExtendToggleSpriteTransition(i), [4, 3, 5, 1, 0, 2])
    }
}
exports.MenuScrollSettingBaseItem = MenuScrollSettingBaseItem;
//# sourceMappingURL=MenuScrollSettingBaseItem.js.map
