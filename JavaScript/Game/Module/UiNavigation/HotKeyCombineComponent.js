"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HotKeyCombineComponent = void 0;
const IconKeyComponent_1 = require("./KeyComponent/IconKeyComponent");
DynamicKeyComponent_1 = require("./UIComponent/DynamicKeyComponent");
UiNavigationUtil_1 = require("./UiNavigationUtil");
class HotKeyCombineComponent
{

    constructor()
    {

        this.CurComponent = void 0;
        this.DynamicKeyComponent = void 0;
        this.IsLongPress = !1;
        this.NeedRefreshKeyName = !0;
        this.Config = void 0
    }
    async BeforeStartAsync(t)
    {

        var e = this.DQg();
        await this.UQg(e[0], t), 1 < e.length && await this.xQg(e[1])
    }
    SetConfig(t)
    {

        this.Config = t
    }
    SetIsNeedLongPress(t)
    {

        this.IsLongPress = t
    }
    SetNeedRefreshKeyName(t)
    {

        this.NeedRefreshKeyName = t
    }
    RefreshKeyIcon()
    {

        var t = this.DQg();
        this.CurComponent.RefreshKeyIcon(t[0]);
        this.CurComponent.SetActive(!0);
        this.BQg(t)
    }
    RefreshKeyIconWithoutActive()
    {

        var t = this.DQg();
        this.CurComponent.RefreshKeyIcon(t[0]);
        this.BQg(t)
    }
    SetVisible(t)
    {

        this.CurComponent.SetActive(t);
        this.DynamicKeyComponent && this.DynamicKeyComponent.SetActive(t)
    }
    RefreshNameText(t)
    {

        this.DynamicKeyComponent?.IsShowOrShowing ? (this.DynamicKeyComponent?.RefreshNameText(t); this.CurComponent?.RefreshNameText("")) : this.CurComponent?.RefreshNameText(t)
    }
    GetIsForceSetText()
    {

        return this.CurComponent?.GetIsForceSetText() ?? !1
    }
    RefreshPcAndGamepad()
    {

        this.CurComponent?.RefreshPcAndGamepad();
        this.DynamicKeyComponent && this.DynamicKeyComponent.RefreshPcAndGamepad()
    }
    SetNameText(t)
    {

        this.DynamicKeyComponent?.IsShowOrShowing ? (this.DynamicKeyComponent?.SetNameText(t); this.CurComponent?.SetNameText("")) : this.CurComponent?.SetNameText(t)
    }
    SetNameTextForce(t)
    {

        this.CurComponent?.SetNameTextForce(t)
    }
    SetHotKeyType(t)
    {

        this.CurComponent?.SetHotKeyType(t)
    }
    GetRootActor()
    {

        return this.CurComponent?.GetRootActor()
    }
    SetLongPressState(t)
    {

        this.CurComponent?.SetLongPressState(t);
        this.DynamicKeyComponent && this.DynamicKeyComponent.SetLongPressState(t)
    }
    SetLongPressItemAlpha(t)
    {

        this.CurComponent?.SetLongPressItemAlpha(t);
        this.DynamicKeyComponent && this.DynamicKeyComponent.SetLongPressItemAlpha(t)
    }
    DQg()
    {

        return this.NeedRefreshKeyName && this.Config ? UiNavigationUtil_1.UiNavigationUtil.GetKeyNameListByConfig(this.Config) : [""]
    }
    async UQg(t, e)
    {

        this.CurComponent = new IconKeyComponent_1.IconKeyComponent;
        this.CurComponent.SetIsNeedLongPress(this.IsLongPress);
        this.CurComponent.SetKeyName(t), await this.CurComponent.CreateThenShowByActorAsync(e)
    }
    async xQg(t)
    {

        this.DynamicKeyComponent = new DynamicKeyComponent_1.DynamicKeyComponent;
        this.DynamicKeyComponent.SetIsNeedLongPress(this.IsLongPress);
        this.DynamicKeyComponent.SetKeyName(t), await this.DynamicKeyComponent.CreateThenShowByResourceIdAsync("UiItem_HotKeyDynCombine"; this.CurComponent.GetRootItem())
    }
    async BQg(t)
    {

        1 < t.length ? (this.DynamicKeyComponent || await this.xQg(t[1]); this.DynamicKeyComponent?.SetActive(!0); this.DynamicKeyComponent?.RefreshKeyIcon(t[1])) : this.DynamicKeyComponent?.SetActive(!1)
    }
}
exports.HotKeyCombineComponent = HotKeyCombineComponent;
//# sourceMappingURL=HotKeyCombineComponent.js.map
