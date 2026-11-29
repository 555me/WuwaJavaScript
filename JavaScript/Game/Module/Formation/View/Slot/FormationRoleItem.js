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
        this.yLy = void 0;
        this.SLy = new SkillBranchExtension_1.FormationSkillBranchToggleHandler(() => this.yLy);
        this.pBy = void 0;
        this.ISS = 0;
        this.y2y = !1;
        this.DUS = !1;
        this.S2y = void 0;
        this.pun = !1;
        this.eL0 = 0;
        this.JMS = 0;
        this.a8y = !1;
        this.VQy = !1;
        this.HQy = !1;
        this.MWy = void 0;
        this.TSS = void 0;
        this.RSS = void 0;
        this.LSS = !0;
        this.wSS = !1;
        this.MLy = t =>
        {
            this.IsSelfSlot && this.ConfigId === t && (this.dVi?.Model?.CheckGetComponent(19))?.RefreshWeaponByRole()
        };
        this.ELy = () =>
        {
            ((this.dVi?.Model)?.CheckGetComponent(0))?.GetVisible() && this.RefreshRoleOrnaments()
        };
        this.h8y = () =>
        {
            this.pun = !0;
            this.l8y()
        };
        this._8y = () =>
        {
            this.pun = !1;
            this.u8y()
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
        this.yLy = new TeamRoleSelectSkillBranchItem_1.TeamRoleSelectSkillBranchItem;
        this.yLy.SwitchBranchHandler = this.SLy.SwitchBranchHandler, t.push(this.yLy.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), await Promise.all(t);
        this.Extensions = await SlotExtensionRegistry_1.SlotExtensionRegistry.AttachAll(this; this.Position);
        this.MWy = this.GetItem(24)?.GetAnchorOffset();
        this.GetItem(17)?.SetUIActive(!1);
        this.GetItem(9)?.SetUIActive(!1)
    }
    OnStart()
    {
        this.dVi = UiSceneManager_1.UiSceneManager.InitRoleFormationActor(23);
        this.dVi.Model.CheckGetComponent(14).Position = this.Position;
        this.dVi.Model.CheckGetComponent(24).FollowRoleVisibility = !0;
        this.SetModelLoadingAnchor(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.MLy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FightWeaponSkinChange; this.MLy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOrnamentChange; this.ELy), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.SLy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.SLy.OnRoleSkillBranchChanged);
        this.BindDragCallbacks(this.GetDraggable(22));
        this.c8y();
        this.TSS = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.RSS = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeHide()
    {
        super.OnBeforeHide();
        this.pun = !1;
        this.u8y();
        this.ZMS()
    }
    OnBeforeDestroy()
    {
        this.vBy();
        this.d8y();
        this.pun = !1;
        this.u8y();
        this.ZMS(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeaponRoleEquipChanged; this.MLy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FightWeaponSkinChange; this.MLy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOrnamentChange; this.ELy), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.SLy.OnRoleSkillBranchChanged), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged; this.SLy.OnRoleSkillBranchChanged), super.OnBeforeDestroy(), UiSceneManager_1.UiSceneManager.DestroyRoleFormationActor(this.dVi);
        this.SLy.Clear();
        this.yLy = void 0;
        this.DestroyDragAvatarItem();
        this.TSS?.Clear();
        this.TSS = void 0;
        this.RSS?.Clear();
        this.RSS = void 0
    }
    DestroyDragAvatarItem()
    {
        var t = this.S2y;
        this.S2y = void 0, t && !t.IsDestroyOrDestroying && t.Destroy()
    }
    SetSlotVisibleWithSequence(t; i = !1)
    {
        this.LSS !== t && ((this.LSS = t) ? (this.SetUiActive(!0); this.bco()) : (this.TSS?.StopSequenceByKey("Start", !1, !0), i ? this.RSS?.PlayLevelSequenceByName("Close", !1, void 0, !0) : this.RSS?.PlayLevelSequenceByName("Close")))
    }
    bco()
    {
        this.RSS?.StopSequenceByKey("Close", !1, !1);
        this.TSS?.IsPlayingSequence("Start") ? this.TSS.ReplaySequenceByKey("Start") : this.TSS?.PlayLevelSequenceByName("Start")
    }
    RequestStartSequenceOnRoleChanged()
    {
        this.wSS = !0
    }
    RefreshRoleOrnaments()
    {
        this.IsSelfSlot && void 0 !== this.ConfigId && ((this.dVi?.Model)?.CheckGetComponent(24))?.RefreshModels()
    }
    Refresh(t)
    {
        this.ConfigId === t.ConfigId && this.SkinId === t.SkinId || this.vBy();
        this.Hwc(t)
    }
    async RefreshAndWaitModelLoaded(t)
    {
        return this.vBy(), t.ConfigId ? new Promise(i =>
        {
            let e = !0;
            this.pBy = t =>
            {
                this.pBy = void 0, i(void 0 === t ? void 0 : e ? 0 : t)
            };
            this.Hwc(t);
            e = !1
        }) : (this.Hwc(t), 0)
    }
    Hwc(t)
    {
        var i, e, s;
        t.ConfigId ? (s = this.ConfigId !== t.ConfigId || this.SkinId !== t.SkinId; this.wSS && this.LSS && this.ConfigId !== t.ConfigId && this.bco(); this.wSS = !1; i = this.ConfigId !== t.ConfigId && !this.y2y; e = ++this.ISS; s = this.HQy || s && !this.VQy; this.HQy = !1, (i || s) && this.u8y(); this.bSS(t, s, i, e)) : this.ResetRole()
    }
    bSS(h, r, o, n)
    {
        this.ConfigId = h.ConfigId;
        this.SkinId = h.SkinId;
        this.PlayerInternal = h.PlayerId;
        this.OnlineIndex = h.OnlineIndex;
        this.IsSelfSlot = h.IsSelf;
        this.IsThirdPartyVisibleInternal = h.IsThirdPartyVisible;
        this.EWy();
        this.GetItem(4).SetUIActive(!0);
        this.GetSprite(6).SetUIActive(!1);
        this.pOv(h.IsDead);
        this.yOv(h.ConfigId, h.CanUseSpecialTrialRole);
        this.GetItem(3).SetUIActive(!1);
        this.wyt(h.OnlineIndex, h.PlayerId, h.IsSelf);
        this.RefreshThirdPartyItem(h.ThirdPartyOnlineId);
        this.ILy(h.ConfigId, h.SkillBranch);
        this.Hxt(h.ConfigId);
        this.RefreshName(h.Name);
        this.RefreshLevel(h.Level);
        this.IWy(h.ConfigId, h.SkinId), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, h);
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
        s = (this.a8y = !0, () =>
        {
            var t = this.dVi?.Model;
            if (this.pBy && this.ConfigId === h.ConfigId && this.SkinId === h.SkinId)
            {
                var i = t?.CheckGetComponent(0)?.GetModelLoadState();
                if (1 !== i)
                {
                    var e = t?.CheckGetComponent(13);
                    e = h.IsSelf ? e?.RoleDataId : e?.RoleConfigId;
                    const s = t?.CheckGetComponent(1)?.MainMeshComponent;
                    var i = !this.IsDestroyOrDestroying && 2 === i && s && e === h.ConfigId;
                    this.pBy(i ? Date.now() : void 0)
                }
            }
            if (!this.IsDestroyOrDestroying && t && n === this.ISS)
            {
                this.a8y = !1, a?.HasPendingContexts() && a.RefreshModels(a.ConsumePendingContexts());
                const s = t.CheckGetComponent(1)?.MainMeshComponent;
                s && (s.SetMaxLOD(1); s.SetOverrideMaxlod(!0); s.SetEnableMaxLod(!0); s.SetForcedLOD(0), s.Play(!0));
                1 === this.Position && (e = CommonParamById_1.configCommonParamById.GetIntConfig("Formation3DPos1ReflectOffset"); i = new UE.Vector(0, 0, e), t.CheckGetComponent(0)?.SetPlanarReflectionRenderOffset(!0, i)), UiModelUtil_1.UiModelUtil.SetVisible(t, !this.y2y), h.IsSelf && !this.y2y && a?.RefreshModels(), o && !this.y2y && UiRoleUtils_1.UiRoleUtils.PlayRoleChangeEffect(this.dVi), r && this.m8y();
                this.l8y()
            }
        });
        h.IsSelf ? e.LoadModelByRoleDataId(h.ConfigId, h.SkinId, !0, s) : e.LoadModelByRoleConfigId(h.ConfigId, h.SkinId, !0, s), t && 0 < t.WeaponId && (e = this.dVi.Model.CheckGetComponent(19), (s = new FormationData_1.TeammateWeaponSnapshotData(t.WeaponId, t.WeaponBreachLevel)).SetRoleId(h.ConfigId); t = 0 < t.WeaponSkinId ? t.WeaponSkinId : WeaponSkinDefine_1.WEAPON_SKIN_DEFAULT_ID; i = e?.GetWeaponCount() ?? 0, e?.RefreshWeaponCase(), e?.SetWeaponByWeaponData(s, t); 0 === i) && e?.AttachWeaponToRole()
    }
    ResetRole()
    {
        this.vBy();
        this.ISS++;
        this.a8y = !1;
        this.HQy = !1;
        this.wSS = !1;
        this.jQy(!1);
        this.u8y();
        this.ZMS();
        var t = this.dVi.Model;
        this.ConfigId = void 0;
        this.SkinId = void 0;
        this.PlayerInternal = void 0;
        this.OnlineIndex = void 0;
        this.IsSelfSlot = !1;
        this.hzh = !1;
        this.IsThirdPartyVisibleInternal = !1;
        this.EWy();
        this.GetItem(3).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(19).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetSprite(6).SetUIActive(!1);
        this.GetItem(7).SetUIActive(!1);
        this.IWy(void 0, void 0);
        this.RefreshThirdPartyItem(void 0);
        this.SLy.Clear(), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, (0, FormationDefine_1.CreateEmptySlotDisplayData)()), UiModelUtil_1.UiModelUtil.SetVisible(t, !1)
    }
    EWy()
    {
        this.GetItem(1)?.SetUIActive(void 0 === this.ConfigId && !this.y2y)
    }
    vBy()
    {
        (0; this.pBy)?.(void 0)
    }
    jQy(t)
    {
        (this.dVi?.Model?.CheckGetComponent(3))?.SetLoadingActive(t)
    }
    SetModelLoadingAnchor(t)
    {
        (this.dVi?.Model?.CheckGetComponent(3))?.SetFollowUiItem(t ?? this.GetRootItem())
    }
    SetRoleSelectPreviewMode(t)
    {
        (this.VQy = t) && (this.pun = !1; this.u8y())
    }
    RequestDeployEffectOnNextRefresh()
    {
        this.HQy = !0
    }
    ILy(t, i)
    {
        this.SLy.Refresh(t; this.hzh ? void 0 : i)
    }
    Hxt(t)
    {
        var i;
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        t ? (i = this.GetItem(13)) && (t = t.ElementId; i.SetUIActive(!0); this.N5t || (this.N5t = new MiniElementItem_1.MiniElementItem(t, i; i.GetOwner())); this.N5t.RefreshMiniElement(t)) : this.GetItem(13)?.SetUIActive(!1)
    }
    IWy(t, i)
    {
        var e = RoleUtils_1.RoleUtils.IsTrialRole(t ?? 0) ? ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t ?? 0)?.ParentId : void 0;
        e = ConfigManager_1.ConfigManager.FormationConfig?.GetFormationMotionConfigByRoleIdAndPosition(e || (t ?? 0); this.Position, i ?? 0);
        this.TWy(24; this.MWy, e?.OffsetBottomUI)
    }
    TWy(t, i, e)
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
        this.GetItem(19).SetUIActive(s && this.IsThirdPartyVisibleInternal);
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
        if (this.S2y) return this.S2y.IsStart;
        if (this.IsDestroyOrDestroying || this.IsPendingDestroy) return !1;
        var t = new FormationRoleDragAvatarItem_1.FormationRoleDragAvatarItem;
        this.S2y = t;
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
        this.M2y(t)
    }
    OnDragShowEnd()
    {
        this.M2y(0);
        this.DUS = !1;
        this.S2y?.SetExchangeState(!1);
        this.S2y?.SetBgVisible(0 < (this.ConfigId ?? 0))
    }
    OnEnterMoveState()
    {
        AudioSystem_1.AudioSystem.PostEvent("play_ui_team3d_role_ball_cursor")
    }
    M2y(t)
    {
        this.GetItem(17).SetUIActive(0 < t);
        this.GetSprite(18).SetFillAmount(t)
    }
    ShowOtherItemUpState()
    {
        this.IsSelfSlot && !this.StartDrag && (this.DUS || (this.DUS = !0, AudioSystem_1.AudioSystem.PostEvent("play_ui_team3d_role_select")); this.S2y?.SetExchangeState(!0); this.S2y?.SetBgVisible(!1))
    }
    RefreshLockItemState(t)
    {
        (this.y2y = t) ? this.E2y(): this.I2y()
    }
    E2y()
    {
        this.u8y();
        this.ZMS();
        this.dVi?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dVi.Model, !1);
        this.EWy();
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1);
        this.GetItem(19).SetUIActive(!1);
        this.GetItem(11).SetUIActive(!1);
        this.GetItem(3).SetUIActive(!1);
        this.yLy?.SetUiActive(!1);
        var t = this.S2y;
        t && (this.StartDrag ? t.SetUiActive(!1) : (t.SetUiActive(!0), t.ResetStates(); t.SetHeadVisible(!0); t.SetBgVisible(0 < (this.ConfigId ?? 0)); this.ConfigId && this.IsSelfSlot ? t.RefreshRoleIcon(this.ConfigId; this.SkinId ?? 0) : t.SetLockState(!0)))
    }
    I2y()
    {
        this.S2y?.ResetStates();
        this.S2y?.SetUiActive(!1);
        var t = 0 < (this.ConfigId ?? 0);
        t && this.dVi?.Model && UiModelUtil_1.UiModelUtil.SetVisible(this.dVi.Model, !0);
        this.EWy();
        this.GetItem(4).SetUIActive(t);
        this.GetItem(13).SetUIActive(t);
        this.GetItem(19).SetUIActive(0 < (this.OnlineIndex ?? 0) && this.IsThirdPartyVisibleInternal);
        this.GetItem(11).SetUIActive(this.hzh);
        this.GetItem(3).SetUIActive(!1);
        this.SLy.ApplyLastDto();
        this.l8y()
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
    c8y()
    {
        var t = this.GetButton(0);
        t?.OnPointEnterCallBack.Bind(this.h8y), t?.OnPointExitCallBack.Bind(this._8y)
    }
    d8y()
    {
        var t = this.GetButton(0);
        t?.OnPointEnterCallBack.Unbind(), t?.OnPointExitCallBack.Unbind()
    }
    m8y()
    {
        this.ZMS();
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
                    const s = this.ISS;
                    var i = new UiModelEffectComponent_1.UiModelEffectPlayContext;
                    i.EffectPath = EffectUtil_1.EffectUtil.GetEffectPath(FORMATION_3D_DEPLOY_EFFECT_ID);
                    i.AttachTargetComponent = t;
                    i.SocketName = CharacterNameDefines_1.CharacterNameDefines.ROOT;
                    i.IsForceShow = !1;
                    i.Callback = (t, i) =>
                    {
                        s !== this.ISS && e.StopEffect(i, !0)
                    };
                    this.JMS = e.PlayEffectByContext(i)
                }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Role", 110, "PlayFormation3DDeployEffect roleActor is null")
    }
    ZMS()
    {
        var t = this.JMS;
        this.JMS = 0, t && (this.dVi?.Model?.CheckGetComponent(4))?.StopEffect(t, !0)
    }
    l8y()
    {
        var t, i, e, s;
        !this.pun || this.VQy || this.y2y || this.a8y || !this.ConfigId || this.eL0 || (i = this.dVi?.Model) && (t = i.CheckGetComponent(4); i = i.CheckGetComponent(1)?.MainMeshComponent, t) && i && (e = EffectUtil_1.EffectUtil.GetEffectPath(FORMATION_3D_HOVER_EFFECT_ID), (s = new UiModelEffectComponent_1.UiModelEffectPlayContext).EffectPath = e; s.AttachTargetComponent = i; s.SocketName = CharacterNameDefines_1.CharacterNameDefines.ROOT; this.eL0 = t.PlayEffectByContext(s))
    }
    u8y()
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
        this.vBy();
        this.ISS++;
        this.a8y = !1;
        this.pun = !1;
        this.u8y();
        this.ZMS();
        this.jQy(!1);
        var t = this.dVi.Model;
        UiModelUtil_1.UiModelUtil.SetVisible(t, !1)
    }
}
exports.FormationRoleItem = FormationRoleItem;
//# sourceMappingURL=FormationRoleItem.js.map
