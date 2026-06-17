"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SkinRootView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../Core/Common/Info"),
    Time_1 = require("../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    EffectUtil_1 = require("../../Utils/EffectUtil"),
    BlackScreenController_1 = require("../BlackScreen/BlackScreenController"),
    CommonTabComponentData_1 = require("../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../Common/TabComponent/TabViewComponent"),
    HelpController_1 = require("../Help/HelpController"),
    RoleController_1 = require("../RoleUi/RoleController"),
    RoleDefine_1 = require("../RoleUi/RoleDefine"),
    UiSceneManager_1 = require("../UiComponent/UiSceneManager"),
    SkinTabItem_1 = require("./Role/Item/SkinTabItem"),
    SkinFadeAnimController_1 = require("./SkinFadeAnimController"),
    SkinRootViewModel_1 = require("./SkinRootViewModel");
class SkinRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.TabViewComponent = void 0, this.TabComponent = void 0, this.TabDataList = [],
            this.C0t = void 0, this.yil = void 0, this.k9m = void 0, this.ZoC = !1, this.L6e = 0, this.Nlo = 0,
            this.$Oe = () => {
                const e = this.yil.NeedLoadRole;
                e && BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("Start",
                    "CloseRoleSkinView"), this.CloseMe(() => {
                    e && BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close",
                        "CloseRoleSkinView")
                })
            }, this.fTu = e => {
                switch (e) {
                    case 1:
                        this.yil.GetRootUiVisible() ? this.ShowView() : this.HideView();
                        break;
                    case 2:
                        this.yil.GetMoveGamepadKeyTipActive() ? this.SetMoveGamepadKeyTipActive(!0) : this
                            .SetMoveGamepadKeyTipActive(!1);
                        break;
                    case 3:
                        this.RefreshGamePadKeyTip();
                        break;
                    case 4:
                        this.k9m?.ChangeModelState(this.yil.GetModelState()), 0 !== this.yil.GetModelState() &&
                            1 !== this.yil.GetModelState() || this.yil.TryShowRoleSystemRoleActor();
                        break;
                    case 5:
                        this.TFC(this.yil.GetSelectTabViewName())
                }
            }, this.R6e = e => new SkinTabItem_1.SkinTabItem, this.pqe = e => {
                this.L6e = Time_1.Time.Now;
                var t = this.TabDataList[e],
                    i = t.ChildViewName,
                    e = this.TabComponent.GetTabItemByIndex(e);
                this.yil.SetCurSelectTabViewName(i), this.TabViewComponent.ToggleCallBack(t, i, e, this.yil),
                    this.TabComponent.SetHelpButtonShowState(this.yil.IsShowHelpBtn(i)), this
                    .RefreshGamePadKeyTip()
            }, this.yqe = e => {
                e = this.TabDataList[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.CanToggleChange = e => {
                var t;
                return !!Info_1.Info.IsInGamepad() || (t = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "panel_interval_time"), !this.L6e) || Time_1.Time.Now - this.L6e >= t
            }, this.pcr = () => {
                var e = this.TabViewComponent.GetCurrentTabViewName();
                e && (e = this.yil.GetHelpId(e)) && HelpController_1.HelpController.OpenHelpById(e)
            }, this.q9m = () => this.GetDraggable(2)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIDraggableComponent],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.C0t = this.OpenParam, this.yil = new SkinRootViewModel_1.SkinRootViewModel, this.yil.Init(this
            .C0t), this.yil.SetGetDragItemFunc(this.q9m), this.yil.Bind(this.fTu), this.k9m =
            new SkinFadeAnimController_1.SkinFadeAnimController;
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e,
            this.$Oe), this.TabComponent.SetHelpButtonCallBack(this.pcr), this.TabComponent.SetCanChange(
            this.CanToggleChange), this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this
            .GetItem(1)), AudioSystem_1.AudioSystem.SetState(RoleDefine_1.ROLE_MUTE_NATURE_AUDIO_GROUP,
            "mute")
    }
    OnHandleLoadScene() {
        var e;
        UiSceneManager_1.UiSceneManager.ShowRoleSystemRoleActor(), (this.yil.NeedLoadRole || this.ZoC) && (e =
            UiSceneManager_1.UiSceneManager.GetActorByTag("RoleFloorCase")) && (this.Nlo = EffectUtil_1
            .EffectUtil.SpawnUiEffect("RoleSystemFloorEffect", "[RoleRootView.LoadFloorEffect]", e
                .D_GetTransform(), new EffectContext_1.EffectContext(void 0, e)))
    }
    async OnHandlePostLoadSceneAsync(e) {
        var t;
        this.yil.TsUiSceneRoleActor || (this.yil.NeedLoadRole || this.ZoC ? (await this.Jjd(), this.ZoC = !1) :
            (t = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor(), this.yil.TsUiSceneRoleActor =
                UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor(), this.k9m.TsUiSceneRoleActor = t))
    }
    async Jjd() {
        var e = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1),
            t = (this.yil.TsUiSceneRoleActor = e, this.k9m.TsUiSceneRoleActor = e, ModelManager_1.ModelManager
                .RoleModel.GetRoleInstanceById(this.yil.RoleId)),
            t = (await RoleController_1.RoleController.RefreshUiSceneRoleActorAsync(this.yil.TsUiSceneRoleActor,
                this.yil.RoleId, t.GetRoleSkinId()), UiSceneManager_1.UiSceneManager.GetActorByTag(
                "RoleCase"));
        t && e.Model.CheckGetComponent(1)
            ?.SetTransformByTag("RoleCase"), this.ZoC && (0 === this.yil.GetModelState() || 1 === this.yil
                .GetModelState() ? UiSceneManager_1.UiSceneManager.ShowRoleSystemRoleActor() : UiSceneManager_1
                .UiSceneManager.HideRoleSystemRoleActor())
    }
    OnHandleReleaseScene() {
        UiSceneManager_1.UiSceneManager.HideRoleSystemRoleActor(), EffectSystem_1.EffectSystem.IsValid(this
            .Nlo) && EffectSystem_1.EffectSystem.StopEffectById(this.Nlo, "[RoleRootView.HandleReleaseScene]", !
                1), this.ZoC = !0, this.m8l()
    }
    OnBeforeShow() {
        this.UpdateDynamicTabComponent(), this.RefreshGamePadKeyTip()
    }
    UpdateDynamicTabComponent() {
        this.TabDataList = ModelManager_1.ModelManager.RoleSkinModel.GetSkinTabList(this.yil.IsMainRole, this
            .yil.RoleId);
        var t = this.TabDataList.length,
            i = this.TabComponent.CreateTabItemDataByLength(t);
        for (let e = 0; e < t; e++) {
            var o = this.TabDataList[e].ChildViewName,
                n = this.yil.GetTabRedDotName(o),
                o = this.yil.GetTabRedDotUid(o);
            i[e].RedDotName = n, i[e].RedDotUid = o
        }
        this.TabComponent.RefreshTabItem(i, () => {
            this.TFC(this.yil.GetCurSelectTabViewName())
        })
    }
    TFC(t) {
        let i = 0;
        for (let e = 0; e < this.TabDataList.length; e++)
            if (this.TabDataList[e].ChildViewName === t) {
                i = e;
                break
            } this.TabComponent.SelectToggleByIndex(i, !0)
    }
    OnBeforeHide() {
        this.TabViewComponent.HideCurrentTabView(), this.LastHide && (EventSystem_1.EventSystem.Emit(
            EventDefine_1.EEventName.OnSkinRootViewDestroy), this.yil.SetModelState(0))
    }
    OnBeforeDestroy() {
        this.yil.UnBind(this.fTu), AudioSystem_1.AudioSystem.SetState(RoleDefine_1.ROLE_MUTE_NATURE_AUDIO_GROUP,
            "none"), this.yil.NeedLoadRole && this.m8l()
    }
    m8l() {
        this.yil.TsUiSceneRoleActor && (UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.yil
                .TsUiSceneRoleActor), this.yil.TsUiSceneRoleActor = void 0, this.k9m.TsUiSceneRoleActor =
            void 0)
    }
    HideView() {
        this.TabComponent.SetUiActive(!1)
    }
    ShowView() {
        this.TabComponent.SetUiActive(!0)
    }
    RefreshGamePadKeyTip() {
        this.GetItem(3)
            ?.SetUIActive(!1), this.GetItem(4)
            ?.SetUIActive(!1);
        var e = this.yil.GetCurSelectTabViewName();
        "RoleSkinTabView" === e || "RoleOrnamentTabView" === e ? this.GetItem(3)
            ?.SetUIActive(!0) : "FlySkinTabView" === e && (e = !this.TabComponent.IsUiActiveInHierarchy(), this
                .GetItem(4)
                ?.SetUIActive(e))
    }
    SetMoveGamepadKeyTipActive(e) {
        this.GetItem(4)
            ?.SetUIActive(e)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        const t = Number(e[0]);
        e = this.TabComponent?.GetTabItemByIndex(this.TabDataList.findIndex(e => e.Id === t))
            ?.GetRootItem();
        if (e) return [e, e]
    }
}
exports.SkinRootView = SkinRootView;
//# sourceMappingURL=SkinRootView.js.map
