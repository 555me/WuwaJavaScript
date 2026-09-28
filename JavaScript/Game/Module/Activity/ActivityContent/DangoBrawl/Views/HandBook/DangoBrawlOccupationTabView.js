"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOccupationTabView = exports.ETabViewComponent = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../../../Ui/Base/UiTabViewBase");
UiManager_1 = require("../../../../../../Ui/UiManager");
UiNavigationNewController_1 = require("../../../../../UiNavigation/New/UiNavigationNewController");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../DangoBrawlInterface");
DangoBrawlItemTipsBase_1 = require("../ItemTips/DangoBrawlItemTipsBase");
DangoBrawlOccupationBackpackPanel_1 = require("./DangoBrawlOccupationBackpackPanel");
DangoBrawlOccupationTagItem_1 = require("./DangoBrawlOccupationTagItem");
DangoBrawlOccupationTitleItem_1 = require("./DangoBrawlOccupationTitleItem");
DangoBrawlOccupationWeaponItem_1 = require("./DangoBrawlOccupationWeaponItem");
var ETabViewComponent;
! function (e)
{
    e[e.TitleScroll = 0] = "TitleScroll";
    e[e.TitleScrollItem = 1] = "TitleScrollItem";
    e[e.TxtOccupationName = 2] = "TxtOccupationName";
    e[e.TxtRoleDesc = 3] = "TxtRoleDesc";
    e[e.SprRole = 4] = "SprRole";
    e[e.TagLayout = 5] = "TagLayout";
    e[e.TagItem = 6] = "TagItem";
    e[e.BackpackPanel = 7] = "BackpackPanel";
    e[e.TxtPrice = 8] = "TxtPrice";
    e[e.RightContentItem = 9] = "RightContentItem";
    e[e.TxtDesc = 10] = "TxtDesc";
    e[e.WeaponScroll = 11] = "WeaponScroll";
    e[e.WeaponItem = 12] = "WeaponItem";
    e[e.Unused = 13] = "Unused";
    e[e.BtnMask = 14] = "BtnMask";
    e[e.ItemTips = 15] = "ItemTips";
    e[e.BackpackBag = 16] = "BackpackBag";
    e[e.BackpackBagItem = 17] = "BackpackBagItem"
}(ETabViewComponent = exports.ETabViewComponent || (exports.ETabViewComponent = {}));
class DangoBrawlOccupationTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.izg = void 0;
        this.ESc = void 0;
        this.ZFS = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.eNS = 0;
        this.tNS = e =>
        {
            this.izg?.PlayTurnAnimation();
            this.iNS()
        };
        this.rNS = () =>
        {
            var e = new DangoBrawlOccupationTitleItem_1.DangoBrawlOccupationTitleItem;
            return e.OnClickToggleBack = this.oNS;
            e.IsCurrentOccupation = e => e === this.eNS, e
        };
        this.nNS = () => new DangoBrawlOccupationTagItem_1.DangoBrawlOccupationTagItem;
        this.Bfd = () =>
        {
            var e = new DangoBrawlOccupationWeaponItem_1.DangoBrawlOccupationWeaponItem;
            return e.OnClickToggleBack = this.VOp, e
        };
        this.oNS = (e, i) =>
        {
            i !== this.eNS && (this.Ckm(); this.UiViewSequence?.PlaySequence("Switch"); this.eNS = i; this.izg.SelectGridProxy(e); this.sNS(i))
        };
        this.VOp = (e, i) =>
        {
            this.HXl?.CloseSmallTips();
            this.aNS(i.WeaponId, i.PanelPos);
            this.HXl?.SetItemSelected(i.WeaponId, i.PanelPos), void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: i.WeaponId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                ShowCombine: !0,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.hNS = e =>
        {
            this.HXl?.CloseSmallTips();
            this.aNS(e.MyConfigId, void 0), void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: e.MyConfigId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                ShowCombine: !0,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.PxS = e =>
        {
            UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
            {
                FocusConfigId: e.ItemId,
                AllowCombine: !1,
                FocusUid: e.ItemUid ?? 0,
                UseActData: !1,
                ShowIntoSelf: !0,
                ShowSelfIntoOther: !0
            }))
        };
        this.RcM = () =>
        {
            this.X8u?.SetTipsVisible(!1);
            this.HXl?.ClearItemSelected();
            this.ZFS.SelectGridProxy(-1)
        };
        this.XTt = () =>
        {
            this.Ckm()
        };
        this.mhM = () =>
        {
            var e;
            this.IsUiActiveInHierarchy() && (void 0 !== (e = this.HXl?.TryGetFocusItem()) ? this.HXl.OnClickItem(e) : void 0 !== (e = this.c_M()) && this.VOp(e.GridIndex, e.ItemData))
        }
    }
    OnShowUiTabViewFromToggle()
    {
        this.UiViewSequence?.PlaySequence("Start")
    }
    OnHideUiTabViewBase(e)
    {
        e && this.UiViewSequence?.PlaySequence("Close")
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[ETabViewComponent.TitleScroll, UE.UIScrollViewWithScrollbarComponent], [ETabViewComponent.TitleScrollItem, UE.UIItem], [ETabViewComponent.TxtOccupationName, UE.UIText], [ETabViewComponent.TxtRoleDesc, UE.UIText], [ETabViewComponent.SprRole, UE.UISprite], [ETabViewComponent.TagLayout, UE.UIMultiTemplateLayout], [ETabViewComponent.TagItem, UE.UIItem], [ETabViewComponent.BackpackPanel, UE.UIItem], [ETabViewComponent.TxtPrice, UE.UIText], [ETabViewComponent.RightContentItem, UE.UIItem], [ETabViewComponent.TxtDesc, UE.UIText], [ETabViewComponent.WeaponScroll, UE.UILoopScrollViewComponent], [ETabViewComponent.WeaponItem, UE.UIItem], [ETabViewComponent.BtnMask, UE.UIButtonComponent], [ETabViewComponent.ItemTips, UE.UIItem], [ETabViewComponent.BackpackBag, UE.UIItem], [ETabViewComponent.BackpackBagItem, UE.UIItem]];
        this.BtnBindInfo = [[ETabViewComponent.BtnMask;
this.XTt]]
    }
    async OnBeforeStartAsync()
    {
        this.izg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(ETabViewComponent.TitleScroll); this.rNS);
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(ETabViewComponent.TagLayout); this.nNS);
        this.ZFS = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(ETabViewComponent.WeaponScroll); this.GetItem(ETabViewComponent.WeaponItem).GetOwner(); this.Bfd);
        this.HXl = new DangoBrawlOccupationBackpackPanel_1.DangoBrawlOccupationBackpackPanel;
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        var e;
        i = this.GetButton(ETabViewComponent.BtnMask);
        i = (this.X8u.SetMaskAttach(i); this.HXl.SetSmallTipsMask(i); this.HXl.OnSmallTipsLock = this.RcM; this.X8u.OnCombineInfoClick = this.PxS, i.RootUIComp?.SetUIActive(!1); this.HXl.OnItemClick = this.hNS; this.HXl.SetBagTemplate(this.GetItem(ETabViewComponent.BackpackBag)); this.HXl.SetBagItemTemplate(this.GetItem(ETabViewComponent.BackpackBagItem)); this.lNS());
        await Promise.all([this.HXl.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.BackpackPanel).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.ItemTips).GetOwner());
