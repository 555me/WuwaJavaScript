"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationRoleItem = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines");
EffectUtil_1 = require("../../../../Utils/EffectUtil");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
MiniElementItem_1 = require("../../../Common/MiniElementItem");
TeamRoleSelectSkillBranchItem_1 = require("../../../RoleSelect/TeamRoleSelectSkillBranchItem");
RoleUtils_1 = require("../../../RoleUi/RoleUtils");
WeaponSkinDefine_1 = require("../../../Skin/Tab/Weapon/WeaponSkinDefine");
UiRoleUtils_1 = require("../../../UiComponent/UiRoleUtils");
UiSceneManager_1 = require("../../../UiComponent/UiSceneManager");
UiModelEffectComponent_1 = require("../../../UiModel/UiModelComponent/Common/UiModelEffectComponent");
UiModelUtil_1 = require("../../../UiModel/UiModelUtil");
LguiUtil_1 = require("../../../Util/LguiUtil");
SkillBranchExtension_1 = require("../../Extension/Slot/SkillBranchExtension");
SlotExtensionRegistry_1 = require("../../Extension/Slot/SlotExtensionRegistry");
FormationDefine_1 = require("../../FormationDefine");
FormationData_1 = require("../../Model/Data/FormationData");
FormationRoleDragAvatarItem_1 = require("./FormationRoleDragAvatarItem");
FormationSlotBase_1 = require("./FormationSlotBase");
FORMATION_3D_DEPLOY_EFFECT_ID = "Formation3DDeploy";
FORMATION_3D_HOVER_EFFECT_ID = "Formation3DHover";
class FormationRoleItem extends FormationSlotBase_1.FormationSlotBase
{
    constructor()
    {
        super(...arguments);
        this.LogTag = "FormationRoleItem";
        this.hzh = !1;
        this.dVi = void 0;
        this.N5t = void 0;
        this.IEy = void 0;
        this.TEy = new SkillBranchExtension_1.FormationSkillBranchToggleHandler(() => this.IEy);
        this.gLy = void 0;
        this.waS = 0;
        this.mPy = !1;
        this.QmS = !1;
        this.gPy = void 0;
        this.pun = !1;
        this.eL0 = 0;
        this.qhS = 0;
        this.Nqy = !1;
        this.Z5y = !1;
        this.e6y = !1;
        this.Y4y = void 0;
        this.baS = void 0;
        this.PaS = void 0;
        this.DaS = !0;
        this.AaS = !1;
        this.REy = t =>
        {
            this.IsSelfSlot && this.ConfigId === t && (this.dVi?.Model?.CheckGetComponent(19))?.RefreshWeaponByRole()
        };
        this.wEy = () =>
        {
            ((this.dVi?.Model)?.CheckGetComponent(0))?.GetVisible() && this.RefreshRoleOrnaments()
        };
        this.Vqy = () =>
        {
            this.pun = !0;
            this.Hqy()
        };
        this.jqy = () =>
        {
            this.pun = !1;
            this.$qy()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UISprite], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIArtText], [15, UE.UIText], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UISprite], [19, UE.UIItem], [20, UE.UITexture], [21, UE.UIText], [22, UE.UIDraggableComponent], [23, UE.UIItem], [24, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnClickChooseButton]]
    }
    async OnBeforeStartAsync()
    {
        var t = [super.OnBeforeStartAsync()];
        this.IEy = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem;
        this.IEy.SwitchBranchHandler = this.TEy.SwitchBranchHandler, t.push(this.IEy.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), await Promise.all(t);
        this.Extensions = await SlotExtensionRegistry_1.SlotExtensionRegistry.AttachAll(this; this.Position);
        this.Y4y = this.GetItem(24)?.GetAnchorOffset();
        this.GetItem(17)?.SetUIActive(!1);
        this.GetItem(9)?.SetUIActive(!1)
    }
    OnStart()
    {
        this.dVi = UiSceneManager_1.UiSceneManager.InitRoleFormationActor(23);
        this.dVi.Model.CheckGetComponent(14).Position = this.Position;
        this.dVi.Model.CheckGetComponent(24).FollowRoleVisibility = !0;
        this.SetModelLoadingAnchor(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.REy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FightWeaponSkinChange; this.REy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOrnamentChange; this.wEy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.TEy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.TEy.OnRoleSkillBranchChanged);
        this.BindDragCallbacks(this.GetDraggable(22));
        this.Wqy();
        this.baS = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.PaS = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeHide()
    {
        super.OnBeforeHide();
        this.pun = !1;
        this.$qy();
        this.FhS()
    }
    OnBeforeDestroy()
    {
        this.fLy();
        this.Kqy();
        this.pun = !1;
        this.$qy();
        this.FhS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.REy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FightWeaponSkinChange; this.REy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentChange; this.wEy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.TEy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.TEy.OnRoleSkillBranchChanged), super.OnBeforeDestroy(), UiSceneManager_1.UiSceneManager.DestroyRoleFormationActor(this.dVi);
        this.TEy.Clear();
        this.IEy = void 0;
        this.DestroyDragAvatarItem();
        this.baS?.Clear();
        this.baS = void 0;
        this.PaS?.Clear();
        this.PaS = void 0
    }
    DestroyDragAvatarItem()
    {
        var t = this.gPy;
        this.gPy = void 0, t && !t.IsDestroyOrDestroying && t.Destroy()
    }
    SetSlotVisibleWithSequence(t; i = !1)
    {
        this.DaS !== t && ((this.DaS = t) ? (this.SetUiActive(!0); this.bco()) : (this.baS?.StopSequenceByKey("Start", !1, !0), i ? this.PaS?.PlayLevelSequenceByName("Close", !1, void 0, !0) : this.PaS?.PlayLevelSequenceByName("Close")))
    }
    bco()
    {
        this.PaS?.StopSequenceByKey("Close", !1, !1);
        this.baS?.IsPlayingSequence("Start") ? this.baS.ReplaySequenceByKey("Start") : this.baS?.PlayLevelSequenceByName("Start")
    }
    RequestStartSequenceOnRoleChanged()
    {
        this.AaS = !0
    }
    RefreshRoleOrnaments()
    {
        this.IsSelfSlot && void 0 !== this.ConfigId && ((this.dVi?.Model)?.CheckGetComponent(24))?.RefreshModels()
    }
    Refresh(t)
    {
        this.ConfigId === t.ConfigId && this.SkinId === t.SkinId || this.fLy();
        this.Hwc(t)
    }
    async RefreshAndWaitModelLoaded(t)
    {
        return this.fLy(), t.ConfigId ? new Promise(i =>
        {
            let e = !0;
            this.gLy = t =>
            {
                this.gLy = void 0, i(void 0 === t ? void 0 : e ? 0 : t)
            };
            this.Hwc(t);
            e = !1
        }) : (this.Hwc(t), 0)
    }
    Hwc(t)
    {
        var i, e, s;
        t.ConfigId ? (s = this.ConfigId !== t.ConfigId || this.SkinId !== t.SkinId; this.AaS && this.DaS && this.ConfigId !== t.ConfigId && this.bco(); this.AaS = !1; i = this.ConfigId !== t.ConfigId && !this.mPy; e = ++this.waS; s = this.e6y || s && !this.Z5y; this.e6y = !1, (i || s) && this.$qy(); this.UaS(t, s, i, e)) : this.ResetRole()
    }
    UaS(h, r, o, n)
    {
        this.ConfigId = h.ConfigId;
        this.SkinId = h.SkinId;
        this.PlayerInternal = h.PlayerId;
        this.OnlineIndex = h.OnlineIndex;
        this.IsSelfSlot = h.IsSelf;
        this.IsThirdPartyVisibleInternal = h.IsThirdPartyVisible;
        this.z4y();
        this.GetItem(4).SetUIActive(!0);
        this.GetSprite(6).SetUIActive(!1);
        this.pOv(h.IsDead);
        this.yOv(h.ConfigId, h.CanUseSpecialTrialRole);
        this.GetItem(3).SetUIActive(!1);
        this.wyt(h.OnlineIndex, h.PlayerId, h.IsSelf);
        this.RefreshThirdPartyItem(h.ThirdPartyOnlineId);
        this.LEy(h.ConfigId, h.SkillBranch);
        this.Hxt(h.ConfigId);
        this.RefreshName(h.Name);
        this.RefreshLevel(h.Level);
        this.J4y(h.ConfigId, h.SkinId), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, h);
        var t = h.IsSelf ? void 0 : h.Equip;
        const a = this.dVi.Model.CheckGetComponent(24);
        t && (e = t.DressList.length ? t.DressList.map(t => UiModelUtil_1.UiModelUtil.BuildOrnamentModelContext(h.SkinId, t)) : [
        {
            ModelId: 0,
            HideInUi: !0,
            OrnamentUiBuff: [],
            EquipTags: []
        }], a?.SetPendingContexts(e));
        var i;
        e = this.dVi.Model.CheckGetComponent(16);
        s = (this.Nqy = !0, () =>
        {
            var t = this.dVi?.Model;
            if (this.gLy && this.ConfigId === h.ConfigId && this.SkinId === h.SkinId)
            {
                var i = t?.CheckGetComponent(0)?.GetModelLoadState();
                if (1 !== i)
                {
                    var e = t?.CheckGetComponent(13);
                    e = h.IsSelf ? e?.RoleDataId : e?.RoleConfigId;
                    const s = t?.CheckGetComponent(1)?.MainMeshComponent;
                    var i = !this.IsDestroyOrDestroying && 2 === i && s && e === h.ConfigId;
                    this.gLy(i ? Date.now() : void 0)
                }
            }
            if (!this.IsDestroyOrDestroying && t && n === this.waS)
            {
                this.Nqy = !1, a?.HasPendingContexts() && a.RefreshModels(a.ConsumePendingContexts());
                const s = t.CheckGetComponent(1)?.MainMeshComponent;
                s && (s.SetMaxLOD(1); s.SetOverrideMaxlod(!0); s.SetEnableMaxLod(!0); s.SetForcedLOD(0), s.Play(!0));
                1 === this.Position && (e = CommonParamById_1.configCommonParamById.GetIntConfig("Formation3DPos1ReflectOffset"); i = new UE.Vector(0, 0, e), t.CheckGetComponent(0)?.SetPlanarReflectionRenderOffset(!0, i)), UiModelUtil_1.UiModelUtil.SetVisible(t, !this.mPy), h.IsSelf && !this.mPy && a?.RefreshModels(), o && !this.mPy && UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(this.dVi), r && this.Qqy();
                this.Hqy()
            }
        });
        h.IsSelf ? e.LoadModelByRoleDataId(h.ConfigId, h.SkinId, !0, s) : e.LoadModelByRoleConfigId(h.ConfigId, h.SkinId, !0, s), t && 0 < t.WeaponId && (e = this.dVi.Model.CheckGetComponent(19), (s = new FormationData_1.TeammateWeaponSnapshotData(t.WeaponId, t.WeaponBreachLevel)).SetRoleId(h.ConfigId); t = 0 < t.WeaponSkinId ? t.WeaponSkinId : WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID; i = e?.GetWeaponCount() ?? 0, e?.RefreshWeaponCase(), e?.SetWeaponByWeaponData(s, t); 0 === i) && e?.AttachWeaponToRole()
    }
    ResetRole()
    {
        this.fLy();
        this.waS++;
        this.Nqy = !1;
        this.e6y = !1;
        this.AaS = !1;
        this.t6y(!1);
        this.$qy();
        this.FhS();
        var t = this.dVi.Model;
        this.ConfigId = void 0;
        this.SkinId = void 0;
        this.PlayerInternal = void 0;
        this.OnlineIndex = void 0;
        this.IsSelfSlot = !1;
        this.hzh = !1;
        this.IsThirdPartyVisibleInternal = !1;
        this.z4y();
        this.GetItem(3).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(19).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetSprite(6).SetUIActive(!1);
        this.GetItem(7).SetUIActive(!1);
        this.J4y(void 0, void 0);
        this.RefreshThirdPartyItem(void 0);
        this.TEy.Clear(), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, (0, FormationDefine_1.CreateEmptySlotDisplayData)()), UiModelUtil_1.UiModelUtil.SetVisible(t, !1)
    }
    z4y()
    {
        this.GetItem(1)?.SetUIActive(void 0 === this.ConfigId && !this.mPy)
    }
    fLy()
    {
        (0; this.gLy)?.(void 0)
    }
    t6y(t)
    {
        (this.dVi?.Model?.CheckGetComponent(3))?.SetLoadingActive(t)
    }
    SetModelLoadingAnchor(t)
    {
        (this.dVi?.Model?.CheckGetComponent(3))?.SetFollowUiItem(t ?? this.GetRootItem())
    }
    SetRoleSelectPreviewMode(t)
    {
        (this.Z5y = t) && (this.pun = !1; this.$qy())
    }
    RequestDeployEffectOnNextRefresh()
    {
        this.e6y = !0
    }
    LEy(t, i)
    {
        this.TEy.Refresh(t; this.hzh ? void 0 : i)
    }
    Hxt(t)
    {
        var i;
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        t ? (i = this.GetItem(13)) && (t = t.ElementId; i.SetUIActive(!0); this.N5t || (this.N5t = new MiniElementItem_1.MiniElementItem(t, i; i.GetOwner())); this.N5t.RefreshMiniElement(t)) : this.GetItem(13)?.SetUIActive(!1)
    }
    J4y(t, i)
    {
        var e = RoleUtils_1.RoleUtils.IsTrialRole(t ?? 0) ? ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t ?? 0)?.ParentId : void 0;
        e = ConfigManager_1.ConfigManager.FormationConfig?.GetFormationMotionConfigByRoleIdAndPosition(e || (t ?? 0); this.Position, i ?? 0);
        this.Z4y(24; this.Y4y, e?.OffsetBottomUI)
    }
    Z4y(t, i, e)
    {
        i && this.GetItem(t)?.SetAnchorOffset(new UE.Vector2D(i.X + (e?.[0] ?? 0), i.Y + (e?.[1] ?? 0)))
    }
    pOv(t)
    {
        this.hzh = t;
        this.GetItem(11).SetUIActive(t)
    }
    yOv(t, i)
    {
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(t) && i && this.pOv(this.Provider.ResolveSpecialTrialDeadState(t))
    }
    wyt(t, i, e)
    {
        var s = 0 < t;
        this.GetItem(19).SetUIActive(s);
        this.GetItem(7).SetUIActive(s), s && (s = e ? FormationDefine_1.SELF_ONLINE_INDEX_SPRITE : FormationDefine_1.OTHER_ONLINE_INDEX_SPRITE; e = StringUtils_1.StringUtils.Format(s, t.toString()); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.SetSpriteByPath(s; this.GetSprite(8), !1));
        this.OnlineIndex = t;
        this.PlayerInternal = i
    }
    RefreshThirdPartyItem(t)
    {
        var i, e, s;
        this.IsThirdPartyVisibleInternal ? (this.GetItem(5)?.SetUIActive(!0); s = void 0 !== t && "" !== t; i = this.GetText(21); e = this.GetTexture(20), i?.SetUIActive(!0), e?.SetUIActive(!0), s ? (i?.SetText(t); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartyWhiteLogoTexturePath("40"); this.SetTextureByPath(s, e)) : (LguiUtil_1.LguiUtil.SetLocalTextNew(i, "CrossNetworkPlayer_Name"); t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_PlatformPcPhoneWhite40"); this.SetTextureByPath(t, e))) : (this.GetItem(5)?.SetUIActive(!1); this.GetTexture(20)?.SetUIActive(!1))
    }
    async CreateDragAvatarItemAsync()
    {
        if (this.gPy) return this.gPy.IsStart;
        if (this.IsDestroyOrDestroying || this.IsPendingDestroy) return !1;
        var t = new FormationRoleDragAvatarItem_1.FormationRoleDragAvatarItem;
        this.gPy = t;
        try
        {
            return (await t.CreateByPathAsync(FormationRoleDragAvatarItem_1.FORMATION_ROLE_DRAG_AVATAR_PREFAB_PATH; this.GetItem(23)); this.IsDestroyOrDestroying || this.IsPendingDestroy || t.IsDestroyOrDestroying || t.IsPendingDestroy) ? (this.DestroyDragAvatarItem(), !1) : (t.SetUiActive(!1), !0)
        }
        catch (t)
        {
            if (this.DestroyDragAvatarItem(); this.IsDestroyOrDestroying || this.IsPendingDestroy) return !1;
            throw t
        }
    }
    OnDragShowProgress(t)
    {
        this.fPy(t)
    }
    OnDragShowEnd()
    {
        this.fPy(0);
        this.QmS = !1;
        this.gPy?.SetExchangeState(!1);
        this.gPy?.SetBgVisible(0 < (this.ConfigId ?? 0))
    }
    OnEnterMoveState()
    {
        AudioSystem_1.AudioSystem.PostEvent("play_ui_team3d_role_ball_cursor")
    }
    fPy(t)
    {
        this.GetItem(17).SetUIActive(0 < t);
        this.GetSprite(18).SetFillAmount(t)
    }
    ShowOtherItemUpState()
    {
        this.IsSelfSlot && !this.StartDrag && (this.QmS || (this.QmS = !0, AudioSystem_1.AudioSystem.PostEvent("play_ui_team3d_role_select")); this.gPy?.SetExchangeState(!0); this.gPy?.SetBgVisible(!1))
    }
    RefreshLockItemState(t)
    {
        (this.mPy = t) ? this.CPy(): this.pPy()
    }
    CPy()
    {
        this.$qy();
        this.FhS();
        this.dVi?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dVi.Model, !1);
        this.z4y();
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetItem(19).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.IEy?.SetUiActive(!1);
        var t = this.gPy;
        t && (this.StartDrag ? t.SetUiActive(!1) : (t.SetUiActive(!0), t.ResetStates(); t.SetHeadVisible(!0); t.SetBgVisible(0 < (this.ConfigId ?? 0)); this.ConfigId && this.IsSelfSlot ? t.RefreshRoleIcon(this.ConfigId; this.SkinId ?? 0) : t.SetLockState(!0)))
    }
    pPy()
    {
        this.gPy?.ResetStates();
        this.gPy?.SetUiActive(!1);
        var t = 0 < (this.ConfigId ?? 0);
        t && this.dVi?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dVi.Model, !0);
        this.z4y();
        this.GetItem(4).SetUIActive(t);
        this.GetItem(13).SetUIActive(t);
        this.GetItem(19).SetUIActive(0 < (this.OnlineIndex ?? 0));
        this.GetItem(11).SetUIActive(this.hzh);
        this.GetItem(3).SetUIActive(!1);
        this.TEy.ApplyLastDto();
        this.Hqy()
    }
    GetPingSprite()
    {
        return this.GetSprite(6)
    }
    GetNameText()
    {
        return this.GetText(15)
    }
    GetLevelArtText()
    {
        return this.GetArtText(14)
    }
    Wqy()
    {
        var t = this.GetButton(0);
        t?.OnPointEnterCallBack.Bind(this.Vqy), t?.OnPointExitCallBack.Bind(this.jqy)
    }
    Kqy()
    {
        var t = this.GetButton(0);
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind()
    }
    Qqy()
    {
        this.FhS();
        var t = this.dVi;
        if (t)
        {
            t = t.Model;
            if (t)
            {
                const e = t.CheckGetComponent(4);
                t = t.CheckGetComponent(1)?.MainMeshComponent;
                if (e && t)
                {
                    const s = this.waS;
                    var i = new UiModelEffectComponent_1.UiModelEffectPlayContext;
                    i.EffectPath = EffectUtil_1.EffectUtil.GetEffectPath(FORMATION_3D_DEPLOY_EFFECT_ID);
                    i.AttachTargetComponent = t;
                    i.SocketName = CharacterNameDefines_1.CharacterNameDefines.ROOT;
                    i.IsForceShow = !1;
                    i.Callback = (t, i) =>
                    {
                        s !== this.waS && e.StopEffect(i, !0)
                    };
                    this.qhS = e.PlayEffectByContext(i)
                }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 110, "PlayFormation3DDeployEffect roleActor is null")
    }
    FhS()
    {
        var t = this.qhS;
        this.qhS = 0, t && (this.dVi?.Model?.CheckGetComponent(4))?.StopEffect(t, !0)
    }
    Hqy()
    {
        var t, i, e, s;
        !this.pun || this.Z5y || this.mPy || this.Nqy || !this.ConfigId || this.eL0 || (i = this.dVi?.Model) && (t = i.CheckGetComponent(4); i = i.CheckGetComponent(1)?.MainMeshComponent, t) && i && (e = EffectUtil_1.EffectUtil.GetEffectPath(FORMATION_3D_HOVER_EFFECT_ID), (s = new UiModelEffectComponent_1.UiModelEffectPlayContext).EffectPath = e; s.AttachTargetComponent = i; s.SocketName = CharacterNameDefines_1.CharacterNameDefines.ROOT; this.eL0 = t.PlayEffectByContext(s))
    }
    $qy()
    {
        var t = this.eL0;
        this.eL0 = 0, t && (this.dVi?.Model?.CheckGetComponent(4))?.StopEffect(t, !0)
    }
    GetTrialRoleItemOwner()
    {
        return this.GetItem(12)?.GetOwner()
    }
    GetRoleItemOwner()
    {
        return this.GetItem(2).GetOwner()
    }
    GetLikeItemOwner()
    {}
    GetChooseButtonRoot()
    {
        return this.GetButton(0)?.RootUIComp
    }
    GetSkillBranchToggleItemOwner()
    {}
    OnHandleLoadScene()
    {
        this.dVi.Model.CheckGetComponent(1)?.SetTransformByTag("RoleCase" + this.Position)
    }
    OnHandleReleaseScene()
    {
        this.fLy();
        this.waS++;
        this.Nqy = !1;
        this.pun = !1;
        this.$qy();
        this.FhS();
        this.t6y(!1);
        var t = this.dVi.Model;
        UiModelUtil_1.UiModelUtil.SetVisible(t, !1)
    }
}
exports.FormationRoleItem = FormationRoleItem;
//# sourceMappingURL=FormationRoleItem.js.map
