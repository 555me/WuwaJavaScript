"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevRootView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../../../Common/FilterSort/FilterSortEntrance"),
    CommonSelectItem_1 = require("../../../Roguelike/View/CommonSelectItem"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevMediumItemGrid_1 = require("../Item/RoleDevMediumItemGrid"),
    RoleDevRootTabItem_1 = require("../Item/RoleDevRootTabItem"),
    RoleDevTagItem_1 = require("../Item/RoleDevTagItem"),
    RoleDevPhantomViewItem_1 = require("../PhantomPage/RoleDevPhantomViewItem"),
    RoleDevController_1 = require("../RoleDevController"),
    RoleDevDefine_1 = require("../RoleDevDefine"),
    RoleDevUtils_1 = require("../RoleDevUtils"),
    RoleDevRoleViewItem_1 = require("../RolePage/RoleDevRoleViewItem"),
    RoleDevSkillViewItem_1 = require("../SkillPage/RoleDevSkillViewItem"),
    RoleDevWeaponViewItem_1 = require("../WeaponPage/RoleDevWeaponViewItem"),
    RoleDevSelectionMediumItemGrid_1 = require("./RoleDevSelectionMediumItemGrid"),
    RoleDevViewModel_1 = require("./RoleDevViewModel");
class RoleDevRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.WEd = void 0, this.cyd = void 0, this.Tnd = void 0, this.J1d = void 0, this
            .Z1d = void 0, this.eud = void 0, this.tud = void 0, this.dqc = void 0, this.adi = void 0, this
            .yvt = void 0, this.GEo = [], this.Pnd = new RoleDevViewModel_1.RoleDevViewModel, this.oTd = void 0,
            this.Hsd = void 0, this.sud = 0, this.dLd = void 0, this.Ryd = 0, this.mLd = !0, this.AWd = 0, this
            .gpm = !1, this.S9d = () => {
                var e = ModelManager_1.ModelManager.RoleDevModel.DevTargetRoleId,
                    t = this.TempRoleMarkRoleId;
                0 !== e && t !== e ? ControllerHolder_1.ControllerHolder.ScrollingTipsController
                    .ShowTipsByTextId("RoleProject_Tips11") : 0 === e && 0 !== t && ControllerHolder_1
                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoleProject_Tips13"), this.DWd(
                        e), this.eVd(this.CurSelectRoleId), this.WEd.RefreshWithoutDataSync()
            }, this.OnRoleSelect = () => {
                this.Iyd()
            }, this.TTt = () => {
                this.p2d(), this.Iyd()
            }, this.cHe = () => {
                var e = new RoleDevMediumItemGrid_1.RoleDevMediumItemGrid;
                return e.BindOnExtendToggleStateChanged(e => {
                    var t = e.State,
                        e = e.Data;
                    this.xnd(t, e)
                }), e.BindOnCanExecuteChange(this.dyd), e
            }, this.eRm = (e, t) => {
                this.Pnd.RoleDevPhantomViewItemData?.RefreshSuitDataList(), this.Iyd()
            }, this.myd = () => {
                var e = new RoleDevSelectionMediumItemGrid_1.RoleDevSelectionMediumItemGrid;
                return e.BindOnExtendToggleStateChanged(e => {
                    var t = e.State,
                        e = e.Data;
                    this.fyd(t, e)
                }), e.BindOnCanExecuteChange(this.gyd), e
            }, this.nMm = e => {
                this.p2d()
            }, this.C0o = (e, t, i) => {
                e = this.lKd(e);
                this.Pnd.SetRoleDataList(e), this.Cyd(e, t, i)
            }, this.xnd = (e, t) => {
                1 === e && (e = t.GetRoleConfig()
                    .Id, this.cyd?.DeselectCurrentGridProxy(), this.WEd?.DeselectCurrentGridProxy(), this
                    .pyd(e, 0), this.Cxd(this.CurSelectTab), this.UiViewSequence.PlayOrReplaySequenceByName(
                        "Switch"))
            }, this.fyd = (e, t) => {
                1 === e && (e = t.Id, this.cyd?.DeselectCurrentGridProxy(), this.WEd
                ?.DeselectCurrentGridProxy(), this.pyd(e, 1), this.Cxd(this.CurSelectTab), this
                    .UiViewSequence.PlayOrReplaySequenceByName("Switch"))
            }, this.dyd = (e, t, i) => {
                e = e.GetRoleConfig()
                    .Id;
                return !(1 === i && 0 === this.CurSelectRoleListType && this.CurSelectRoleId === e)
            }, this.gyd = (e, t, i) => {
                e = e.Id;
                return !(1 === i && 1 === this.CurSelectRoleListType && this.CurSelectRoleId === e)
            }, this.C5e = () => {
                var e = new RoleDevRootTabItem_1.RoleDevRootTabItem;
                return e.OnClickToggleCallBack = this.etc, e.CanClickCallBack = this.Bnd, this.GEo.push(e), e
            }, this.etc = e => {
                this.dMm(e), this.Cxd(e)
            }, this.Bnd = (e, t) => e !== this.dLd || 1 !== t, this.Z4d = () => {
                var t = this.CurSelectRoleId;
                if (ModelManager_1.ModelManager.RoleModel.IsRoleOwned(t)) {
                    var i = this.TempRoleMarkRoleId;
                    let e = 0;
                    e = i === t ? 0 : t, RoleDevController_1.RoleDevController.RequestRecordRoleMarkOperation(
                        e), this.UWd(e)
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIGridLayout],
            [2, UE.UIGridLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIHorizontalLayout],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [22, this.Z4d]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleSystemChangeRole, this.OnRoleSelect),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItemList, this.TTt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleSystemChangeRole, this.OnRoleSelect),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItemList, this.TTt)
    }
    async OnBeforeStartAsync() {
        this.Tnd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.C5e);
        var e = this.GetItem(3)
            .GetOwner();
        this.cyd = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.myd, e), this.WEd =
            new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.cHe, e), this.adi =
            new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4), this.C0o), await Promise.all([this
                .jnd(), this.Hnd(), this.nTd(), this.sTd(), this.Cpm(), ControllerHolder_1.ControllerHolder
                .HandBookController.SendIllustratedInfoRequestAsync([1])
            ])
    }
    OnStart() {
        this.fLd()
    }
    async OnBeforeShowAsyncImplementImplement() {
        var e = this.OpenParam,
            t = (this.Pnd.InitHotRoleDataList(), ModelManager_1.ModelManager.RoleModel
            .GetAllConfigRoleDataList());
        this.DWd(ModelManager_1.ModelManager.RoleDevModel.DevTargetRoleId), this.IsFirstEnter && (this
                .SetIsFirstEnter(!1), this.SetCurSelectRoleId(e), e = this.iud(), this.SetCurSelectTab(e)), 0 <
            t.length && this.Pnd.InitAllDevItemDataByRoleId(this.CurSelectRoleId), this.gpm = !0, this.adi
            .UpdateData(47, t), await Promise.all([this.cyd.RefreshByDataAsync(this.Pnd.HotRoleDataList, !1),
                this.WEd.RefreshByDataAsync(this.Pnd.RoleDataList, !1)
            ]), this.gpm = !1, this.GetGridLayout(1)
            .RootUIComp.SetUIActive(0 < this.Pnd.HotRoleDataList.length), this.pyd(this.CurSelectRoleId, this
                .CurSelectRoleListType), this.Cxd(this.CurSelectTab), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnRoleDevViewOpen)
    }
    gLd() {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (UiModelUtil_1.UiModelUtil.SetVisible(e.Model, !0), UiModelUtil_1.UiModelUtil.ModelFadeOut(e.Model,
            "TerminalSkinRoleFadeOutCurve"))
    }
    fLd() {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (UiModelUtil_1.UiModelUtil.SetDitherEffect(e.Model, 0), UiModelUtil_1.UiModelUtil.SetVisible(e
            .Model, !1))
    }
    async nTd() {
        var e = this.GetItem(8);
        e && !this.oTd && (this.oTd = new RoleDevTagItem_1.RoleDevTagItem, await this.oTd.CreateByActorAsync(e
            .GetOwner()))
    }
    async sTd() {
        var e = this.GetItem(10);
        e && (this.Hsd = new CommonSelectItem_1.CommonElementItem, await this.Hsd.CreateByActorAsync(e
        .GetOwner()), e.SetUIActive(!0))
    }
    async Hnd() {
        this.dqc = new PopupCaptionItem_1.PopupCaptionItem, this.dqc.SetCloseCallBack(() => {
            this.xpt()
        }), await this.dqc.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner()), this.dqc.SetTitleByTextIdAndArgNew("RoleProject_Name")
    }
    xpt() {
        this.CloseMe()
    }
    async jnd() {
        this.J1d = new RoleDevRoleViewItem_1.RoleDevRoleViewItem, this.Z1d = new RoleDevWeaponViewItem_1
            .RoleDevWeaponViewItem, this.eud = new RoleDevPhantomViewItem_1.RoleDevPhantomViewItem, this.tud =
            new RoleDevSkillViewItem_1.RoleDevSkillViewItem, this.tud.OnPlanChangeCallback = this.nMm,
            await Promise.all([this.J1d.CreateByResourceIdAsync("UiItem_PlanRole", this.GetItem(13), !1), this
                .Z1d.CreateByResourceIdAsync("UiItem_PlanWeapon", this.GetItem(17), !1), this.eud
                .CreateByResourceIdAsync("UiItem_PlanVision", this.GetItem(19), !1), this.tud
                .CreateByResourceIdAsync("UiItem_PlanRoleSkill", this.GetItem(15), !1)
            ]), this.eud.OnChangeFetterGroupSuccessCallBack = this.eRm
    }
    async Cpm() {
        this.yvt = [{
            TabIndex: 0,
            TabName: "RoleProject_Role",
            TabIsUpgrade: !1,
            TabIsFinish: !1
        }, {
            TabIndex: 1,
            TabName: "RoleProject_Weapon",
            TabIsUpgrade: !1,
            TabIsFinish: !1
        }, {
            TabIndex: 2,
            TabName: "RoleProject_Phantom",
            TabIsUpgrade: !1,
            TabIsFinish: !1
        }, {
            TabIndex: 3,
            TabName: "RoleProject_Skill",
            TabIsUpgrade: !1,
            TabIsFinish: !1
        }], await this.Tnd.RefreshByDataAsync(this.yvt)
    }
    p2d() {
        var e = this.Pnd.RoleDevRoleViewItemData,
            t = this.Pnd.RoleDevWeaponViewItemData,
            i = this.Pnd.RoleDevSkillViewItemData,
            s = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(this.CurSelectRoleId),
            h = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.CurSelectRoleId),
            r = s || !h;
        for (const a of this.yvt) switch (a.TabIndex) {
            case 0:
                a.TabIsUpgrade = !r && e.IsAllMaterialEnough, a.TabIsFinish = !r && e.IsFinish;
                break;
            case 1:
                a.TabIsUpgrade = !r && t.DevItemData.IsAllMaterialEnough && t.IsWeaponHighQuality, a
                    .TabIsFinish = !r && t.DevItemData.IsFinish;
                break;
            case 2:
                a.TabIsUpgrade = !1, a.TabIsFinish = !1;
                break;
            case 3:
                a.TabIsUpgrade = !r && i.IsCurrentPlanAllMaterialEnough, a.TabIsFinish = !r && i
                    .IsPerfectPlanFinished
        }
        this.Tnd.RefreshWithoutDataSync()
    }
    lKd(e) {
        var t = ModelManager_1.ModelManager.RoleDevModel.DevTargetRoleId;
        if (0 === t) return e;
        var i = [],
            s = [];
        for (const h of e)(h.GetRoleId() === t ? i : s)
            .push(h);
        return [...i, ...s]
    }
    Cyd(e, t, i) {
        this.gpm || this.WEd.RefreshByData(e, () => {
            0 === this.CurSelectRoleListType && this.WEd.SelectGridProxyByKey(this.CurSelectRoleId, !1)
        }, !0)
    }
    iud() {
        return ModelManager_1.ModelManager.RoleModel.IsRoleOwned(this.CurSelectRoleId) && this.Pnd
            .RoleDevRoleViewItemData && this.Pnd.RoleDevRoleViewItemData.RoleLevelIsMax ? this.Pnd
            .RoleDevWeaponViewItemData && this.Pnd.RoleDevWeaponViewItemData.DevItemData.WeaponIsMaxLevel ? 2 :
            1 : 0
    }
    rud(e) {
        var t, i = this.GetText(9);
        0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e) || 0 === (e = ConfigManager_1.ConfigManager
                .RoleDevConfig.GetRoleDevProjectConfig(e))
            .KeyProperty ? i?.SetUIActive(!1) : (t = ConfigManager_1.ConfigManager.RoleDevConfig
                .GetPropertyIndexConfigByIndex(e.KeyProperty), i?.SetUIActive(!0), e = 1 === e.PropertyValue[
                0] ? e.PropertyValue[1].toString() : (e.PropertyValue[1] / 100)
                .toFixed(1) + "%", t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) + " " + e,
                e = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "RoleProject_TargetProperty"), t), i?.SetText(e))
    }
    NPd(e) {
        this.slo(e.GetRoleConfig()
            .Id, 0)
    }
    Syd(e) {
        this.slo(e.Id, 1)
    }
    slo(t, e) {
        0 === e ? this.WEd.SelectGridProxyByKey(t, !1) : -1 !== this.Pnd.HotRoleDataList.findIndex(e => e.Id ===
            t) && this.cyd.SelectGridProxyByKey(t, !1), this.Myd(t, e), this.p2d(), this.Fnd(this
            .CurSelectTab), this.dMm(this.CurSelectTab)
    }
    CLd(t, i) {
        if (this.oTd) {
            let e = 3;
            e = 0 === i ? RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(t) : this.Pnd.HotRoleDataList.find(
                    e => e.Id === t)
                ?.TypeTag ?? 3, this.oTd.SetData(e)
        }
    }
    Myd(e, t) {
        this.Eyd(e, t), this.tje(e), this.Zke(e), this.Wsd(e), this.CLd(e, t), this.rud(e), this.eVd(e), this
            .Iyd()
    }
    eVd(e) {
        this.tVd(e), this.UWd()
    }
    Iyd() {
        switch (this.CurSelectTab) {
            case 0:
                var e = this.Pnd.RoleDevRoleViewItemData;
                e && this.J1d?.Refresh(e);
                break;
            case 1:
                e = this.Pnd.RoleDevWeaponViewItemData;
                e && this.Z1d?.RefreshByData(e);
                break;
            case 2:
                e = this.Pnd.RoleDevPhantomViewItemData;
                e && this.eud?.Refresh(e);
                break;
            case 3:
                e = this.Pnd.RoleDevSkillViewItemData;
                e && this.tud?.Refresh(e)
        }
    }
    Eyd(e, t) {
        this.SetCurSelectRoleId(e), this.Pnd.InitAllDevItemDataByRoleId(e)
    }
    pyd(t, e) {
        this.SetCurSelectRoleId(t), this.SetCurSelectRoleListType(e), 0 === e ? (e = this.Pnd.RoleDataList.find(
            e => e.GetRoleConfig()
            .Id === t)) && this.NPd(e) : (e = this.Pnd.HotRoleDataList.find(e => e.Id === t)) && this.Syd(e)
    }
    dMm(e) {
        this.SetCurSelectTab(e), this.vyd(e);
        e = RoleDevDefine_1.tabTypeToMainPageMap[e];
        RoleDevController_1.RoleDevController.LogRoleDevPageClick(this.CurSelectRoleId, e)
    }
    Cxd(e) {
        switch (e) {
            case 0:
                this.ghm();
                break;
            case 1:
                this.Chm();
                break;
            case 2:
                this.phm();
                break;
            case 3:
                this.vhm()
        }
    }
    ghm() {
        this.J1d?.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
    Chm() {
        this.Z1d?.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
    phm() {
        this.eud?.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
    vhm() {
        this.tud?.UiViewSequence?.PlayOrReplaySequenceByName("Start")
    }
    vyd(e) {
        this.Fnd(e), this.Nnd()
    }
    Fnd(e) {
        this.Tnd?.SelectGridProxy(e, !1)
    }
    Nnd() {
        var e = 0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(this.CurSelectRoleId),
            t = (this.GetItem(21)
                .SetUIActive(!e), this.CurSelectTab),
            i = 0 === t,
            i = (this.GetItem(13)
                .SetUIActive(i), this.GetItem(14)
                .SetUIActive(i), this.J1d?.SetUiActive(i), 1 === t),
            i = (this.GetItem(17)
                .SetUIActive(i), this.GetItem(18)
                .SetUIActive(i), this.Z1d?.SetUiActive(i), 2 === t),
            e = (e && i ? (this.GetItem(19)
                .SetUIActive(!1), this.GetItem(20)
                .SetUIActive(!1), this.eud?.SetUiActive(!1), this.GetItem(21)
                .SetUIActive(!0)) : (this.GetItem(19)
                .SetUIActive(i), this.GetItem(20)
                .SetUIActive(i), this.eud?.SetUiActive(i), this.GetItem(21)
                .SetUIActive(!1)), 3 === t);
        this.GetItem(15)
            .SetUIActive(e), this.GetItem(16)
            .SetUIActive(e), this.tud?.SetUiActive(e), this.Iyd()
    }
    tje(e) {
        var t;
        0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e) ? (t = ConfigManager_1.ConfigManager
            .RoleDevConfig.GetRoleDevProsProjectConfig(e), this.GetText(6)
            .SetText(t.RoleName)) : (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.Name))
    }
    Zke(e) {
        var t, i, s = this.GetTexture(5);
        0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e) ? (t = ConfigManager_1.ConfigManager
            .RoleDevConfig.GetRoleDevProsProjectConfig(e)
            .RoleHeadIconSmall, this.SetTextureByPath(t, s)) : (t = ConfigManager_1.ConfigManager.RoleConfig
            .GetRoleConfig(e), i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(e)
            ?.GetRoleSkinId() ?? 0, this.SetRoleIconByRoleIdOrSkinId(t.RoleHeadIcon, s, e, i, void 0))
    }
    tVd(e) {
        e = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(e);
        this.GetExtendToggle(22)
            .RootUIComp.SetUIActive(e)
    }
    DWd(e) {
        this.AWd = e
    }
    UWd(e) {
        var t = this.CurSelectRoleId,
            e = e ?? this.TempRoleMarkRoleId;
        this.rVd(e === t ? 1 : 0)
    }
    rVd(e) {
        this.GetExtendToggle(22)
            ?.SetToggleState(e)
    }
    Wsd(e) {
        var t;
        0 === RoleDevUtils_1.RoleDevUtils.GetRoleTypeTagByRoleId(e) ? (t = ConfigManager_1.ConfigManager
            .RoleDevConfig.GetRoleDevProsProjectConfig(e)
            .ElementId, this.Hsd?.Refresh(t, !1, 0)) : (t = ConfigManager_1.ConfigManager.RoleConfig
            .GetRoleConfig(e)
            .ElementId, this.Hsd?.Refresh(t, !1, 0))
    }
    SetCurSelectRoleId(e) {
        this.sud = e
    }
    SetCurSelectTab(e) {
        this.dLd = e
    }
    SetCurSelectRoleListType(e) {
        this.Ryd = e
    }
    SetIsFirstEnter(e) {
        this.mLd = e
    }
    get CurSelectTab() {
        return this.dLd
    }
    get CurSelectRoleId() {
        return this.sud
    }
    get CurSelectRoleListType() {
        return this.Ryd
    }
    get IsFirstEnter() {
        return this.mLd
    }
    get TempRoleMarkRoleId() {
        return this.AWd
    }
    ClearCache() {
        this.sud = 0, this.dLd = void 0, this.AWd = 0
    }
    OnBeforeDestroy() {
        this.gLd(), this.ClearCache()
    }
}
exports.RoleDevRootView = RoleDevRootView;
//# sourceMappingURL=RoleDevRootView.js.map
