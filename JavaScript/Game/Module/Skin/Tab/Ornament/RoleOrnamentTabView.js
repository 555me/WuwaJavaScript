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
        super(...arguments), this.L9m = void 0, this.yil = void 0, this.AZs = void 0, this.o2C = void 0, this.n2C = void 0, this.ZAt = void 0, this.emp = !1, this.s2C = () => {
            var e = new RoleSkinOrnamentItem_1.RoleSkinOrnamentItem;
            return e.SetClickOrnamentCallback(this.a2C), e.SetGetPreviewSkinIdFunc(this.h2C), e.SetGetPreviewOrnamentIdFunc(this.l2C), e
        }, this._2C = () => new RoleOrnamentObtainItem_1.RoleOrnamentObtainItem, this.L_p = () => {
            this.GetItem(0).SetUIActive(!1)
        }, this.P4g = e => {
            0 === e && this.IsShowOrShowing && (this.oTl(), this.YqC())
        }, this.fTu = e => {
            0 === e ? (this.u2C(), this.c2C(), this.zqC(), this.kKC(!0), this.DKC()) : 1 === e && this.d2C()
        }, this.jIl = e => {
            var t = this.GetItem(0);
            1 === e ? (this.L9m.SetCaptionItemActive(!0), t.SetUIActive(!0), this.UiViewSequence.PlaySequence("UiIn", !0)) : (this.L9m.SetCaptionItemActive(!1), this.UiViewSequence.PlaySequence("UiOut", !0)), this.kKC(), this.DKC()
        }, this.sOt = () => {
            var e, t, i = this.yil.GetSelectedSkinId();
            ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(i).IsLocked() ? (this.L9m.SetTabViewParam({
                SkinId: i
            }), this.L9m.SetSelectTabViewName("RoleSkinTabView")) : ControllerHolder_1.ControllerHolder.RoleController.CheckCanWearOrnamentAndShowTip() && (e = this.yil.GetSelectedOrnamentId(), ModelManager_1.ModelManager.RoleOrnamentModel.IsOwnOrnament(e)) && (t = ModelManager_1.ModelManager.RoleOrnamentModel.IsSkinWearingOrnament(e, i), ControllerHolder_1.ControllerHolder.RoleController.RequestChangeOrnamentRequest(i, e, !t))
        }, this.a2C = (e, t) => {
            var i = this.yil.GetSelectedOrnamentId();
            this.yil.SetPreSelectedOrnamentId(i), this.yil.SetSelectedSkinId(e), this.yil.SetSelectedOrnamentId(t)
        }, this.D01 = () => {
            this.oTl(), this.YqC(), this.L9m.EndCameraInput()
        }, this.m2C = () => {
            this.YqC(!0), this.u2C(!1), this.g2C()
        }, this.f2C = () => {
            this.C2C(), this.p2C()
        }, this.h2C = () => this.yil.GetSelectedSkinId(), this.l2C = () => this.yil.GetSelectedOrnamentId()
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
        this.L9m = this.ExtraParams, this.L9m.Bind(this.P4g), this.yil = new RoleOrnamentViewModel_1.RoleOrnamentViewModel, this.yil.Init(this.L9m.ViewData), this.yil.Bind(this.fTu), this.n2C = new RoleOrnamentHintItem, await this.n2C.CreateByActorAsync(this.GetItem(9).GetOwner()), this.ZAt = new ButtonItem_1.ButtonItem, await this.ZAt.CreateByActorAsync(this.GetItem(3).GetOwner()), this.ZAt.SetFunction(this.sOt), this.AZs = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.s2C, this.GetItem(10).GetOwner()), this.o2C = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(4), this._2C, this.GetItem(5).GetOwner());
        var e = this.GetExtendToggle(2);
        e.RootUIComp.SetUIActive(!0), e.SetToggleState(1), this.GetDraggable(8).RootUIComp.SetUIActive(!1), this.UiViewSequence.AddSequenceFinishEvent("UiOut", this.L_p)
    }
    OnBeforeShow() {
        var e = this.L9m.GetModelState();
        2 !== e && 3 !== e || (this.emp = !0), this.L9m.SetModelState(0), RoleController_1.RoleController.PlayRoleMontage(3, !1), this.C2C(), this.p2C(), this.d2C()
    }
    OnBeforeHide() {
        this.L9m.EndCameraInput()
    }
    OnBeforeDestroy() {
        this.L9m.UnBind(this.P4g), this.yil.UnBind(this.fTu)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOrnamentChange, this.m2C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOrnamentUnlock, this.f2C)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkinRootViewDestroy, this.D01), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentChange, this.m2C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentUnlock, this.f2C)
    }
    C2C() {
        let e = void 0,
            t = void 0;
        var i = this.L9m.GetTabViewParam();
        void 0 !== i?.SkinId && (e = i.SkinId, t = i.OrnamentId ?? this.yil.GetDefaultOrnamentId(e)), t = (t = void 0 === e && void 0 !== (e = this.yil.GetDefaultSkinId(this.L9m.RoleId)) && e !== this.yil.GetSelectedSkinId() ? this.yil.GetDefaultOrnamentId(e) : t) ?? this.yil.GetDefaultOrnamentId(e), this.yil.SetSelectedSkinId(e), this.yil.SetSelectedOrnamentId(t)
    }
    u2C(e = !0) {
        var t = ModelManager_1.ModelManager.RoleOrnamentModel,
            i = this.yil.GetSelectedOrnamentId(),
            s = t.GetRoleOrnamentData(i),
            s = (this.T2e(s.GetName(), s.GetBgDescription()), this.yil.GetSelectedSkinId()),
            n = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinData(s).IsLocked(),
            a = t.IsOwnOrnament(i),
            r = n && a,
            h = (r && this.n2C.SetShowText("OrnamentUiText_04"), a && !n),
            o = ModelManager_1.ModelManager.RoleOrnamentModel.IsSkinWearingOrnament(i, s),
            _ = (h && this.ZAt.SetShowText(o ? "OrnamentUiText_02" : "OrnamentUiText_01"), !a),
            _ = (this.o2C.SetActive(_), _ && this.tTl(i), t.GetConflictOrnamentsOnSkin(i, s, !1)),
            t = !o && 0 < _.length,
            s = (t && (i = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(_[0]), this.n2C.SetLocalText("OrnamentUiText_03", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name)), e) && (this.UiViewSequence.StopSequenceByKey("RedTips"), this.UiViewSequence.PlaySequence("RedTips")), this.n2C.SetActive(r || t), a && n);
        s && this.ZAt.SetShowText("OrnamentUiText_07"), this.ZAt.SetUiActive(h || s), e && (this.UiViewSequence.StopSequenceByKey("Switch"), this.UiViewSequence.PlaySequence("Switch"))
    }
    zqC() {
        var e = this.yil.GetSelectedOrnamentId(),
            t = this.yil.GetSelectedSkinId(),
            i = [];
        for (const s of ModelManager_1.ModelManager.RoleOrnamentModel.GetWearPreviewOrnamentResult(e, t)) i.push(UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(t, s));
        UiModelUtil_1.UiModelUtil.RefreshRoleOrnaments(this.L9m.TsUiSceneRoleActor.Model, i)
    }
    T2e(e, t) {
        this.GetText(6).ShowTextNew(e), this.GetText(7).ShowTextNew(t)
    }
    p2C() {
        var e = this.L9m.RoleId,
            e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataList(e);
        this.AZs.RefreshByData(e)
    }
    tTl(e) {
        e = ModelManager_1.ModelManager.InventoryModel.GetGetWayDataList(e);
        this.o2C.RefreshByData(e)
    }
    d2C() {
        RoleController_1.RoleController.RefreshUiSceneRoleActor(this.L9m.TsUiSceneRoleActor, this.L9m.RoleId, this.yil.GetSelectedSkinId())
    }
    c2C() {
        for (const e of this.AZs.GetLayoutItemList()) e?.RefreshGridSelected()
    }
    g2C() {
        for (const e of this.AZs.GetLayoutItemList()) e?.RefreshOrnamentItems()
    }
    oTl() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.L9m.RoleId);
        void 0 !== e && void 0 !== this.L9m.TsUiSceneRoleActor && RoleController_1.RoleController.RefreshUiSceneRoleActor(this.L9m.TsUiSceneRoleActor, this.L9m.RoleId, e.GetRoleSkinId())
    }
    YqC(e = !1) {
        if (void 0 !== this.L9m.TsUiSceneRoleActor) {
            var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.L9m.RoleId),
                i = e ? this.yil.GetSelectedSkinId() : t.GetRoleSkinId(),
                s = [];
            for (const n of ModelManager_1.ModelManager.RoleOrnamentModel.GetSkinAllWearingOrnaments(i)) s.push(UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(i, n));
            UiModelUtil_1.UiModelUtil.RefreshRoleOrnaments(this.L9m.TsUiSceneRoleActor.Model, s)
        }
    }
    DKC() {
        var e = this.yil.GetSelectedOrnamentId();
        ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e).UiRoleState && ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(13)
    }
    U9m() {
        return this.yil.GetOrnamentTabCameraInputData(this.L9m.GetDragItem(), this.L9m.TsUiSceneRoleActor, this.xKC())
    }
    BKC() {
        var e = this.yil.GetSelectedOrnamentId(),
            e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e);
        return this.xKC() ? e.AllowHideUiCameraRotate : e.AllowUiCameraRotate
    }
    xKC() {
        return 0 === this.GetExtendToggle(2).GetToggleState()
    }
    kKC(e) {
        this.qKC(e), this.L9m.StartCameraInput(this.U9m(), this.BKC())
    }
    qKC(e, t) {
        var i = this.yil.GetSelectedOrnamentId(),
            s = this.yil.GetSelectedSkinId(),
            n = this.xKC(),
            a = this.emp,
            e = (this.emp && (this.emp = !1), n ? "1001" : this.M2C(i, e)),
            i = this.E2C(i, s, n),
            s = UiCameraHandleData_1.UiCameraHandleData.NewByHandleName(i);
        s.ViewName = i, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandle(s, !a, !a, e, !1, () => {
            t?.()
        })
    }
    M2C(e, t) {
        return (t = t && this.yil.GetPreSelectedOrnamentId()) ? (ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(t)?.UiCameraBlend)?.get(e) ?? UiCameraAnimationDefine_1.DEFAULT_BLEND_NAME : UiCameraAnimationDefine_1.DEFAULT_BLEND_NAME
    }
    E2C(e, t, i) {
        e = ConfigManager_1.ConfigManager.RoleConfig.GetOrnamentConfig(e), t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t), i = i ? e.HideUiCamera : e.UiCamera;
        return !ModelManager_1.ModelManager.RoleModel.IsMainRole(t.RoleId) || 1 === ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(t.RoleId).Gender ? i[0] : i[1]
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
        this.GetText(1).ShowTextNew(e)
    }
    SetSprite(e, t = !1) {
        this.SetSpriteByPath(e, this.GetSprite(0), t)
    }
}
//# sourceMappingURL=RoleOrnamentTabView.js.map