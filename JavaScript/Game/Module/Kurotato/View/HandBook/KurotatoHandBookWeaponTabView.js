"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoHandBookWeaponTabView = void 0;
const UE = require("ue"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoWeaponMediumItemGrid_1 = require("../Components/KurotatoWeaponMediumItemGrid"),
    KurotatoItemInfoTipPanel_1 = require("../Overview/KurotatoItemInfoTipPanel"),
    KurotatoHandBookWeaponViewTabItem_1 = require("./KurotatoHandBookWeaponViewTabItem");
class KurotatoHandBookWeaponTabView extends UiTabViewBase_1.UiTabViewBase { constructor() { super(...arguments), this
                .CNe = void 0, this.Esc = -1, this.B7t = void 0, this.xdC = void 0, this.wTp = void 0, this.$wn =
                t => { 0 === this.Esc && this.CNe.ReadKurotatoWeaponRedDot(), 1 === this.Esc && this.CNe
                        .ReadKurotatoItemRedDot(), this.Esc = t, this.B7t?.SelectGridProxyByKey(t); const i = 0 ===
                        t ? this.CNe.GetKurotatoWeaponList() : this.CNe.GetKurotatoItemList();
                    this.xdC?.SelectGridProxy(-1), this.xdC?.RefreshByData(i, () => { this.PTp(i[0].Id), this
                            .GetScrollViewWithScrollbar(6)
                            ?.SetScrollProgress(0) }, !0); var [t, e] = 0 === t ? this.CNe.GetWeaponUnlockNum() :
                        this.CNe.GetItemUnlockNum();
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), "Kurotato_Handbook_Collect", t, e) }, this
                .PTp = t => { this.xdC?.SelectGridProxyByKey(t), this.wTp?.Refresh(this.Esc, t, !0, !1) }, this
                .Hwn = () => { var t = new KurotatoHandBookWeaponViewTabItem_1
                    .KurotatoHandBookWeaponViewTabItem; return t.OnToggleCallBack = this.$wn, t }, this.O6u =
            () => { const i = new KurotatoWeaponMediumItemGrid_1.KurotatoWeaponMediumItemGrid; return i
                        .IsShowItemCount = !1, i.IsShowLock = !0, i.IsShowNew = !0, i.BindCallback(t => { 1 === t &&
                                this.PTp(i.Data.Id) }), i } } OnRegisterComponent() { this
                .ComponentRegisterInfos = [
                    [0, UE.UILayoutBase],
                    [1, UE.UIItem],
                    [2, UE.UILayoutBase],
                    [3, UE.UIItem],
                    [4, UE.UIText],
                    [5, UE.UIItem],
                    [6, UE.UIScrollViewWithScrollbarComponent]
                ] } async OnBeforeStartAsync() { this.CNe = ActivityControllerHolder_1.ActivityControllerHolder
                .KurotatoActivityController.GetActivityData(), this.B7t = new GenericLayout_1.GenericLayout(this
                    .GetLayoutBase(0), this.Hwn), this.xdC = new GenericLayout_1.GenericLayout(this
                    .GetLayoutBase(2), this.O6u); var t = [];
            t.push(this.B7t.RefreshByDataAsync([0, 1])), this.wTp = new KurotatoItemInfoTipPanel_1
                .KurotatoItemInfoTipPanel, this.wTp.IsOutside = !0, this.wTp.IsInHandBook = !0, t.push(this.wTp
                    .CreateThenShowByActorAsync(this.GetItem(5)
                        .GetOwner())), await Promise.all(t), this.$wn(0) } OnShowUiTabViewFromToggle() { this
                .GetTabBehavior(UiTabSequence_1.UiTabSequence)
                ?.PlaySequence("Switch"), this.GV0() } OnShowUiTabViewFromView() { this.GV0() } GV0() {-1 !==
                this.Esc && this.xdC?.RefreshWithoutDataSync() } HideUiTabView(t) { super.HideUiTabView(t), this
                .CNe.ReadKurotatoItemRedDot(), this.CNe.ReadKurotatoWeaponRedDot() } } exports
    .KurotatoHandBookWeaponTabView = KurotatoHandBookWeaponTabView;
//# sourceMappingURL=KurotatoHandBookWeaponTabView.js.map
