"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleOrnamentTabView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    RoleController_1 = require("../../../RoleUi/RoleController"),
    UiCameraAnimationDefine_1 = require("../../../UiCameraAnimation/UiCameraAnimationDefine"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    UiCameraHandleData_1 = require("../../../UiCameraAnimation/UiCameraContext/UiCameraHandleData"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleOrnamentObtainItem_1 = require("./RoleOrnamentObtainItem"),
    RoleOrnamentViewModel_1 = require("./RoleOrnamentViewModel"),
    RoleSkinOrnamentItem_1 = require("./RoleSkinOrnamentItem");
class RoleOrnamentTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.L9m = void 0, this.yil = void 0, this.AZs = void 0, this.LFC = void 0, this
            .bFC = void 0, this.ZAt = void 0, this.hFp = !1, this.wFC = () => {
                var e = new RoleSkinOrnamentItem_1.RoleSkinOrnamentItem;
                return e.SetClickOrnamentCallback(this.PFC), e.SetGetPreviewSkinIdFunc(this.AFC), e
                    .SetGetPreviewOrnamentIdFunc(this.DFC), e
            }, this.UFC = () => new RoleOrnamentObtainItem_1.RoleOrnamentObtainItem, this.YPp = () => {
                this.GetItem(0)
                    .SetUIActive(!1)
            }, this.P4g = e => {
                0 === e && this.IsShowOrShowing && (this.oTl(), this.m4C())
            }, this.fTu = e => {
                0 === e ? (this.xFC(), this.BFC(), this.g4C(), this.iep(!0), this.ZZC()) : 1 === e && this.kFC()
            }, this.jIl = e => {
                var t = this.GetItem(0);
                1 === e ? (this.L9m.SetCaptionItemActive(!0), t.SetUIActive(!0), this.UiViewSequence
                    .PlaySequence("UiIn", !0)) : (this.L9m.SetCaptionItemActive(!1), this.UiViewSequence
                    .PlaySequence("UiOut", !0)), this.iep(), this.ZZC()
            }, this.sOt = () => {
                var e, t, i = this.yil.GetSelectedSkinId();
                ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i)
                    .IsLocked() ? (this.L9m.SetTabViewParam({
                        SkinId: i
                    }), this.L9m.SetSelectTabViewName("RoleSkinTabView")) : ControllerHolder_1.ControllerHolder
                    .RoleController.CheckCanWearOrnamentAndShowTip() && (e = this.yil.GetSelectedOrnamentId(),
                        ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(e)) && (t = ModelManager_1
                        .ModelManager.RoleOrnamentModel.IsSkinWearingOrnament(e, i), ControllerHolder_1
                        .ControllerHolder.RoleController.RequestChangeOrnamentRequest(i, e, !t))
            }, this.PFC = (e, t) => {
                var i = this.yil.GetSelectedOrnamentId();
                this.yil.SetPreSelectedOrnamentId(i), this.yil.SetSelectedSkinId(e), this.yil
                    .SetSelectedOrnamentId(t)
            }, this.D01 = () => {
                this.oTl(), this.m4C(), this.L9m.EndCameraInput()
            }, this.qFC = () => {
                this.m4C(!0), this.xFC(!1), this.OFC()
            }, this.GFC = () => {
                this.FFC(), this.NFC()
            }, this.AFC = () => this.yil.GetSelectedSkinId(), this.DFC = () => this.yil.GetSelectedOrnamentId()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UIItem],
            [4, UE.UIVerticalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIDraggableComponent],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.jIl]
        ]
    }
    async OnBeforeStartAsync() {
        this.L9m = this.ExtraParams, this.L9m.Bind(this.P4g), this.yil = new RoleOrnamentViewModel_1
            .RoleOrnamentViewModel, this.yil.Init(this.L9m.ViewData), this.yil.Bind(this.fTu), this.bFC =
            new RoleOrnamentHintItem, await this.bFC.CreateByActorAsync(this.GetItem(9)
                .GetOwner()), this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateByActorAsync(this
                .GetItem(3)
                .GetOwner()), this.ZAt.SetFunction(this.sOt), this.AZs = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(1), this.wFC, this.GetItem(10)
                .GetOwner()), this.LFC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this.UFC,
                this.GetItem(5)
                .GetOwner());
        var e = this.GetExtendToggle(2);
        e.RootUIComp.SetUIActive(!0), e.SetToggleState(1), this.GetDraggable(8)
            .RootUIComp.SetUIActive(!1), this.UiViewSequence.AddSequenceFinishEvent("UiOut", this.YPp)
    }
    OnBeforeShow() {
        var e = this.L9m.GetModelState(),
            e = (2 !== e && 3 !== e || (this.hFp = !0), this.L9m.ViewData);
        e.SkipOrnamentCameraBlend && (this.hFp = !0, e.SkipOrnamentCameraBlend = !1), this.L9m.SetModelState(0),
            RoleController_1.RoleController.PlayRoleMontage(3, !1), this.FFC(), this.NFC(), this.kFC()
    }
    OnBeforeHide() {
        this.L9m.EndCameraInput()
    }
    OnBeforeDestroy() {
        this.L9m.UnBind(this.P4g), this.yil.UnBind(this.fTu)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnOrnamentChange, this.qFC), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnOrnamentUnlock, this.GFC)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentChange, this.qFC), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentUnlock, this.GFC)
    }
    FFC() {
        let e = void 0,
            t = void 0;
        var i = this.L9m.GetTabViewParam();
        void 0 !== i?.SkinId && (e = i.SkinId, t = i.OrnamentId ?? this.yil.GetDefaultOrnamentId(e)), t = (t =
                void 0 === e && void 0 !== (e = this.yil.GetDefaultSkinId(this.L9m.RoleId)) && e !== this.yil
                .GetSelectedSkinId() ? this.yil.GetDefaultOrnamentId(e) : t) ?? this.yil.GetDefaultOrnamentId(
            e), this.yil.SetSelectedSkinId(e), this.yil.SetSelectedOrnamentId(t)
    }
    xFC(e = !0) {
        var t = ModelManager_1.ModelManager.RoleOrnamentModel,
            i = this.yil.GetSelectedOrnamentId(),
            s = t.GetRoleOrnamentData(i),
            s = (this.T2e(s.GetName(), s.GetBgDescription()), this.yil.GetSelectedSkinId()),
            n = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(s)
            .IsLocked(),
            r = t.IsOwnOrnament(i),
            a = n && r,
            h = (a && this.bFC.SetShowText("OrnamentUiText_04"), r && !n),
            o = ModelManager_1.ModelManager.RoleOrnamentModel.IsSkinWearingOrnament(i, s),
            _ = (h && this.ZAt.SetShowText(o ? "OrnamentUiText_02" : "OrnamentUiText_01"), !r),
            _ = (this.LFC.SetActive(_), _ && this.tTl(i), t.GetConflictOrnamentsOnSkin(i, s, !1)),
            t = !o && 0 < _.length,
            s = (t && (i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(_[0]), this.bFC
                .SetLocalText("OrnamentUiText_03", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i
                    .Name)), e) && (this.UiViewSequence.StopSequenceByKey("RedTips"), this.UiViewSequence
                .PlaySequence("RedTips")), this.bFC.SetActive(a || t), r && n);
        s && this.ZAt.SetShowText("OrnamentUiText_07"), this.ZAt.SetUiActive(h || s), e && (this.UiViewSequence
            .StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence("Switch"))
    }
    g4C() {
        var e = this.yil.GetSelectedOrnamentId(),
            t = this.yil.GetSelectedSkinId(),
            i = [];
        for (const s of ModelManager_1.ModelManager.RoleOrnamentModel.GetWearPreviewOrnamentResult(e, t)) i
            .push(UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(t, s));
        UiModelUtil_1.UiModelUtil.RefreshRoleOrnaments(this.L9m.TsUiSceneRoleActor.Model, i)
    }
    T2e(e, t) {
        this.GetText(6)
            .ShowTextNew(e), this.GetText(7)
            .ShowTextNew(t)
    }
    NFC() {
        var e = this.L9m.RoleId,
            e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataList(e);
        e.sort((e, t) => {
            e = e.IsWear();
            return e === t.IsWear() ? 0 : e ? -1 : 1
        }), this.AZs.RefreshByData(e)
    }
    tTl(e) {
        e = ModelManager_1.ModelManager.InventoryModel.GetGetWayDataList(e);
        this.LFC.RefreshByData(e)
    }
    kFC() {
        RoleController_1.RoleController.RefreshUiSceneRoleActor(this.L9m.TsUiSceneRoleActor, this.L9m.RoleId,
            this.yil.GetSelectedSkinId())
    }
    BFC() {
        for (const e of this.AZs.GetLayoutItemList()) e?.RefreshGridSelected()
    }
    OFC() {
        for (const e of this.AZs.GetLayoutItemList()) e?.RefreshOrnamentItems()
    }
    oTl() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.L9m.RoleId);
        void 0 !== e && void 0 !== this.L9m.TsUiSceneRoleActor && RoleController_1.RoleController
            .RefreshUiSceneRoleActor(this.L9m.TsUiSceneRoleActor, this.L9m.RoleId, e.GetRoleSkinId())
    }
    m4C(e = !1) {
        if (void 0 !== this.L9m.TsUiSceneRoleActor) {
            var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.L9m.RoleId),
                i = e ? this.yil.GetSelectedSkinId() : t.GetRoleSkinId(),
                s = [];
            for (const n of ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllWearingOrnaments(i)) s.push(
                UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(i, n));
            UiModelUtil_1.UiModelUtil.RefreshRoleOrnaments(this.L9m.TsUiSceneRoleActor.Model, s)
        }
    }
    ZZC() {
        var e = this.yil.GetSelectedOrnamentId();
        ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e)
            .UiRoleState && ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(13)
    }
    U9m() {
        return this.yil.GetOrnamentTabCameraInputData(this.L9m.GetDragItem(), this.L9m.TsUiSceneRoleActor, this
            .eep())
    }
    tep() {
        var e = this.yil.GetSelectedOrnamentId(),
            e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e);
        return this.eep() ? e.AllowHideUiCameraRotate : e.AllowUiCameraRotate
    }
    eep() {
        return 0 === this.GetExtendToggle(2)
            .GetToggleState()
    }
    iep(e) {
        this.rep(e), this.L9m.StartCameraInput(this.U9m(), this.tep())
    }
    rep(e, t) {
        var i = this.yil.GetSelectedOrnamentId(),
            s = this.yil.GetSelectedSkinId(),
            n = this.eep(),
            r = this.hFp,
            e = (this.hFp && (this.hFp = !1), n ? "1001" : this.$FC(i, e)),
            i = this.WFC(i, s, n),
            s = UiCameraHandleData_1.UiCameraHandleData.NewByHandleName(i);
        s.ViewName = i, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(s, !r, !r, e, !1,
        () => {
            t?.()
        })
    }
    $FC(e, t) {
        return (t = t && this.yil.GetPreSelectedOrnamentId()) ? (ConfigManager_1.ConfigManager.RoleConfig
                .GetOrnamentConfig(t)
                ?.UiCameraBlend)
            ?.get(e) ?? UiCameraAnimationDefine_1.DEFAULT_BLEND_NAME : UiCameraAnimationDefine_1
            .DEFAULT_BLEND_NAME
    }
    WFC(e, t, i) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), t = ConfigManager_1.ConfigManager
            .SkinConfig.GetRoleSkinConfig(t), i = i ? e.HideUiCamera : e.UiCamera;
        return !ModelManager_1.ModelManager.RoleModel.IsMainRole(t.RoleId) || 1 === ConfigManager_1
            .ConfigManager.RoleConfig.GetMainRoleById(t.RoleId)
            .Gender ? i[0] : i[1]
    }
}
exports.RoleOrnamentTabView = RoleOrnamentTabView;
class RoleOrnamentHintItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent]
        ]
    }
    SetLocalText(e, ...t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e, ...t)
    }
    SetShowText(e) {
        this.GetText(1)
            .ShowTextNew(e)
    }
    SetSprite(e, t = !1) {
        this.SetSpriteByPath(e, this.GetSprite(0), t)
    }
}
//# sourceMappingURL=RoleOrnamentTabView.js.map
