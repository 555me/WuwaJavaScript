"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGrid = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LguiUtil_1 = require("../../Util/LguiUtil");
ItemGridBase_1 = require("../ItemGridBase/ItemGridBase");
SmallItemGridArrowComponent_1 = require("./SmallItemGridComponent/SmallItemGridArrowComponent");
SmallItemGridBirthdayEffectComponent_1 = require("./SmallItemGridComponent/SmallItemGridBirthdayEffectComponent");
SmallItemGridBlackComponent_1 = require("./SmallItemGridComponent/SmallItemGridBlackComponent");
SmallItemGridCookUpComponent_1 = require("./SmallItemGridComponent/SmallItemGridCookUpComponent");
SmallItemGridCoolDownComponent_1 = require("./SmallItemGridComponent/SmallItemGridCoolDownComponent");
SmallItemGridCurrentEquipmentComponent_1 = require("./SmallItemGridComponent/SmallItemGridCurrentEquipmentComponent");
SmallItemGridDangoPluginIconComponent_1 = require("./SmallItemGridComponent/SmallItemGridDangoPluginIconComponent");
SmallItemGridDirectionalFusionComponent_1 = require("./SmallItemGridComponent/SmallItemGridDirectionalFusionComponent");
SmallItemGridDisableComponent_1 = require("./SmallItemGridComponent/SmallItemGridDisableComponent");
SmallItemGridDoubleRewardComponent_1 = require("./SmallItemGridComponent/SmallItemGridDoubleRewardComponent");
SmallItemGridElementComponent_1 = require("./SmallItemGridComponent/SmallItemGridElementComponent");
SmallItemGridEmptySlotComponent_1 = require("./SmallItemGridComponent/SmallItemGridEmptySlotComponent");
SmallItemGridExchangeRewardComponent_1 = require("./SmallItemGridComponent/SmallItemGridExchangeRewardComponent");
SmallItemGridFirstRewardComponent_1 = require("./SmallItemGridComponent/SmallItemGridFirstRewardComponent");
SmallItemGridLeftTopIconComponent_1 = require("./SmallItemGridComponent/SmallItemGridLeftTopIconComponent");
SmallItemGridLockAndDeprecateComponent_1 = require("./SmallItemGridComponent/SmallItemGridLockAndDeprecateComponent");
SmallItemGridLockBlackBigComponent_1 = require("./SmallItemGridComponent/SmallItemGridLockBlackBigComponent");
SmallItemGridLockBlackComponent_1 = require("./SmallItemGridComponent/SmallItemGridLockBlackComponent");
SmallItemGridLockComponent_1 = require("./SmallItemGridComponent/SmallItemGridLockComponent");
SmallItemGridMultiPlayerComponent_1 = require("./SmallItemGridComponent/SmallItemGridMultiPlayerComponent");
SmallItemGridNewFlagComponent_1 = require("./SmallItemGridComponent/SmallItemGridNewFlagComponent");
SmallItemGridNotFoundComponent_1 = require("./SmallItemGridComponent/SmallItemGridNotFoundComponent");
SmallItemGridOrnamentConflictComponent_1 = require("./SmallItemGridComponent/SmallItemGridOrnamentConflictComponent");
SmallItemGridPreviewComponent_1 = require("./SmallItemGridComponent/SmallItemGridPreviewComponent");
SmallItemGridReceivableComponent_1 = require("./SmallItemGridComponent/SmallItemGridReceivableComponent");
SmallItemGridReceivedComponent_1 = require("./SmallItemGridComponent/SmallItemGridReceivedComponent");
SmallItemGridRedDotComponent_1 = require("./SmallItemGridComponent/SmallItemGridRedDotComponent");
SmallItemGridRedDotNumComponent_1 = require("./SmallItemGridComponent/SmallItemGridRedDotNumComponent");
SmallItemGridRightTopValueComponent_1 = require("./SmallItemGridComponent/SmallItemGridRightTopValueComponent");
SmallItemGridRoleDevelopStateTagComponent_1 = require("./SmallItemGridComponent/SmallItemGridRoleDevelopStateTagComponent");
SmallItemGridRoleHeadComponent_1 = require("./SmallItemGridComponent/SmallItemGridRoleHeadComponent");
SmallItemGridSelectComponent_1 = require("./SmallItemGridComponent/SmallItemGridSelectComponent");
SmallItemGridSelectedFlagComponent_1 = require("./SmallItemGridComponent/SmallItemGridSelectedFlagComponent");
SmallItemGridSkinComponent_1 = require("./SmallItemGridComponent/SmallItemGridSkinComponent");
SmallItemGridStarReceivableComponent_1 = require("./SmallItemGridComponent/SmallItemGridStarReceivableComponent");
SmallItemGridTimeFlagComponent_1 = require("./SmallItemGridComponent/SmallItemGridTimeFlagComponent");
SmallItemGridVisionFetterComponent_1 = require("./SmallItemGridComponent/SmallItemGridVisionFetterComponent");
SmallItemGridVisionRoleHeadComponent_1 = require("./SmallItemGridComponent/SmallItemGridVisionRoleHeadComponent");
SmallItemTopRightTagComponent_1 = require("./SmallItemGridComponent/SmallItemTopRightTagComponent");
TRIAL_ROLE_ID = 1e4;
smallItemGridTypesWithDoubleReward = new Set([4, 2, 3]);
class SmallItemGrid extends ItemGridBase_1.ItemGridBase
{
    constructor()
    {
        super(...arguments);
        this.IsSelected = !1;
        this.IsForceSelected = !1;
        this.nwt = 0;
        this.awt = void 0;
        this.OnClickedEmptySlotButton = () =>
        {
            var t;
            this.awt && (t = {
                SmallItemGrid: this,
                Data: this.Data
            }; this.awt(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIText], [4, UE.UISprite], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIExtendToggle], [8, UE.UISprite], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UISprite]]
    }
    OnStart()
    {
        this.GetSprite(8)?.SetUIActive(!1)
    }
    OnSetUnderTextAdditionItem()
    {
        return this.GetItem(9)
    }
    OnSetBottomAdditionItem()
    {
        return this.GetItem(5)
    }
    OnSetTopAdditionItem()
    {
        return this.GetItem(6)
    }
    GetItemGridExtendToggle()
    {
        return this.GetExtendToggle(7)
    }
    Apply(t)
    {
        this.ClearVisibleComponent();
        this.ClearComponentList();
        var e = t.Type;
        smallItemGridTypesWithDoubleReward.has(e) && !0 === t.IsDoubleRewardVisible || this.SetDoubleRewardVisible(!1);
        1 === t.Type && this.ApplyEmptySmallItemGrid(t);
        4 === t.Type && this.ApplyPropSmallItemGrid(t);
        3 === t.Type && this.ApplyPhantomSmallItemGrid(t);
        2 === t.Type && this.ApplyCharacterSmallItemGrid(t);
        5 === t.Type && this.ApplyCharacterOrnamentSmallItemGrid(t);
        6 === t.Type && this.ApplyForecastCharacterSmallItemGrid(t);
        7 === t.Type && this.ApplyKurotatoWeaponSmallItemGrid(t);
        this.RefreshComponentVisible();
        this.RefreshComponentHierarchyIndex()
    }
    ApplyEmptySmallItemGrid(t)
    {
        this.SetEmptySlotVisible(!0);
        this.UTt(void 0);
        this.Hpl(void 0);
        this.SetBottomTextVisible(!1);
        this.SetQuality(void 0);
        this.SetExtendToggleEnable(!1);
        this.SetElement(void 0);
        this.SetDirectionalFusionComponent(void 0)
    }
    ApplyEmptyWithoutAddSmallItemGrid(t)
    {
        this.ClearVisibleComponent();
        this.ClearComponentList();
        this.SetDoubleRewardVisible(!1);
        this.UTt(void 0);
        this.Hpl(void 0);
        this.SetBottomTextVisible(!1);
        this.SetQuality(void 0);
        this.SetExtendToggleEnable(!1);
        this.SetElement(void 0);
        this.RefreshComponentVisible();
        this.RefreshComponentHierarchyIndex()
    }
    ApplyPropSmallItemGrid(t)
    {
        var e = t.IsLockVisible;
        i = t.IsReceivableVisible;
        o = t.IsLockVisibleBlack;
        m = t.IsStarReceivableVisible;
        l = t.IsReceivedVisible;
        n = t.IsNewVisible;
        r = t.IsNotFoundVisible;
        a = t.CoolDownTime;
        s = t.IsDisable;
        h = t.IsBirthdayEffectVisible;
        d = t.IsOrnamentConflictVisible;
        S = t.IsDoubleRewardVisible ?? !1;
        this.SetIsDisable(s);
        this.SetLockVisible(e);
        this.SetLockBlackVisible(o);
        this.SetReceivableVisible(i);
        this.SetReceivedVisible(l);
        this.SetNewFlagVisible(n);
        this.SetTimeFlagVisible(t.IsTimeFlagVisible);
        this.SetNotFoundVisible(r);
        this.SetCoolDown(a);
        this.SetRedDotVisible(t.IsRedDotVisible);
        this.SetBirthdayEffect(h);
        this.vbt(t);
        this.SetElement(t.ElementId);
        this.SetRoleDevelopStateTag(t.RoleDevelopStateTagType);
        this.SetStarReceivableVisible(m);
        this.SetOrnamentConflictVisible(d);
        this.SetDoubleRewardVisible(S)
    }
    ApplyPhantomSmallItemGrid(t)
    {
        var e = t.IsLockVisible;
        i = t.IsLockVisibleBlack;
        o = t.IsReceivableVisible;
        m = t.IsReceivedVisible;
        l = t.IsNewVisible;
        n = t.IsNotFoundVisible;
        r = t.IsSelectedFlag;
        a = t.VisionRoleHeadInfo;
        s = t.FetterGroupId;
        this.SetLockVisible(e);
        this.SetLockAndDepracte(t.IsPhantomLock, t.IsPhantomDeprecate);
        this.SetLockBlackVisible(i);
        this.SetReceivableVisible(o);
        this.SetReceivedVisible(m);
        this.SetNewFlagVisible(l);
        this.SetNotFoundVisible(n);
        this.SetSelectedFlagVisible(r);
        this.SetVisionRoleHead(a);
        this.SetVisionFetterGroup(s);
        this.SetRedDotVisible(t.IsRedDotVisible);
        this.Mbt(t);
        this.SetDoubleRewardVisible(t.IsDoubleRewardVisible ?? !1);
        this.SetMultiPlayerVisible(t.MultiPlayer)
    }
    ApplyCharacterSmallItemGrid(t)
    {
        var e = t.IsLockVisible;
        i = t.IsReceivableVisible;
        o = t.IsReceivedVisible;
        m = t.IsSelectedFlag;
        l = t.IsCookUp ?? !1;
        n = t.IsBlack;
        this.SetIsBlack(n);
        this.SetLockVisible(e);
        this.SetReceivableVisible(i);
        this.SetReceivedVisible(o);
        this.SetSelectedFlagVisible(m);
        this.Ebt(l);
        this.SetElement(t.ElementId);
        this.SetRedDotVisible(t.IsRedDotVisible);
        this.Sbt(t);
        this.SetDoubleRewardVisible(t.IsDoubleRewardVisible ?? !1)
    }
    ApplyCharacterOrnamentSmallItemGrid(t)
    {
        var e = t.IsLockVisibleBlack;
        i = t.IsReceivableVisible;
        o = t.IsReceivedVisible;
        m = t.IsSelectedFlag;
        l = t.IsOrnamentConflictVisible;
        this.SetLockBlackVisible(e);
        this.SetReceivableVisible(i);
        this.SetReceivedVisible(o);
        this.SetSelectedFlagVisible(m);
        this.SetOrnamentConflictVisible(l);
        this.SetRedDotVisible(t.IsRedDotVisible);
        this.zZC(t)
    }
    ApplyForecastCharacterSmallItemGrid(t)
    {
        this.Kzd(t)
    }
    ApplyKurotatoWeaponSmallItemGrid(t)
    {
        var e;
        this.SetRedDotVisible(t.IsRedDotVisible);
        this.SetReceivedVisible(t.IsReceivedVisible ?? !1);
        0 === t.CardType ? (e = ConfigManager_1.ConfigManager.KurotatoConfig.GetWeaponGroupConfigByWeaponId(t.Id).Icon; this.SetTextureByIconPath(e)) : (e = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t.Id).Icon; this.SetTextureByIconPath(e));
        this.SetSkinQuality(void 0);
        this._cC(t);
        this.dal(t);
        this.SetRightTopValueInfo(t.RightTopValue);
        this.SetExtendToggleEnable(!0)
    }
    _cC(t)
    {
        var e = t.Id;
        i = this.GetSprite(0);
        this.nwt === e ? i.SetUIActive(!0) : (t = ConfigManager_1.ConfigManager.KurotatoConfig.GetQualityByQuality(t.QualityId).MediumItemGridQualitySpritePath; this.SetSpriteByPath(t, i, !0); i.SetUIActive(!0); this.nwt = e)
    }
    vbt(t)
    {
        var e = t.ItemConfigId;
        i = (this.Data = t.Data; this.GetTexture(1));
        o = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(t.ItemConfigId);
        t.IsIconHide ? i?.SetUIActive(!1) : t.IconPath ? (this.SetTextureByPath(t.IconPath, i), i?.SetUIActive(!0)) : 13 === o ? this.eV1(e) : 17 === o ? this.Ehm(e) : 21 === o ? this.aCg(e) : this.UTt(e);
        this.SetIconSprite(t.SpriteIconPath);
        this.SetItemQuality(t);
        this.dal(t);
        this.RefreshTopRightText(t);
        this.SetExtendToggleEnable(!0);
        this.RefreshSkin(t, e)
    }
    SetElement(t)
    {
        this.RefreshComponent(SmallItemGridElementComponent_1.SmallItemGridElementComponent, void 0 !== t, t)
    }
    SetDirectionalFusionComponent(t)
    {
        this.RefreshComponent(SmallItemGridDirectionalFusionComponent_1.SmallItemGridDirectionalFusionComponent, void 0 !== t, t)
    }
    Mbt(t)
    {
        var e = t.ItemConfigId;
        i = t.MonsterId;
        o = t.PhantomId;
        m = t.IconHidden;
        this.Data = t.Data, m ? this.GetTexture(1)?.SetUIActive(!1) : i ? this.pwt(i) : o ? this.Gzs(o) : this.UTt(e);
        this.Wtd(t.IsQualityHidden, t.QualityId, e, t.QualityIcon, t.QualityType);
        this.dal(t);
        this.RefreshTopRightText(t);
        this.SetExtendToggleEnable(!0)
    }
    Sbt(t)
    {
        let e = t.ItemConfigId;
        this.Data = t.Data;
        var i;
        o = this.GetTexture(1);
        m = (e > TRIAL_ROLE_ID && (m = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(e); e = m.ParentId), t.SkinId);
        m ? (i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(m).RoleHeadIconLarge; this.SetRoleSkinIcon(i, o, m)) : (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e).RoleHeadIconBig; this.SetRoleIcon(i, o, e));
        o.SetUIActive(!0);
        this.Wtd(t.IsQualityHidden, t.QualityId, e, t.QualityIcon, t.QualityType);
        this.dal(t);
        this.RefreshTopRightText(t);
        this.SetExtendToggleEnable(!0)
    }
    zZC(t)
    {
        this.Data = t.Data;
        var e = t.ItemConfigId;
        this.UTt(e);
        this.SetItemQuality(t);
        this.dal(t);
        this.RefreshTopRightText(t);
        this.SetExtendToggleEnable(!0);
        this.RefreshSkin(t, e)
    }
    Kzd(t)
    {
        this.Data = t.Data;
        var t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(t.RoleId);
        e = t.ElementId;
        t = t.RoleHeadIcon;
        this.SetTextureByIconPath(t);
        this.SetBottomTextId("Text_LevelShow_Text", [1]);
        this.SetElement(e);
        this.SetDirectionalFusionComponent(void 0);
        this.SetExtendToggleEnable(!0)
    }
    SetLockVisible(t)
    {
        this.RefreshComponent(SmallItemGridLockComponent_1.SmallItemGridLockComponent, t, t)
    }
    SetArrowVisible(t)
    {
        this.RefreshComponent(SmallItemGridArrowComponent_1.SmallItemGridArrowComponent, t, t)
    }
    SetLockAndDepracte(t, e)
    {
        var i = {
            IsLock: t,
            IsDeprecate: e
        };
        t = !0 === t || !0 === e;
        this.RefreshComponent(SmallItemGridLockAndDeprecateComponent_1.SmallItemGridLockAndDeprecateComponent, t, i)
    }
    SetLockBlackVisible(t)
    {
        this.RefreshComponent(SmallItemGridLockBlackComponent_1.SmallItemGridLockBlackComponent, t, t)
    }
    SetLockBlackBigVisible(t)
    {
        this.RefreshComponent(SmallItemGridLockBlackBigComponent_1.SmallItemGridLockBlackBigComponent, t, t)
    }
    SetCurrentEquipmentVisible(t)
    {
        this.RefreshComponent(SmallItemGridCurrentEquipmentComponent_1.SmallItemGridCurrentEquipmentComponent, t, t)
    }
    SetReceivableVisible(t)
    {
        this.RefreshComponent(SmallItemGridReceivableComponent_1.SmallItemGridReceivableComponent, t, t)
    }
    SetStarReceivableVisible(t)
    {
        this.RefreshComponent(SmallItemGridStarReceivableComponent_1.SmallItemGridStarReceivableComponent, t, t)
    }
    SetPreviewVisible(t)
    {
        this.RefreshComponent(SmallItemGridPreviewComponent_1.SmallItemGridPreviewComponent, t, t)
    }
    SetReceivedVisible(t)
    {
        this.RefreshComponent(SmallItemGridReceivedComponent_1.SmallItemGridReceivedComponent, t, t)
    }
    SetReceivedColor(e)
    {
        var t = this.RefreshComponent(SmallItemGridReceivedComponent_1.SmallItemGridReceivedComponent, !1, !0);
        t && t.GetAsync().then(t =>
        {
            t.SetSpriteColor(e)
        })
    }
    SetSelectedFlagVisible(t)
    {
        this.RefreshComponent(SmallItemGridSelectedFlagComponent_1.SmallItemGridSelectedFlagComponent, t, t)
    }
    SetSelectVisible(t)
    {
        this.RefreshComponent(SmallItemGridSelectComponent_1.SmallItemGridSelectComponent, t, t)
    }
    Ebt(t)
    {
        this.RefreshComponent(SmallItemGridCookUpComponent_1.SmallItemGridCookUpComponent, t, t)
    }
    SetFirstRewardVisible(t)
    {
        this.RefreshComponent(SmallItemGridFirstRewardComponent_1.SmallItemGridFirstRewardComponent, t, t)
    }
    SetDoubleRewardVisible(t)
    {
        this.RefreshComponent(SmallItemGridDoubleRewardComponent_1.SmallItemGridDoubleRewardComponent, t, t)
    }
    SetExchangeRewardVisible(t)
    {
        this.RefreshComponent(SmallItemGridExchangeRewardComponent_1.SmallItemGridExchangeRewardComponent, t, t)
    }
    SetTextureByIconPath(t)
    {
        var e = this.GetTexture(1);
        e?.SetUIActive(!0);
        this.SetTextureByPath(t, e)
    }
    UTt(t)
    {
        var e = this.GetTexture(1);
        void 0 === t ? e.SetUIActive(!1) : (this.SetItemIcon(e, t); e.SetUIActive(!0))
    }
    eV1(t)
    {
        this.SetDangoPluginIcon(
        {
            PluginItemId: t
        });
        this.GetTexture(1)?.SetUIActive(!1)
    }
    Ehm(t)
    {
        var e = this.GetTexture(1);
        t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(t);
        t ? (this.SetTextureByPath(t.IconMiddle, e); e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    aCg(t)
    {
        var e = this.GetTexture(1);
        void 0 !== t && (t = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(t)?.Icon) ? (this.SetTextureByPath(t, e); e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    pwt(t)
    {
        var e = this.GetTexture(1);
        void 0 === t ? e.SetUIActive(!1) : (t = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterIcon(t); this.SetTextureByPath(t, e); e.SetUIActive(!0))
    }
    Gzs(t)
    {
        var e = this.GetTexture(1);
        void 0 === t ? e.SetUIActive(!1) : (t = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomItemById(t); this.SetTextureByPath(t.IconMiddle, e); e.SetUIActive(!0))
    }
    SetVisionRoleHead(t)
    {
        this.RefreshComponent(SmallItemGridVisionRoleHeadComponent_1.SmallItemGridVisionRoleHeadComponent, void 0 !== t, t)
    }
    SetRoleHead(t)
    {
        this.RefreshComponent(SmallItemGridRoleHeadComponent_1.SmallItemGridRoleHeadComponent, void 0 !== t, t)
    }
    SetIconSprite(t)
    {
        var e = this.GetSprite(11);
        void 0 === t || "" === t ? e?.SetUIActive(!1) : (this.SetSpriteByPath(t, e, !1), e?.SetUIActive(!0))
    }
    SetItemQuality(t)
    {
        var e = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(t.ItemConfigId);
        10 === e || 11 === e || 14 === e || 18 === e ? this.SetSkinQualityByParameters(t) : 13 === e ? this.JO1(t) : 17 === e ? this.ccm(t) : 31 === e || 32 === e ? this.s$p(t) : (this.SetSkinQuality(void 0); this.jpl(t))
    }
    SetSkinQualityByParameters(t)
    {
        this.SetQuality(void 0);
        this.Hpl(t)
    }
    SetQuality(t)
    {
        var e = this.GetSprite(0);
        void 0 === t ? e.SetUIActive(!1) : (this.nwt !== t && (this.nwt = t; this.SetItemQualityIcon(e, t, void 0)); e.SetUIActive(!0))
    }
    SetSkinQuality(t)
    {
        var e = this.GetSprite(8);
        void 0 === t ? e.SetUIActive(!1) : (this.nwt !== t && (this.nwt = t; t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t); t = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(t.QualityId); this.SetSpriteByPath(t.SkinQuality, e, !1)); e.SetUIActive(!0))
    }
    jpl(t)
    {
        var e = this.GetSprite(0);
        t ? this.Wtd(t.IsQualityHidden, t.QualityId, t.ItemConfigId, t.QualityIcon, t.QualityType) : e.SetUIActive(!1)
    }
    Wtd(t, e, i, o, m)
    {
        var l = this.GetSprite(0);
        t ? l.SetUIActive(!1) : StringUtils_1.StringUtils.IsEmpty(o) ? void 0 !== e && 0 < e ? (this.SetQualityIconById(l, e, void 0, m); l.SetUIActive(!0); this.nwt = i || 0) : 0 === e ? (t = ModelManager_1.ModelManager.SmallItemGridModel.DefaultQualitySpritePath; this.SetSpriteByPath(t, l, !1); l.SetUIActive(!0); this.nwt = i || 0) : this.SetQuality(i) : (this.Bjc(o); this.nwt = i || 0)
    }
    Hpl(t)
    {
        var e;
        i = this.GetSprite(8);
        !t || t.IsQualityHidden ? i.SetUIActive(!1) : 0 < t.QualityId ? (e = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(t.QualityId); this.SetSpriteByPath(e.SkinQuality, i, !1); i.SetUIActive(!0); this.nwt = t.ItemConfigId || 0) : 0 === t.QualityId ? (e = ModelManager_1.ModelManager.SmallItemGridModel.DefaultQualitySpritePath; this.SetSpriteByPath(e, i, !1); i.SetUIActive(!0); this.nwt = t.ItemConfigId || 0) : this.SetSkinQuality(t.ItemConfigId)
    }
    JO1(t)
    {
        var e = this.GetSprite(0);
        !t || !t.ItemConfigId || t.IsQualityHidden ? e.SetUIActive(!1) : (this.nwt !== t.ItemConfigId && (this.nwt = t.ItemConfigId; t = ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityByPluginItemId(t.ItemConfigId)[t.QualityType ?? "BackgroundSprite"] ?? ModelManager_1.ModelManager.SmallItemGridModel.DefaultQualitySpritePath; this.SetSpriteByPath(t, e, !1)); e.SetUIActive(!0))
    }
    ccm(t)
    {
        var e;
        i = this.GetSprite(0);
        !t || !t.ItemConfigId || t.IsQualityHidden ? i.SetUIActive(!1) : (this.nwt !== t.ItemConfigId && (this.nwt = t.ItemConfigId; e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryItem(t.ItemConfigId); e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryQuality(e.QualityId)[t.QualityType ?? "BackgroundSprite"] ?? ModelManager_1.ModelManager.SmallItemGridModel.DefaultQualitySpritePath; this.SetSpriteByPath(e, i, !1)); i.SetUIActive(!0))
    }
    s$p(t)
    {
        var e;
        t && t.ItemConfigId && (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(t.ItemConfigId)) ? this.Wtd(t.IsQualityHidden, t.QualityId ?? e.QualityId, t.ItemConfigId, t.QualityIcon, t.QualityType ?? "TypeAGridQualitySpritePath") : this.GetSprite(0).SetUIActive(!1)
    }
    SetCoolDown(t, e)
    {
        e = {
            CoolDown: t,
            TotalCdTime: e
        };
        this.RefreshComponent(SmallItemGridCoolDownComponent_1.SmallItemGridCoolDownComponent, void 0 !== t && 0 < t, e)
    }
    SetVisionFetterGroup(t)
    {
        this.RefreshComponent(SmallItemGridVisionFetterComponent_1.SmallItemGridVisionFetterComponent, void 0 !== t && 0 < t, t)
    }
    RefreshSkin(t, e)
    {
        t = {
            SkinId: e,
            BottomText: t.BottomText
        };
        let i = !1;
        e && (e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e); i = 10 === e || 11 === e || 14 === e || 18 === e || 30 === e), i && this.SetBottomTextVisible(!1);
        this.RefreshComponent(SmallItemGridSkinComponent_1.SmallItemGridSkinComponent, i, i ? t : void 0)
    }
    RefreshSkinByDefault(t, e)
    {
        t = {
            QualityId: t
        };
        10 !== e && 11 !== e && 14 !== e && 18 !== e && 30 !== e || this.SetBottomTextVisible(!1);
        this.RefreshComponent(SmallItemGridSkinComponent_1.SmallItemGridSkinComponent, !0, t)
    }
    SetEmptySlotVisible(t)
    {
        var e = this.RefreshComponent(SmallItemGridEmptySlotComponent_1.SmallItemGridEmptySlotComponent, t, t);
        e && (t ? e.BindEmptySlotButtonCallback(this.OnClickedEmptySlotButton) : e.UnBindEmptySlotButtonCallback())
    }
    BindEmptySlotButtonCallback(t)
    {
        this.awt = t
    }
    SetNewFlagVisible(t)
    {
        this.RefreshComponent(SmallItemGridNewFlagComponent_1.SmallItemGridNewFlagComponent, t, t)
    }
    SetTimeFlagVisible(t)
    {
        this.RefreshComponent(SmallItemGridTimeFlagComponent_1.SmallItemGridTimeFlagComponent, t, t)
    }
    SetRedDotVisible(t)
    {
        this.RefreshComponent(SmallItemGridRedDotComponent_1.SmallItemGridRedDotComponent, t, t)
    }
    SetRedDotNumCount(t)
    {
        var e = void 0 !== t && 0 < t;
        this.RefreshComponent(SmallItemGridRedDotNumComponent_1.SmallItemGridRedDotNumComponent, e, e ? t : void 0)
    }
    SetRoleDevelopStateTag(t)
    {
        this.RefreshComponent(SmallItemGridRoleDevelopStateTagComponent_1.SmallItemGridRoleDevelopStateTagComponent, void 0 !== t, t)
    }
    SetDangoPluginIcon(t)
    {
        this.RefreshComponent(SmallItemGridDangoPluginIconComponent_1.SmallItemGridDangoPluginIconComponent, !0, t)
    }
    SetBirthdayEffect(t)
    {
        this.RefreshComponent(SmallItemGridBirthdayEffectComponent_1.SmallItemGridBirthdayEffectComponent, !0, t)
    }
    SetNotFoundVisible(t)
    {
        this.RefreshComponent(SmallItemGridNotFoundComponent_1.SmallItemGridNotFoundComponent, t, t)
    }
    SetOrnamentConflictVisible(t)
    {
        this.RefreshComponent(SmallItemGridOrnamentConflictComponent_1.SmallItemGridOrnamentConflictComponent, t, t)
    }
    SetBottomTextVisible(t)
    {
        var e = this.GetSprite(4);
        i = this.GetText(3);
        e.IsUIActiveSelf() !== t && e.SetUIActive(t), i.IsUIActiveSelf() !== t && i.SetUIActive(t)
    }
    SetIsDisable(t)
    {
        this.RefreshComponent(SmallItemGridDisableComponent_1.SmallItemGridDisableComponent, t, t)
    }
    SetIsBlack(t)
    {
        this.RefreshComponent(SmallItemGridBlackComponent_1.SmallItemGridBlackComponent, t, t)
    }
    SetDisableComponentColor(e; t = !0)
    {
        t = this.RefreshComponent(SmallItemGridDisableComponent_1.SmallItemGridDisableComponent, !1, t);
        t && t.GetAsync().then(t =>
        {
            t.SetSpriteColor(e)
        })
    }
    SetBottomTextId(t, e)
    {
        var i = this.GetText(3);
        StringUtils_1.StringUtils.IsEmpty(t) || (e ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, t, ...e) : LguiUtil_1.LguiUtil.SetLocalTextNew(i, t))
    }
    SetBottomText(t)
    {
        var e = this.GetText(3);
        StringUtils_1.StringUtils.IsEmpty(t) || e.SetText(t)
    }
    SetBottomTextColor(t)
    {
        this.GetText(3).SetColor(UE.Color.FromHex(t))
    }
    dal(t)
    {
        var e = t.BottomTextId;
        i = t.BottomText;
        t = t.BottomTextParameter;
        o = !StringUtils_1.StringUtils.IsEmpty(e) || !StringUtils_1.StringUtils.IsEmpty(i);
        this.SetBottomTextVisible(o), o && (this.SetBottomTextId(e, t); this.SetBottomText(i))
    }
    RefreshTopRightText(t)
    {
        var e = {
            TopRightTextBgColor: t.TopRightTextBgColor,
            TopRightTextColor: t.TopRightTextColor,
            TopRightTextId: t.TopRightTextId,
            TopRightText: t.TopRightText,
            TopRightTextParameter: t.TopRightTextParameter
        };
        t = !StringUtils_1.StringUtils.IsEmpty(t.TopRightTextId) || !StringUtils_1.StringUtils.IsEmpty(t.TopRightText);
        this.RefreshComponent(SmallItemTopRightTagComponent_1.SmallItemTopRightTagComponent, t, e)
    }
    SetRightTopValueInfo(t)
    {
        var e = !!t;
        this.RefreshComponent(SmallItemGridRightTopValueComponent_1.SmallItemGridRightTopValueComponent, e, t)
    }
    SetSelected(t; e = !1)
    {
        var i = this.GetExtendToggle(7);
        t ? e ? i.SetToggleStateForce(1, !1) : i.SetToggleState(1, !1) : e ? i.SetToggleStateForce(0, !1) : i.SetToggleState(0, !1);
        this.IsSelected = t;
        this.IsForceSelected = e
    }
    SetIconByPath(t)
    {
        this.SetTextureByIconPath(t)
    }
    SetLeftTopIconVisible(t)
    {
        this.RefreshComponent(SmallItemGridLeftTopIconComponent_1.SmallItemGridLeftTopIconComponent, void 0 !== t, t)
    }
    SetMultiPlayerVisible(t)
    {
        this.RefreshComponent(SmallItemGridMultiPlayerComponent_1.SmallItemGridMultiPlayerComponent, void 0 !== t && 0 < t.Players.length, t)
    }
    SetItemQualityByPath(t)
    {
        var e = this.GetSprite(0);
        e ? (this.SetSpriteByPath(t, e, !0); e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    Bjc(t)
    {
        var e = this.GetSprite(0);
        void 0 === t || StringUtils_1.StringUtils.IsEmpty(t) ? e.SetUIActive(!1) : (this.SetSpriteByPath(t, e, !0); e.SetUIActive(!0))
    }
}
exports.SmallItemGrid = SmallItemGrid;
//# sourceMappingURL=SmallItemGrid.js.map
