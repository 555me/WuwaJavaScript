"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TabComponentWithTitle = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
CommonTabTitle_1 = require("./CommonTabTitle");
TabComponent_1 = require("./TabComponent");
CommonTabItemBase_1 = require("./TabItem/CommonTabItemBase");
class TabComponentWithTitle extends UiPanelBase_1.UiPanelBase
{
    constructor(e, t)
    {
        super();
        this.TabTitle = void 0;
        this.Ivt = void 0;
        this.xqe = void 0;
        this.pqe = e =>
        {
            var t = this.Nbt.GetCommonData(e);
            t && (this.TabTitle.UpdateIcon(t.GetSmallIcon()); this.TabTitle.UpdateTitle(t.GetTitleData()));
            this.Nbt.ToggleCallBack(e)
        };
        this.R6e = (e, t) =>
        {
            return this.Nbt.ProxyCreate(e, t)
        };
        this.Nbt = t;
        this.CreateThenShowByActor(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent]]
    }
    OnStart()
    {
        this.xqe = this.GetScrollViewWithScrollbar(1);
        this.Ivt = new TabComponent_1.TabComponent(this.xqe.ContentUIItem; this.R6e; this.pqe, void 0);
        this.TabTitle = new CommonTabTitle_1.CommonTabTitle(this.GetItem(0))
    }
    OnBeforeDestroy()
    {
        this.Ivt && (this.Ivt.Destroy(); this.Ivt = void 0);
        this.TabTitle && (this.TabTitle.Destroy(); this.TabTitle = void 0)
    }
    RefreshTabItem(t, e)
    {
        var s = new Array;
        for (let e = 0; e < t; e++)
        {
            var i = new CommonTabItemBase_1.CommonTabItemData;
            i.Index = e;
            i.Data = this.Nbt.GetCommonData(e), s.push(i)
        }
        this.Ivt.RefreshTabItem(s, e)
    }
    async RefreshTabItemAsync(t)
    {
        var s = new Array;
        for (let e = 0; e < t; e++)
        {
            var i = new CommonTabItemBase_1.CommonTabItemData;
            i.Index = e;
            i.Data = this.Nbt.GetCommonData(e), s.push(i)
        }
        await this.RefreshTabItemByDataAsync(s)
    }
    async RefreshTabItemByDataAsync(e)
    {
        await this.Ivt.RefreshTabItemAsync(e)
    }
    SelectToggleByIndex(e; t = !1)
    {
        this.Ivt.SelectToggleByIndex(e, t)
    }
    GetSelectedIndex()
    {
        return this.Ivt.GetSelectedIndex()
    }
    ScrollToToggleByIndex(e)
    {
        const t = this.Ivt.GetTabItemByIndex(e);
        this.xqe.OnLateUpdate.Bind(() =>
        {
            TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                this.xqe.ScrollTo(t.GetRootItem())
            });
            this.xqe.OnLateUpdate.Unbind()
        })
    }
    GetTabItemByIndex(e)
    {
        return this.Ivt.GetTabItemByIndex(e)
    }
    GetTabItemMap()
    {
        return this.Ivt.GetTabItemMap()
    }
    GetTabComponentData(e)
    {
        return this.Nbt.GetCommonData(e)
    }
    RefreshTitleByIndex(e)
    {
        e = this.Nbt.GetCommonData(e);
        e && this.TabTitle.UpdateTitle(e.GetTitleData())
    }
    GetTabComponent()
    {
        return this.Ivt
    }
    SetCanChange(e)
    {
        this.Ivt.SetCanChange(e)
    }
}
exports.TabComponentWithTitle = TabComponentWithTitle;
//# sourceMappingURL=TabComponentWithTitle.js.map
