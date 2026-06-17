"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RouletteMainViewProxyBase = void 0;
class RouletteMainViewProxyBase
{

    constructor()
    {

        this.RouletteType = 0;
        this.CanSwitchType = !1;
        this.ActionType = 1;
        this.TouchId = void 0;
        this.View = void 0
    }
    RegisterView(t)
    {

        this.View = t
    }
    async BeforeStartAsync()
    {

        await this.OnBeforeStartAsync()
    }
    Start()
    {

        this.RouletteType = this.GetRouletteType();
        this.CanSwitchType = this.GetCanSwitchType();
        this.OnStart()
    }
    BeforeShow()
    {

        this.OnBeforeShow()
    }
    AddEventListenerByStart()
    {

        this.OnAddEventListenerByStart()
    }
    RemoveEventListenerByStart()
    {

        this.OnRemoveEventListenerByStart()
    }
    AddEventListener()
    {

        this.OnAddEventListener()
    }
    RemoveEventListener()
    {

        this.OnRemoveEventListener()
    }
    CanOpenView()
    {

        return this.OnCanOpenView()
    }
    GetRouletteComponent()
    {

        return this.OnGetRouletteComponent()
    }
    GetRouletteType()
    {

        return this.OnGetRouletteType()
    }
    GetCanSwitchType()
    {

        return this.OnGetCanSwitchType()
    }
    GetPanelSwitchOpen()
    {

        return this.OnGetPanelSwitchOpen()
    }
    RouletteTypeSwitch()
    {

        this.OnRouletteTypeSwitch()
    }
    GetToggle1State()
    {}
    GetToggle2State()
    {}
    GetCanOpenAssembly(t)
    {

        return this.OnGetCanOpenAssembly(t)
    }
    GetExploreRouletteDataMap()
    {

        return this.OnGetExploreRouletteDataMap()
    }
    GetRouletteGridId(t, e)
    {

        return this.OnGetRouletteGridId(t, e)
    }
    GetActionName()
    {

        return this.OnGetActionName()
    }
    RefreshTips()
    {

        this.OnRefreshTips()
    }
    Destroy()
    {

        this.OnDestroy()
    }
    async OnBeforeStartAsync()
    {}
    OnStart()
    {}
    OnBeforeShow()
    {}
    OnAddEventListenerByStart()
    {}
    OnRemoveEventListenerByStart()
    {}
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    OnRouletteTypeSwitch()
    {}
    OnRefreshTips()
    {}
}
exports.RouletteMainViewProxyBase = RouletteMainViewProxyBase;
//# sourceMappingURL=RouletteMainViewProxyBase.js.map
