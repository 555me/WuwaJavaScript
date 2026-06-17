"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkinTabView = void 0;
const UE = require("ue"),
    Time_1 = require("../../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    NoCircleAttachView_1 = require("../../../AutoAttach/NoCircleAttachView"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ConfirmBoxController_1 = require("../../../ConfirmBox/ConfirmBoxController"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    LoadAsyncPromise_1 = require("../../../UiComponent/LoadAsyncPromise"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    SkinController_1 = require("../../SkinController"),
    WeaponSkinDefine_1 = require("../../Tab/Weapon/WeaponSkinDefine"),
    RoleSkinItem_1 = require("../Item/RoleSkinItem"),
    RoleSkinObtainItem_1 = require("../Item/RoleSkinObtainItem"),
    RoleSkinViewModel_1 = require("./RoleSkinViewModel");
class RoleSkinTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.kIl = void 0, this.ObtainLayout = void 0, this.L9m = void 0, this.yil =
            void 0, this.OIl = void 0, this.MFC = void 0, this.NIl = 0, this.gbl = 0, this.pbl = 0, this.SQl = !
            0, this.fTu = i => {
                var e;
                0 === i ? (e = this.OIl[this.NIl], this.Hqe(e), this.IFC(e)) : 1 === i && (e = this.OIl[this
                    .NIl], this.Hqe(e))
            }, this.P4g = i => {
                0 === i && this.IsShowOrShowing && this.oTl()
            }, this.VIl = i => {
                var e = new RoleSkinItem_1.RoleSkinItem;
                return e.CreateThenShowByActor(i), e.ButtonFunction = this.HIl, e
            }, this.qil = () => new RoleSkinObtainItem_1.RoleSkinObtainItem, this.D01 = () => {
                this.rTl(), this.oTl(), this.L9m.EndCameraInput()
            }, this.HIl = i => {
                this.NIl !== i && (this.NIl = i, this.kIl.GetCurrentSelectIndex() !== i && this.kIl
                    .AttachToIndex(i), i = this.OIl[this.NIl], this.P9m(i), ControllerHolder_1
                    .ControllerHolder.GuideController.TryFinishRunningGuides())
            }, this.jIl = i => {
                1 === i ? (this.UiViewSequence?.PlaySequence("UiIn"), this.L9m.SetCaptionItemActive(!0), this
                        .GetButton(3)
                        .RootUIComp.SetUIActive(!this.SQl)) : (this.UiViewSequence?.PlaySequence("UiOut"), this
                        .L9m.SetCaptionItemActive(!1), this.GetButton(3)
                        .RootUIComp.SetUIActive(!1)), ControllerHolder_1.ControllerHolder.GuideController
                    .TryFinishRunningGuides()
            }, this.WIl = () => {
                var i = this.OIl[this.NIl];
                SkinController_1.SkinController.OpenSkinShowView(i.GetItemId())
            }, this.QIl = () => {
                this.fbl() && (this.NIl--, this.P9m(this.OIl[this.NIl]), this.kIl.AttachToIndex(this.NIl, !1))
            }, this.KIl = () => {
                this.fbl() && (this.NIl++, this.P9m(this.OIl[this.NIl]), this.kIl.AttachToIndex(this.NIl, !1))
            }, this.$Il = i => {
                var i = 1 === i,
                    e = (this.yil.SetIsWearWeaponSkin(i), this.OIl[this.NIl]),
                    t = e.GetRoleSkinConfig()
                    .SuitWeaponSkinId;
                ModelManager_1.ModelManager.RoleSkinModel.CheckSuitWeaponFirstWear(t) && (this.GetUiNiagara(16)
                    .SetUIActive(!1), ModelManager_1.ModelManager.RoleSkinModel.RecordSuitWeaponFirstWear(t,
                        !1)), i && (t = ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfig(e
                        .GetRoleSkinConfig()
                        .SuitWeaponSkinId), this.L9m.TsUiSceneRoleActor?.Model?.CheckGetComponent(19)
                    ?.ReplaceWeaponModel(t.Models)), this.ubc(e, i), this.XIl(e, i), this.YIl(i)
            }, this.gke = () => this.fbl(), this.zIl = () => {
                var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(231);
                ConfirmBoxController_1.ConfirmBoxController.ShowConfirmBoxNew(i)
            }, this.JIl = () => {
                var i;
                ControllerHolder_1.ControllerHolder.SkinController.CheckCanWearSkinAndShowTip() && (i = this
                    .OIl[this.NIl], RoleController_1.RoleController.RoleSkinChangeRequest(this.L9m.RoleId, i
                        .ItemId, this.yil.GetIsWearWeaponSkin(), this.ZIl))
            }, this.ZIl = (i, e) => {
                i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i);
                this.XIl(i, e), this.kIl.RefreshItems()
            }, this.EFC = () => {
                this.L9m.SetTabViewParam({
                    SkinId: this.yil.GetSelectRoleSkinId()
                }), this.L9m.SetSelectTabViewName("RoleOrnamentTabView")
            }, this.IXf = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIExtendToggle],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIExtendToggle],
            [11, UE.UIButtonComponent],
            [12, UE.UIVerticalLayout],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UINiagara],
            [17, UE.UIItem],
            [18, UE.UIButtonComponent],
            [19, UE.UIGridLayout],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.jIl],
            [3, this.WIl],
            [4, this.QIl],
            [5, this.KIl],
            [10, this.$Il],
            [11, this.zIl],
            [14, this.JIl],
            [18, this.EFC]
        ]
    }
    async OnBeforeStartAsync() {
        this.L9m = this.ExtraParams, this.L9m.Bind(this.P4g), this.yil = new RoleSkinViewModel_1
            .RoleSkinViewModel, this.yil.Init(this.L9m.ViewData), this.yil.Bind(this.fTu);
        var i = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(this.yil.GetSelectRoleSkinId())
            .IsWearWeaponSkin();
        this.yil.SetIsWearWeaponSkin(i, !0), this.gbl = CommonParamById_1.configCommonParamById.GetIntConfig(
                "SkinDetailButtonGap"), await this.Ykl(), this.kIl = new NoCircleAttachView_1
            .NoCircleAttachView(this.GetItem(0)
                .GetOwner()), this.GetItem(1)
            .SetUIActive(!1), this.kIl.CreateItems(this.GetItem(1)
                .GetOwner(), -50, this.VIl), this.ObtainLayout = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(12), this.qil, this.GetItem(13)
                .GetOwner()), this.GetExtendToggle(2)
            .SetToggleState(1), this.GetExtendToggle(10)
            .CanExecuteChange.Bind(this.gke), this.eTl()
    }
    async Ykl() {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Ani_RoleSkin_Offset"),
            i = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.CurveFloat),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Ani_RoleSkin_Scale"),
            e = new LoadAsyncPromise_1.LoadAsyncPromise(e, UE.CurveFloat),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Ani_RoleSkin_Alpha"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat);
        await Promise.all([i.Promise, e.Promise, t.Promise])
            .then(i => {
                RoleSkinItem_1.RoleSkinItem.OffsetCurve = i[0], RoleSkinItem_1.RoleSkinItem.ScaleCurve = i[
                    1], RoleSkinItem_1.RoleSkinItem.AlphaCurve = i[2]
            })
    }
    eTl() {
        this.OIl = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataList(this.L9m.RoleId), this.kIl
            .ReloadView(this.OIl.length, this.OIl)
    }
    P9m(i) {
        var e = i.IsWearWeaponSkin();
        this.yil.SetIsWearWeaponSkin(e), this.yil.SetSelectRoleSkinId(i.GetItemId())
    }
    Hqe(i) {
        var e = this.yil.GetIsWearWeaponSkin(),
            t = i.GetRoleSkinConfig();
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.TitleName), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(7), t.SubDecName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t
                .BgDescription), this.ObtainLayout.SetActive(i.IsLocked() && 0 < t.ItemAccess.length), this.XIl(
                i, e), this.tTl(t.Id), this.GetButton(4)
            .RootUIComp.SetUIActive(0 < this.NIl), this.GetButton(5)
            .RootUIComp.SetUIActive(this.NIl < this.OIl.length - 1), this.SQl = i.IsOriginalSkin(), this
            .GetButton(3)
            .RootUIComp.SetUIActive(!this.SQl), this.GetItem(9)
            .SetUIActive(0 < t.SuitWeaponSkinId);
        let s = ModelManager_1.ModelManager.RoleSkinModel.CheckSuitWeaponFirstWear(t.SuitWeaponSkinId);
        s && e && (s = !1, ModelManager_1.ModelManager.RoleSkinModel?.RecordSuitWeaponFirstWear(t
                .SuitWeaponSkinId, !1)), this.GetUiNiagara(16)
            .SetUIActive(s), RoleController_1.RoleController.RefreshUiSceneRoleActor(this.L9m
                .TsUiSceneRoleActor, this.L9m.RoleId, i.ItemId);
        t = e && 0 < t.SuitWeaponSkinId;
        t && this.iTl(i), this.ubc(i, e), this.YIl(t), this.i4_(i)
    }
    ubc(i, e) {
        e = e ? 1 : 0, this.GetExtendToggle(10)
            .SetToggleStateForce(e), e = UiCameraAnimationManager_1.UiCameraAnimationManager
        .GetLastHandleData();
        e && UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(e.HandleName, !0,
            !0, "1001"), this.D9m()
    }
    XIl(i, e) {
        var t = this.GetButton(14);
        t.RootUIComp.SetUIActive(!i.IsLocked()), t.SetSelfInteractive(this.CanWearSkin(i, e))
    }
    i4_(i) {
        i.IsLocked() || (ModelManager_1.ModelManager.NewFlagModel.RemoveNewFlag(LocalStorageDefine_1
                .ELocalStoragePlayerKey.RoleSkinRedDot, i.GetItemId()), ModelManager_1.ModelManager
            .NewFlagModel.SaveNewFlagConfig(LocalStorageDefine_1.ELocalStoragePlayerKey.RoleSkinRedDot),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoleSkinRedDotRefresh, i.GetRoleId()),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MainViewRoleButtonRefreshByRoleSkin))
    }
    CanWearSkin(i, e) {
        var t;
        return !(i.IsLocked() || i.IsWear() && ((t = i.GetRoleSkinConfig()
            .SuitWeaponSkinId) <= 0 || (i = ModelManager_1.ModelManager.WeaponSkinModel
            .GetSkinIdByRoleId(i.GetRoleId()) === t) && e || !i && !e))
    }
    iTl(i) {
        0 < i.GetRoleSkinConfig()
            .SuitWeaponSkinId ? (i = ConfigManager_1.ConfigManager.SkinConfig.GetWeaponSkinConfig(i
                    .GetRoleSkinConfig()
                    .SuitWeaponSkinId), this.L9m.TsUiSceneRoleActor?.Model?.CheckGetComponent(19)
                ?.ReplaceWeaponModel(i.Models)) : this.WQl()
    }
    WQl() {
        var i, e = ModelManager_1.ModelManager.WeaponSkinModel.GetSkinIdByRoleId(this.L9m.RoleId),
            t = this.L9m.TsUiSceneRoleActor;
        e === WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID ? (i = ModelManager_1.ModelManager.WeaponModel
            .GetWeaponDataByIncId(this.L9m.WeaponIncId)
            .GetWeaponConfig(), t?.Model?.CheckGetComponent(19)
            ?.ReplaceWeaponModel(i.Models)) : (i = ConfigManager_1.ConfigManager.SkinConfig
            .GetWeaponSkinConfig(e), t?.Model?.CheckGetComponent(19)
            ?.ReplaceWeaponModel(i.Models))
    }
    YIl(i) {
        i ? RoleController_1.RoleController.PlayRoleMontage(6, !1) : RoleController_1.RoleController
            .PlayRoleMontage(3, !1)
    }
    OnBeforeShow() {
        var i = this.L9m.GetTabViewParam(),
            i = (void 0 !== i?.SkinId && this.yil.SetSelectRoleSkinId(i.SkinId, !0), this.OIl.findIndex(i => i
                .ItemId === this.yil.GetSelectRoleSkinId())),
            i = (this.kIl.AttachToIndex(i, !0), this.NIl = i, this.OIl[this.NIl]);
        this.kIl.RefreshItems(), this.P9m(i), this.L9m.SetModelState(0), EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnRoleSkinSubViewShow, 0 === this.NIl && 1 < this.OIl.length)
    }
    tTl(i) {
        i = ModelManager_1.ModelManager.InventoryModel.GetGetWayDataList(i);
        this.ObtainLayout.RefreshByData(i)
    }
    OnBeforeHide() {
        this.rTl(), this.L9m.EndCameraInput()
    }
    OnBeforeDestroy() {
        this.L9m.UnBind(this.P4g), this.yil.UnBind(this.fTu)
    }
    rTl() {
        this.WQl()
    }
    oTl() {
        var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.L9m.RoleId);
        void 0 !== i && void 0 !== this.L9m.TsUiSceneRoleActor && RoleController_1.RoleController
            .RefreshUiSceneRoleActor(this.L9m.TsUiSceneRoleActor, this.L9m.RoleId, i.GetRoleSkinId())
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01)
    }
    fbl() {
        if (0 !== this.pbl && Time_1.Time.Now - this.pbl <= this.gbl) return !1;
        return this.pbl = Time_1.Time.Now, !0
    }
    D9m() {
        var i = this.yil.GetRoleTabCameraInputData(this.L9m.GetDragItem(), this.L9m.TsUiSceneRoleActor);
        this.L9m.StartCameraInput(i, !0)
    }
    IFC(r) {
        var i = ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllOrnaments(r.GetItemId(), !0),
            e = this.GetItem(17);
        if (0 === i.length) e.SetUIActive(!1);
        else {
            e.SetUIActive(!0), this.MFC || (this.MFC = new GenericLayout_1.GenericLayout(this.GetGridLayout(19),
                this.IXf, this.GetItem(20)
                .GetOwner()));
            const n = [];
            for (const t of i) n.push([{
                ItemId: t,
                IncId: 0
            }, 0]);
            this.MFC.RefreshByData(n, () => {
                for (let i = 0; i < n.length; i++) {
                    var e, t, s = this.MFC.GetLayoutItemByIndex(i);
                    s && (e = n[i][0].ItemId, t = ModelManager_1.ModelManager.RoleOrnamentModel
                        .IsSkinWearingOrnament(e, r.GetItemId()), s.SetSelectVisible(t), s
                        .SetLockBlackVisible(!ModelManager_1.ModelManager.RoleOrnamentModel
                            .IsOwnOrnament(e)))
                }
            })
        }
    }
}
exports.RoleSkinTabView = RoleSkinTabView;
//# sourceMappingURL=RoleSkinTabView.js.map
