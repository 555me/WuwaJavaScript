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
        this.PcM = void 0;
        this.HXl = void 0;
        this.X8u = void 0;
        this.bcM = 0;
        this.DcM = e =>
        {
            this.izg?.PlayTurnAnimation();
            this.AcM()
        };
        this.UcM = () =>
        {
            var e = new DangoBrawlOccupationTitleItem_1.DangoBrawlOccupationTitleItem;
            return e.OnClickToggleBack = this.BcM;
            e.IsCurrentOccupation = e => e === this.bcM, e
        };
        this.xcM = () => new DangoBrawlOccupationTagItem_1.DangoBrawlOccupationTagItem;
        this.Bfd = () =>
        {
            var e = new DangoBrawlOccupationWeaponItem_1.DangoBrawlOccupationWeaponItem;
            return e.OnClickToggleBack = this.VOp, e
        };
        this.BcM = (e, i) =>
        {
            i !== this.bcM && (this.Ckm(); this.UiViewSequence?.PlaySequence("Switch"); this.bcM = i; this.izg.SelectGridProxy(e); this.kcM(i))
        };
        this.VOp = (e, i) =>
        {
            this.HXl?.CloseSmallTips();
            this.GcM(i.WeaponId, i.PanelPos);
            this.HXl?.SetItemSelected(i.WeaponId, i.PanelPos), void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: i.WeaponId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                ShowCombine: !0,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.OcM = e =>
        {
            this.HXl?.CloseSmallTips();
            this.GcM(e.MyConfigId, void 0), void 0 !== this.X8u && this.X8u.RefreshAndShow(Object.assign(new DangoBrawlInterface_1.DangoBrawlItemTipsData,
            {
                ItemId: e.MyConfigId,
                From: DangoBrawlDefine_1.EDangoBrawlItemTipsFrom.Fixed,
                ShowCombine: !0,
                OperationMode: DangoBrawlDefine_1.EDangoBrawlTipsOperationMode.Selected
            }))
        };
        this.naM = e =>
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
        this.Z6M = () =>
        {
            this.X8u?.SetTipsVisible(!1);
            this.HXl?.ClearItemSelected();
            this.PcM.SelectGridProxy(-1)
        };
        this.XTt = () =>
        {
            this.Ckm()
        };
        this.FOM = () =>
        {
            var e;
            this.IsUiActiveInHierarchy() && (void 0 !== (e = this.HXl?.TryGetFocusItem()) ? this.HXl.OnClickItem(e) : void 0 !== (e = this.d8M()) && this.VOp(e.GridIndex, e.ItemData))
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
        this.izg = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(ETabViewComponent.TitleScroll); this.UcM);
        this.ESc = new GenericLayout_1.GenericLayout(this.GetMultiTemplateLayout(ETabViewComponent.TagLayout); this.xcM);
        this.PcM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(ETabViewComponent.WeaponScroll); this.GetItem(ETabViewComponent.WeaponItem).GetOwner(); this.Bfd);
        this.HXl = new DangoBrawlOccupationBackpackPanel_1.DangoBrawlOccupationBackpackPanel;
        this.X8u = new DangoBrawlItemTipsBase_1.DangoBrawlItemTipsBase;
        var e;
        i = this.GetButton(ETabViewComponent.BtnMask);
        i = (this.X8u.SetMaskAttach(i); this.HXl.SetSmallTipsMask(i); this.HXl.OnSmallTipsLock = this.Z6M; this.X8u.OnCombineInfoClick = this.naM, i.RootUIComp?.SetUIActive(!1); this.HXl.OnItemClick = this.OcM; this.HXl.SetBagTemplate(this.GetItem(ETabViewComponent.BackpackBag)); this.HXl.SetBagItemTemplate(this.GetItem(ETabViewComponent.BackpackBagItem)); this.qcM());
        await Promise.all([this.HXl.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.BackpackPanel).GetOwner());
this.X8u.CreateThenShowByActorAsync(this.GetItem(ETabViewComponent.ItemTips).GetOwner());
this.izg.RefreshByDataAsync(i)]);
        this.X8u.SetTipsVisible(!1), 0 < i.length && (e = this.FcM(i); this.bcM = i[e]; this.izg.SelectGridProxy(e, !0); this.kcM(this.bcM), void 0 !== (i = this.izg.GetItemByIndex(e))) && this.izg.LateScrollTo(i)
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(ETabViewComponent.TxtDesc));
        this.UiViewSequence?.AddSequenceStartEvent("Start"; this.DcM)
    }
    AddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.FOM)
    }
    RemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangobrawlOpenItemTipsHotkeyNotify; this.FOM)
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(ETabViewComponent.TxtDesc))
    }
    AcM()
    {
        var e = this.izg?.GetSelectedIndex() ?? -1;
        e < 0 || this.izg?.GetScrollItemByIndex(e)?.PlaySpine()
    }
    kcM(i)
    {
        var t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(i);
        if (void 0 !== t)
        {
            let e = 0;
            1 < t.IconTitle.length && (a = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(); e = a);
            var a = t.IconTitle[e];
            this.ESc.RefreshByData(t.TagIdList);
            this.SetSpriteByPath(a; this.GetSprite(ETabViewComponent.SprRole), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtRoleDesc), t.RoleDesc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(ETabViewComponent.TxtDesc), t.Desc);
            this.toy(i)
        }
    }
    qcM()
    {
        var e = [];
        for (const i of ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigList()) e.push(i.Id);
        return e
    }
    FcM(e)
    {
        var i = this.ExtraParams?.SelectedOccupationId ?? 0;
        e = e.indexOf(i);
        return 0 <= e ? e : 0
    }
    toy(e)
    {
        var i;
        void 0 !== this.HXl && void 0 !== (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(e)) && (i = e.WobblePlateId; e = e.CoreItemAttr; this.HXl.SetGridSize(DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.NcM(i, e))
    }
    async NcM(e, i)
    {
        var t = this.HXl;
        await t.Refresh(e, i);
        this.GetText(ETabViewComponent.TxtPrice)?.SetText(t.GetTotalPrice().toString()), await this.PcM.RefreshByDataAsync(t.GetCoreItemDataList())
    }
    VcM(i, t)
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
    GcM(e, i)
    {
        e = this.VcM(e, i);
        e < 0 ? this.PcM.SelectGridProxy(-1) : (this.PcM.IsGridDisplaying(e) || this.PcM.ScrollToGridIndex(e, !1); this.PcM.SelectGridProxy(e))
    }
    Ckm()
    {
        this.Z6M();
        this.HXl?.CloseSmallTips()
    }
    d8M()
    {
        if (void 0 !== this.PcM)
        {
            var i = UiNavigationNewController_1.UiNavigationNewController.GetCurrentNavigationFocusListener()?.RootUIComp;
            if (void 0 !== i)
            {
                var t = this.PcM.GetDisplayGridStartIndex();
                a = this.PcM.GetDisplayGridNum();
                if (!(t < 0 || a <= 0))
                    for (let e = t; e < t + a; e++)
                    {
                        var n = this.PcM.UnsafeGetGridProxy(e);
                        if (n?.GetRootItem() === i) return n
                    }
            }
        }
    }
    GetWeaponItemRootItem(e)
    {
        if (!(void 0 === this.PcM || e < 1)) return this.PcM.GetGrid(e - 1)
    }
    GetItemTipsCombineInfoItem()
    {
        return this.X8u?.GetCombineInfoBtnItem()
    }
}
exports.DangoBrawlOccupationTabView = DangoBrawlOccupationTabView;
//# sourceMappingURL=DangoBrawlOccupationTabView.js.map
