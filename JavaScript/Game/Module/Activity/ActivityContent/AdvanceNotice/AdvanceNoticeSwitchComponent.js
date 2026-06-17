"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AdvanceNoticeSwitchComponent = void 0;
const GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew");
AdvanceNoticeThumbItem_1 = require("./AdvanceNoticeThumbItem");
class AdvanceNoticeSwitchComponent
{

    constructor()
    {

        this.yil = void 0;
        this.qym = void 0;
        this.Oym = void 0;
        this.Nym = void 0;
        this.Vym = void 0;
        this.jym = void 0;
        this.kPt = !1;
        this.Hym = () =>
        {

            var t = new AdvanceNoticeThumbItem_1.AdvanceNoticeThumbItem;
            return t.OnItemToggleClickDelegate = this.$ym;
            t.CanItemToggleChangeDelegate = this.nPm, t
        };
        this.H0d = () =>
        {

            var t;
            this.Nym?.IsValid() && this.yil && (t = this.jym?.GetScrollItemByIndex(this.yil.CurrentSubTabIndex)) && this.jym?.LateScrollTo(t.GetRootItem())
        };
        this.$ym = (t, i) =>
        {

            this.sPm(t.TabId) && (this.SelectThumb(i); this.yil?.ClickTabLogEvent())
        };
        this.nPm = (t, i) => this.sPm(t.TabId)
    }
    Initialize(t, i, h, s)
    {

        this.kPt || (this.kPt = !0; this.qym = t; this.Oym = i; this.Nym = h; this.Vym = s; this.jym = new GenericScrollViewNew_1.GenericScrollViewNew(this.Nym; this.Hym; this.Vym.GetOwner()))
    }
    Refresh(t)
    {

        this.yil = t;
        this.DataCheck();
        this.jym?.RefreshByData(this.yil.AdvanceNoticeThumbItemDataList; this.H0d);
        this.RefreshContent()
    }
    RefreshContent()
    {

        this.RefreshContentArrowActive()
    }
    DataCheck()
    {

        if (this.yil)
        {

            var i = this.yil.AdvanceNoticeThumbItemDataList;
            for (let t = 0; t < i.length; t++) i[t].IsSelected = t === this.yil.CurrentSubTabIndex
        }
    }
    sPm(t)
    {

        return t === this.yil.TabId
    }
    SelectThumb(t)
    {

        var i;
        this.yil && this.CheckIndexInRange(t) && this.yil.CurrentSubTabIndex !== t && (-1 !== (i = this.yil.CurrentSubTabIndex) && (i = this.jym?.GetScrollItemByIndex(i)) && i.RefreshToggleState(!1); this.yil.CurrentSubTabIndex = t, (i = this.jym?.GetScrollItemByIndex(t)) && (i.RefreshToggleState(!0); this.Nym?.ScrollTo(i.GetRootItem(), !0)); this.RefreshContent(); this.yil.OnSwitchSubTab(t))
    }
    SelectPreviousThumb()
    {

        this.yil && this.SelectThumb(this.yil.CurrentSubTabIndex - 1)
    }
    SelectNextThumb()
    {

        this.yil && this.SelectThumb(this.yil.CurrentSubTabIndex + 1)
    }
    CheckIndexInRange(t)
    {

        return 0 <= t && t < this.yil.AdvanceNoticeThumbItemDataList.length
    }
    RefreshContentArrowActive()
    {

        var t;
        this.yil && (t = this.yil.AdvanceNoticeThumbItemDataList.length; this.qym.RootUIComp.SetUIActive(0 < this.yil.CurrentSubTabIndex); this.Oym.RootUIComp.SetUIActive(this.yil.CurrentSubTabIndex < t - 1))
    }
}
exports.AdvanceNoticeSwitchComponent = AdvanceNoticeSwitchComponent;
//# sourceMappingURL=AdvanceNoticeSwitchComponent.js.map