this.izg.RefreshByDataAsync(i)]);
        this.X8u.SetTipsVisible(!1), 0 < i.length && (e = this._NS(i); this.eNS = i[e]; this.izg.SelectGridProxy(e, !0); this.sNS(this.eNS), void 0 !== (i = this.izg.GetItemByIndex(e))) && this.izg.LateScrollTo(i)
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(ETabViewComponent.TxtDesc));
        this.UiViewSequence?.AddSequenceStartEvent("Start"; this.tNS)
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.mhM)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.mhM)
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(ETabViewComponent.TxtDesc))
    }
    iNS()
    {
        var e = this.izg?.GetSelectedIndex() ?? -1;
        e < 0 || this.izg?.GetScrollItemByIndex(e)?.PlaySpine()
    }
    sNS(i)
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(i);
        if (void 0 !== t)
        {
            let e = 0;
            1 < t.IconTitle.length && (a = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); e = a);
            var a = t.IconTitle[e];
            this.ESc.RefreshByData(t.TagIdList);
            this.SetSpriteByPath(a; this.GetSprite(ETabViewComponent.SprRole), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtRoleDesc), t.RoleDesc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtDesc), t.Desc);
            this.Niy(i)
        }
    }
    lNS()
    {
        var e = [];
        for (const i of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigList()) e.push(i.Id);
        return e
    }
    _NS(e)
    {
        var i = this.ExtraParams?.SelectedOccupationId ?? 0;
        e = e.indexOf(i);
        return 0 <= e ? e : 0
    }
    Niy(e)
    {
        var i;
        void 0 !== this.HXl && void 0 !== (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(e)) && (i = e.WobblePlateId; e = e.CoreItemAttr; this.HXl.SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.uNS(i, e))
    }
    async uNS(e, i)
    {
        var t = this.HXl;
        await t.Refresh(e, i);
        this.GetText(ETabViewComponent.TxtPrice)?.SetText(t.GetTotalPrice().toString()), await this.ZFS.RefreshByDataAsync(t.GetCoreItemDataList())
    }
    cNS(i, t)
    {
        var a = this.HXl?.GetCoreItemDataList();
        if (void 0 !== a)
            for (let e = 0; e < a.length; e++)
            {
                var n = a[e];
                if (n.WeaponId === i && (void 0 === t || n.PanelPos.ColIndex === t.ColIndex && n.PanelPos.RowIndex === t.RowIndex)) return e
            }
        return -1
    }
    aNS(e, i)
    {
        e = this.cNS(e, i);
        e < 0 ? this.ZFS.SelectGridProxy(-1) : (this.ZFS.IsGridDisplaying(e) || this.ZFS.ScrollToGridIndex(e, !1); this.ZFS.SelectGridProxy(e))
    }
    Ckm()
    {
        this.RcM();
        this.HXl?.CloseSmallTips()
    }
    c_M()
    {
        if (void 0 !== this.ZFS)
        {
            var i = UiNavigationNewController_1.UiNavigationNewController.GetCurrentNavigationFocusListener()?.RootUIComp;
            if (void 0 !== i)
            {
                var t = this.ZFS.GetDisplayGridStartIndex();
                a = this.ZFS.GetDisplayGridNum();
                if (!(t < 0 || a <= 0))
                    for (let e = t; e < t + a; e++)
                    {
                        var n = this.ZFS.UnsafeGetGridProxy(e);
                        if (n?.GetRootItem() === i) return n
                    }
            }
        }
    }
    GetWeaponItemRootItem(e)
    {
        if (!(void 0 === this.ZFS || e < 1)) return this.ZFS.GetGrid(e - 1)
    }
    GetItemTipsCombineInfoItem()
    {
        return this.X8u?.GetCombineInfoBtnItem()
    }
}
exports.DangoBrawlOccupationTabView = DangoBrawlOccupationTabView;
//# sourceMappingURL=DangoBrawlOccupationTabView.js.map
