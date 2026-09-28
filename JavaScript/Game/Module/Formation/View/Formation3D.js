"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Formation3D = void 0;
const UE = require("ue");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RoleUtils_1 = require("../../RoleUi/RoleUtils");
UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager");
UiSceneManager_1 = require("../../UiComponent/UiSceneManager");
FormationDefine_1 = require("../FormationDefine");
Formation3DTabComponent_1 = require("./Formation3DTabComponent");
FormationFlavorViewBase_1 = require("./FormationFlavorViewBase");
FormationSlotPresenter_1 = require("./Slot/FormationSlotPresenter");
class Formation3D extends FormationFlavorViewBase_1.FormationFlavorViewBase
{
    constructor()
    {
        super(...arguments);
        this.Presenter = new FormationSlotPresenter_1.SlotPresenter3D;
        this.RoleSelectViewName = "TeamSceneRoleSelectView";
        this.SEy = !1;
        this.rRy = void 0;
        this.W5y = !1;
        this.K5y = 0;
        this.FormationActionKeys = {
            PresetForm: 11,
            EditFormName: 12
        };
        this.Keys = {
            Close: 3,
            Tab: 0,
            Confirm: 1,
            QuickSelect: 4,
            Loading: 5,
            ConfirmText: 2,
            DescToggleItem: 6
        };
        this.j3t = e =>
        {
            this.W5y && 0 === e.FinishType && e.ToHandleData.ViewName === this.Info?.Name && -1 === UiSceneManager_1.UiSceneManager.SelectFormationPosition && this.Q5y()
        };
        this.oZe = (e, i) =>
        {
            for (const t of this.Presenter.RoleItems) 0 < (t.GetOnlineIndex() ?? 0) && t.GetPlayer() === e && t.RefreshPing(i)
        };
        this.GLg = (e, i, t, a) =>
        {
            var n = ModelManager_1.ModelManager.FormationModel;
            n.SetEditingRoleId(this.EditFormationId, e, t);
            n.SetEditingRoleId(this.EditFormationId, i, a);
            this.OnRefreshRoleView([e, i])
        };
        this.X5y = () =>
        {
            var e = this.K5y;
            (this.K5y = 0) < e && this.Presenter.GetByPosition(e)?.RequestDeployEffectOnNextRefresh();
            this.OnRefreshRoleView();
            this.Y5y(!1)
        };
        this.z5y = e =>
        {
            this.Presenter.GetByPosition(this.EditPosition)?.SetModelLoadingAnchor(e)
        };
        this.$4y = () =>
        {
            UiSceneManager_1.UiSceneManager.SetRoleFormationActorsVisibleExcept(-1, !1)
        };
        this.W4y = () =>
        {
            UiSceneManager_1.UiSceneManager.SetRoleFormationActorsVisibleExcept(this.EditPosition, !1);
            this.Presenter.GetByPosition(this.EditPosition)?.RefreshRoleOrnaments()
        };
        this._a_ = e =>
        {
            var i, t, a;
            n = this.Presenter.GetByPosition(this.EditPosition);
            n && ((t = ModelManager_1.ModelManager.RoleModel?.GetRoleDataById(e)) ? (t = {
                ConfigId: e,
                SkinId: i = t.GetRoleSkinId(),
                Level: t.GetLevelData()?.GetLevel() ?? 0,
                Name: ModelManager_1.ModelManager.RoleModel.GetRoleName(e),
                OnlineIndex: 0,
                PlayerId: ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0,
                ThirdPartyOnlineId: ModelManager_1.ModelManager.PlayerInfoModel?.GetThirdPartyOnlineId() ?? "",
                CanUseSpecialTrialRole: this.CanUseSpecialTrailRole,
                IsDead: !1,
                IsTrialRole: t.IsTrialRole() ?? !1,
                IsSelf: !0,
                IsMultiContext: !1,
                IsThirdPartyVisible: !1
            }; a = this.EditPosition, n.Refresh(t); this.MEy(a, e, i)) : n.ResetRole())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIExtendToggle], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIButtonComponent], [12, UE.UIButtonComponent], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.OnClickConfirm], [3;
this.OnClickClose], [4;
this.OnClickQuickSelect], [11;
this.OnClickPresetForm], [12;
this.OnClickEditFormName]]
    }
    CreateFormationTabComponent(e, i)
    {
        return new Formation3DTabComponent_1.Formation3DTabComponent(e, i; e => this.IsCurrentTab(e))
    }
    GetBlackScreenStyleOnOpen()
    {
        return "Formation3D"
    }
    OnBeforeShow()
    {
        super.OnBeforeShow(), ModelManager_1.ModelManager.GameModeModel.IsMulti || this.TabComponent.SetInitialNavigationFocus(), UiSceneManager_1.UiSceneManager.SetUiShowRoomFloorReflection(!1), ModelManager_1.ModelManager.WeaponModel.SetCurSelectViewName(1)
    }
    OnBeforeHide()
    {
        this.Q5y(), super.OnBeforeHide()
    }
    OnFormationEditViewOpenChanged(i)
    {
        this.GetItem(10)?.SetUIActive(!i && !ModelManager_1.ModelManager.GameModeModel.IsMulti);
        for (let e = 1; e <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; e++)
        {
            var t = 0 < ModelManager_1.ModelManager.FormationModel.GetEditingRoleId(this.EditFormationId, e);
            this.Presenter.GetByPosition(e)?.SetSlotVisibleWithSequence(!i || !t)
        }
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayCameraAnimationFinish; this.j3t), ModelManager_1.ModelManager.GameModeModel.IsMulti && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayCameraAnimationFinish; this.j3t), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshPlayerPing; this.oZe)
    }
    async CreateAllSlotsAsync()
    {
        await this.Presenter.CreateAllAsync(
        {
            GetItem: e => this.GetItem(e),
            SlotKeys: [7, 8, 9],
            DragRoleItemKey: 14,
            OnAddRole: this.OnAddRoleButtonClicked,
            ExchangeCallback: this.GLg,
            Provider: this.Provider
        })
    }
    RefreshAllRoleView(e, i)
    {
        if (e !== this.EditFormationId)
            for (const t of this.Presenter.RoleItems) t.RequestStartSequenceOnRoleChanged();
        super.RefreshAllRoleView(e, i)
    }
    async RefreshAllRoleViewAsync(i, t)
    {
        if (ModelManager_1.ModelManager.FormationModel.GetEditingRoleIdList(i).length <= 0) return this.Presenter.ResetAll(), 0;
        var a;
        e = Date.now();
        n = [];
        for (let e = 1; e <= FormationDefine_1.FORMATION_MAX_SLOT_COUNT; e++) t && !t.includes(e) || ((a = this.Provider.BuildSlotDisplayData(i, e)).ConfigId <= 0 ? this.Presenter.Reset(e) : n.push(this.Presenter.RefreshAndWaitModelLoaded(e, a)));
        var r = await Promise.all(n);
        return r.some(e => void 0 === e) ? void 0 : 0 < (r = Math.max(0, ...r.map(e => e ?? 0))) ? r - e : 0
    }
    GetRoleSelectViewData()
    {
        var e = super.GetRoleSelectViewData();
        const i = e.ConfirmCallBack;
        t = (e.ConfirmCallBack = e =>
        {
            i?.(e);
            this.K5y = ModelManager_1.ModelManager.FormationModel.GetEditingRoleId(this.EditFormationId; this.EditPosition) === e ? this.EditPosition : 0
        }, e.BackCallBack);
        return e.BackCallBack = () =>
        {
            this.K5y = 0, t?.()
        };
        e.SetHideFinishCallBack(this.X5y);
        e.OnRoleSelect = this._a_;
        e.OnModelLoadingAnchorChanged = this.z5y;
        e.OnDetailOpen = this.$4y;
        e.OnDetailClose = this.W4y, e
    }
    Y5y(e)
    {
        for (const i of this.Presenter.RoleItems) i.SetRoleSelectPreviewMode(e)
    }
    MEy(e, i, t)
    {
        UiSceneManager_1.UiSceneManager.SelectFormationPosition === e && (this.SEy ? this.SEy = !1 : (e = this.EEy(e, i, t)) && UiCameraAnimationManager_1.UiCameraAnimationManager.RefreshCurrentCameraExternalTransform(e, !1))
    }
    OnEnterRoleSelectScene(e)
    {
        this.K5y = 0;
        this.Y5y(!0);
        UiSceneManager_1.UiSceneManager.SelectFormationPosition = e;
        this.oRy();
        var i = this.Provider.BuildSlotDisplayData(this.EditFormationId, e);
        t = 0 < i.ConfigId;
        t = (UiSceneManager_1.UiSceneManager.SetRoleFormationActorsVisibleExcept(t ? e : -1, !1), FormationDefine_1.formationPositionToCameraRecord[e]);
        e = i.ConfigId ? this.EEy(e, i.ConfigId, i.SkinId) : void 0;
        this.SEy = void 0 !== e, UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByOpenView(t, void 0, !0, e; this.Info.Name)
    }
    EEy(e, i, t)
    {
        var a = RoleUtils_1.RoleUtils.IsTrialRole(i) ? ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(i)?.ParentId : void 0;
        a = a || i;
        i = ConfigManager_1.ConfigManager.FormationConfig?.GetFormationMotionConfigByRoleIdAndPosition(a, e, t);
        a = i?.FocusPos;
        if (a)
        {
            var n, r;
            t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("RoleCase" + e), 1)?.D_GetTransform();
            if (t) return e = t.TransformPosition(new UE.VectorDouble(a.X, a.Y, a.Z));
            t = i?.Offset;
            a = i?.OffsetRotation;
            i = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Formation3DCameraOffsetLocation");
            n = CommonParamById_1.configCommonParamById.GetIntArrayConfig("Formation3DCameraOffsetRotation");
            r = UE.KismetMathLibrary.D_FindLookAtRotation(this.rRy, e);
            e = this.nRy(e, i, r);
            i = new UE.VectorDouble(e.X + (t?.X ?? 0), e.Y + (t?.Y ?? 0), e.Z + (t?.Z ?? 0));
            e = new UE.Rotator(r.Pitch + n[1] + (a?.Y ?? 0), r.Yaw + n[2] + (a?.Z ?? 0), r.Roll + n[0] + (a?.X ?? 0)), new UE.TransformDouble(e, i, new UE.VectorDouble(1, 1, 1))
        }
    }
    oRy()
    {
        var e;
        this.rRy || (e = UiCameraAnimationManager_1.UiCameraAnimationManager.GetLastHandleData()?.GetTargetLocation()) && (this.rRy = new UE.VectorDouble(e.X, e.Y, e.Z))
    }
    nRy(e, i, t)
    {
        var a = t.VectorDouble();
        t = UE.KismetMathLibrary.D_GetRightVector(t);
        return new UE.VectorDouble(e.X + a.X * i[0] + t.X * i[1], e.Y + a.Y * i[0] + t.Y * i[1], e.Z + a.Z * i[0] + t.Z * i[1] + i[2])
    }
    OnExitRoleSelectScene()
    {
        UiSceneManager_1.UiSceneManager.SelectFormationPosition = -1, UiSceneManager_1.UiSceneManager.SetRoleFormationActorsVisibleExcept(-1, !0);
        this.W5y = !0;
        this.J5y(!1);
        this.PlayTabStartSequence(), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByOpenView(this.Info.Name, void 0, !0), UiCameraAnimationManager_1.UiCameraAnimationManager.IsPlayingAnimation() || this.Q5y()
    }
    Q5y()
    {
        this.W5y && (this.W5y = !1; this.J5y(!0))
    }
    J5y(e)
    {
        for (const i of this.Presenter.RoleItems) i.SetSlotVisibleWithSequence(e, !0)
    }
}
exports.Formation3D = Formation3D;
//# sourceMappingURL=Formation3D.js.map
