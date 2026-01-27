"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGrid = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ItemGridBase_1 = require("../ItemGridBase/ItemGridBase"),
    MediumItemGridBranchUpgradeComponent_1 = require("./MediumItemGridComponent/MediumItemGridBranchUpgradeComponent"),
    MediumItemGridBuffIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridBuffIconComponent"),
    MediumItemGridChangeAbleComponent_1 = require("./MediumItemGridComponent/MediumItemGridChangeAbleComponent"),
    MediumItemGridCheckTickComponent_1 = require("./MediumItemGridComponent/MediumItemGridCheckTickComponent"),
    MediumItemGridComposeTag_1 = require("./MediumItemGridComponent/MediumItemGridComposeTag"),
    MediumItemGridCoolDownComponent_1 = require("./MediumItemGridComponent/MediumItemGridCoolDownComponent"),
    MediumItemGridCostComponent_1 = require("./MediumItemGridComponent/MediumItemGridCostComponent"),
    MediumItemGridDangoPluginIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridDangoPluginIconComponent"),
    MediumItemGridDangoRoleHeadComponent_1 = require("./MediumItemGridComponent/MediumItemGridDangoRoleHeadComponent"),
    MediumItemGridDevelopRewardComponent_1 = require("./MediumItemGridComponent/MediumItemGridDevelopRewardComponent"),
    MediumItemGridDisableComponent_1 = require("./MediumItemGridComponent/MediumItemGridDisableComponent"),
    MediumItemGridElementComponent_1 = require("./MediumItemGridComponent/MediumItemGridElementComponent"),
    MediumItemGridEmptyComponent_1 = require("./MediumItemGridComponent/MediumItemGridEmptyComponent"),
    MediumItemGridEmptySlotComponent_1 = require("./MediumItemGridComponent/MediumItemGridEmptySlotComponent"),
    MediumItemGridFrameEffectComponent_1 = require("./MediumItemGridComponent/MediumItemGridFrameEffectComponent"),
    MediumItemGridHalfAreaComponent_1 = require("./MediumItemGridComponent/MediumItemGridHalfAreaComponent"),
    MediumItemGridItemPriceComponent_1 = require("./MediumItemGridComponent/MediumItemGridItemPriceComponent"),
    MediumItemGridLevelAndLockComponent_1 = require("./MediumItemGridComponent/MediumItemGridLevelAndLockComponent"),
    MediumItemGridLvAndStarComponent_1 = require("./MediumItemGridComponent/MediumItemGridLvAndStarComponent"),
    MediumItemGridMainVisionComponent_1 = require("./MediumItemGridComponent/MediumItemGridMainVisionComponent"),
    MediumItemGridNewFlagComponent_1 = require("./MediumItemGridComponent/MediumItemGridNewFlagComponent"),
    MediumItemGridPhantomLockComponent_1 = require("./MediumItemGridComponent/MediumItemGridPhantomLockComponent"),
    MediumItemGridPhantomSortNumComponent_1 = require("./MediumItemGridComponent/MediumItemGridPhantomSortNumComponent"),
    MediumItemGridPhantomSpecialSkillComponent_1 = require("./MediumItemGridComponent/MediumItemGridPhantomSpecialSkillComponent"),
    MediumItemGridProhibitComponent_1 = require("./MediumItemGridComponent/MediumItemGridProhibitComponent"),
    MediumItemGridReceivedComponent_1 = require("./MediumItemGridComponent/MediumItemGridReceivedComponent"),
    MediumItemGridRecommendComponent_1 = require("./MediumItemGridComponent/MediumItemGridRecommendComponent"),
    MediumItemGridRedDotComponent_1 = require("./MediumItemGridComponent/MediumItemGridRedDotComponent"),
    MediumItemGridReduceButtonComponent_1 = require("./MediumItemGridComponent/MediumItemGridReduceButtonComponent"),
    MediumItemGridRightTopValueComponent_1 = require("./MediumItemGridComponent/MediumItemGridRightTopValueComponent"),
    MediumItemGridRogueFinishComponent_1 = require("./MediumItemGridComponent/MediumItemGridRogueFinishComponent"),
    MediumItemGridRoleDevelopTagMarkComponent_1 = require("./MediumItemGridComponent/MediumItemGridRoleDevelopTagMarkComponent"),
    MediumItemGridRoleDevTagComponent_1 = require("./MediumItemGridComponent/MediumItemGridRoleDevTagComponent"),
    MediumItemGridRoleHeadComponent_1 = require("./MediumItemGridComponent/MediumItemGridRoleHeadComponent"),
    MediumItemGridRoleRightBottomTag_1 = require("./MediumItemGridComponent/MediumItemGridRoleRightBottomTag"),
    MediumItemGridSkinComponent_1 = require("./MediumItemGridComponent/MediumItemGridSkinComponent"),
    MediumItemGridSortHighlightIndexComponent_1 = require("./MediumItemGridComponent/MediumItemGridSortHighlightIndexComponent"),
    MediumItemGridSortIndexComponent_1 = require("./MediumItemGridComponent/MediumItemGridSortIndexComponent"),
    MediumItemGridSpriteIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridSpriteIconComponent"),
    MediumItemGridSubIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridSubIconComponent"),
    MediumItemGridTagsComponent_1 = require("./MediumItemGridComponent/MediumItemGridTagsComponent"),
    MediumItemGridTeamIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridTeamIconComponent"),
    MediumItemGridTemplateIconComponent_1 = require("./MediumItemGridComponent/MediumItemGridTemplateIconComponent"),
    MediumItemGridTimeFlagComponent_1 = require("./MediumItemGridComponent/MediumItemGridTimeFlagComponent"),
    MediumItemGridTrialRoleRightBottomTag_1 = require("./MediumItemGridComponent/MediumItemGridTrialRoleRightBottomTag"),
    MediumItemGridUnRecommendComponent_1 = require("./MediumItemGridComponent/MediumItemGridUnRecommendComponent"),
    MediumItemGridUpgradeArrowComponent_1 = require("./MediumItemGridComponent/MediumItemGridUpgradeArrowComponent"),
    MediumItemGridUpgradeComponent_1 = require("./MediumItemGridComponent/MediumItemGridUpgradeComponent"),
    MediumItemGridVisionFetterComponent_1 = require("./MediumItemGridComponent/MediumItemGridVisionFetterComponent"),
    MediumItemGridVisionGreenSelectComponent_1 = require("./MediumItemGridComponent/MediumItemGridVisionGreenSelectComponent"),
    MediumItemGridVisionRoleHeadComponent_1 = require("./MediumItemGridComponent/MediumItemGridVisionRoleHeadComponent"),
    MediumItemGridVisionSlotComponent_1 = require("./MediumItemGridComponent/MediumItemGridVisionSlotComponent"),
    MediumItemGridWarningTipsComponent_1 = require("./MediumItemGridComponent/MediumItemGridWarningTipsComponent"),
    MediumItemGridWeeklyRogueTagComponent_1 = require("./MediumItemGridComponent/MediumItemGridWeeklyRogueTagComponent"),
    TRIAL_ROLE_ID = 1e4;
class MediumItemGrid extends ItemGridBase_1.ItemGridBase {
    constructor() {
        super(...arguments), this.rwt = 0, this.nwt = 0, this.swt = void 0, this.awt = void 0, this.hwt = void 0, this.lwt = e => {
            this.hwt && this.hwt(e, this, this.Data)
        }, this.OnClickedReduceButton = () => {
            var e;
            this.swt && (e = {
                MediumItemGrid: this,
                Data: this.Data
            }, this.swt(e))
        }, this.OnClickedEmptySlotButton = () => {
            var e;
            this.awt && (e = {
                MediumItemGrid: this,
                Data: this.Data
            }, this.awt(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem],
            [8, UE.UISprite]
        ]
    }
    OnSetUnderTextAdditionItem() {
        return this.GetItem(7)
    }
    OnSetBottomAdditionItem() {
        return this.GetItem(5)
    }
    OnSetTopAdditionItem() {
        return this.GetItem(4)
    }
    UnBindComponentEvents() {
        this.UnBindReduceButtonCallback(), this.UnBindEmptySlotButtonCallback(), this.UnBindReduceLongPress()
    }
    Apply(e) {
        this.ClearVisibleComponent(), this.ClearComponentList(), 1 === e.Type && this._wt(e), 6 === e.Type && this.xV_(e), 4 === e.Type && this.uwt(e), 3 === e.Type && this.cwt(e), 2 === e.Type && this.mwt(e), 5 === e.Type && this.Qzd(e), this.RefreshComponentVisible(), this.RefreshComponentHierarchyIndex()
    }
    _wt(e) {
        this.Data = e.Data, this.SetEmptySlotVisible(!0), this.UTt(void 0), this.dwt(void 0), this.Cwt(!1), this.SetBottomTextVisible(!1), this.SetExtendToggleEnable(!0), this.ApplyEmptyDisplay(e)
    }
    xV_(e) {
        this.Data = e.Data, this.UTt(void 0), this.dwt(void 0), this.Cwt(!1), this.SetBottomTextVisible(!1), this.SetExtendToggleEnable(!0), this.SetBottomTextVisible(!1), this.SetOnlyEmptyVisible(!0, e)
    }
    uwt(e) {
        var i = e.StarLevel,
            t = e.IsNewVisible,
            m = e.BuffIconType,
            o = e.IsRedDotVisible,
            n = e.IsLockVisible,
            d = e.IsDeprecate,
            r = e.Level,
            s = e.IsLevelTextUseChangeColor,
            u = e.CoolDown,
            h = e.TotalCoolDown,
            p = e.IsProhibit,
            I = e.ReduceButtonInfo,
            a = e.IsGreenSelected,
            C = e.IsCheckTick,
            M = e.IsTimeFlagVisible,
            G = e.IsReceivedFlagVisible,
            l = e.RoleHeadInfo,
            _ = e.SortIndex,
            g = e.IsDisable,
            S = e.IsMainVisionVisible,
            v = e.VisionFetterGroupId,
            c = e.VisionRoleHeadInfo,
            R = e.DangoRoleHeadInfo,
            T = e.ComposeIconTag,
            q = e.ChangeAble,
            U = e.IsUpGrade,
            k = e.TagPathList,
            y = e.SubIconPath,
            B = e.RightTopValue,
            D = 3 === ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e.ItemConfigId),
            b = e.IsBranchUpgrade,
            f = e.IsRecommendVisible;
        this.SetStartLevel(i), this.SetBuffSprite(m), this.SetRedDotVisible(o), this.SetLevelAndLock(r, n, s, D, d), this.SetRecommendVisible(f), this.SetItemPrice(e.ItemPrice), this.SetCoolDown(u, h), this.SetIsProhibit(p), this.SetReduceButton(I), this.SetGreenSelected(a), this.SetCheckTickVisible(C), this.SetTimeFlagVisible(M), this.SetReceivedFlagVisible(G), this.SetRoleHead(l), this.SetSortIndex(_), this.SetIsDisable(g), this.SetRogueFinish(e.IsRogueFinish), this.SetIsMainVision(S), this.SetNewVisible(!o && t), this.SetVisionFetterGroup(v), this.SetVisionRoleHead(c), this.SetComposeIcon(T), this.SetComposeChangeAble(q), this.SetDangoRoleHead(R), this.SetUpGradeVisible(U), this.SetTagsInfo(k), this.SetSubIconPath(y), this.SetRightTopValueInfo(B), this.SetIsBranchUpgrade(b), this.ApplyPropBaseDisplay(e)
    }
    cwt(e) {
        var i = e.StarLevel,
            t = e.IsMainVisionVisible,
            m = e.RoleHeadInfo,
            o = e.IsNewVisible,
            n = e.IsLockVisible,
            d = e.IsDeprecate,
            r = e.IsPhantomLock,
            s = e.DevelopRewardInfo,
            u = e.IsRedDotVisible,
            h = e.Level,
            p = e.IsLevelTextUseChangeColor,
            I = e.FetterGroupId,
            a = e.VisionRoleHeadInfo,
            C = e.SpecialSkill,
            M = e.SortNum,
            G = e.IsDisable;
        this.SetStartLevel(i), this.SetRedDotVisible(u), this.SetIsMainVision(t), this.SetRoleHead(m), this.SetLevelAndLock(h, n, p, !0, d), this.SetIsPhantomLock(r), this.SetDevelopRewardInfo(s), this.SetNewVisible(o), this.SetVisionFetterGroup(I), this.SetVisionRoleHead(a), this.SetPhantomIsSpecialSkill(C), this.SetPhantomSortNum(M), this.SetIsDisable(G), this.ApplyPhantomBaseDisplay(e)
    }
    mwt(e) {
        this.SetFrameEffectVisible(e.FrameEffect), this.SetElement(e.ElementId), this.SetSortIndex(e.Index, e.HighlightIndex), this.SetTeamIcon(e.IsInTeam), this.SetRecommendVisible(e.IsRecommendVisible), this.SetUnRecommendVisible(e.IsUnRecommendVisible), this.SetIsDisable(e.IsDisable);
        let i = void 0,
            t = ((e.IsTrialRoleVisible || e.IsRecommendBottomVisible) && (i = {
                IsTrialRole: e.IsTrialRoleVisible ?? !1,
                IsRecommendRole: e.IsRecommendBottomVisible ?? !1
            }), this.SetRoleRightBottomTagVisible(i), void 0);
        e.IsTrialRoleVisible && (t = {
            IsTrialRole: e.IsTrialRoleVisible ?? !1,
            TrialRoleId: e.ItemConfigId ?? 0
        }), this.SetTrialRoleRightBottomTagVisible(t), this.SetLevelAndLock(e.Level, e.IsShowLock, e.IsLevelTextUseChangeColor), this.SetNewVisible(e.IsNewVisible), this.fwt(e.ShowCostData), this.SetHalfAreaInfo(e.HalfAreaInfo), this.SetWeeklyRogueTag(e.IsShowWeeklyRogueTag), this.SetLevelAndStar(e.LvAndStar), this.SetRoleDevTag(e.RoleDevTag), this.SetRoleDevelopTagMark(e.IsRoleDevelopTagMark), this.ApplyCharacterBaseDisplay(e)
    }
    Qzd(e) {
        this.ApplyForecastCharacterBaseDisplay(e)
    }
    SetWeeklyRogueTag(e) {
        this.RefreshComponent(MediumItemGridWeeklyRogueTagComponent_1.MediumItemGridWeeklyRogueTagComponent, e, e)
    }
    SetRogueFinish(e) {
        this.RefreshComponent(MediumItemGridRogueFinishComponent_1.MediumItemGridRogueFinishComponent, e, e)
    }
    SetGreenSelected(e) {
        this.RefreshComponent(MediumItemGridVisionGreenSelectComponent_1.MediumItemGridVisionGreenSelectComponent, e, e)
    }
    SetDangoRoleHead(e) {
        var i = this.RefreshComponent(MediumItemGridDangoRoleHeadComponent_1.MediumItemGridDangoRoleHeadComponent, void 0 !== e && 0 < e.DangoConfigId, e);
        i && this.SetComponentVisible(i, void 0 !== e && 0 < e.DangoConfigId)
    }
    SetDangoPluginIcon(e) {
        this.RefreshComponent(MediumItemGridDangoPluginIconComponent_1.MediumItemGridDangoPluginIconComponent, !0, e)
    }
    SetBuffSprite(e) {
        this.RefreshComponent(MediumItemGridBuffIconComponent_1.MediumItemGridBuffIconComponent, void 0 !== e && 0 !== e, e)
    }
    SetIsPhantomLock(e) {
        this.RefreshComponent(MediumItemGridPhantomLockComponent_1.MediumItemGridPhantomLockComponent, e, e)
    }
    SetLevelAndLock(e, i, t, m, o) {
        t = {
            Level: e,
            IsLockVisible: i,
            IsLevelUseChangeColor: t,
            IsUseVision: m,
            IsDeprecate: o
        };
        this.RefreshComponent(MediumItemGridLevelAndLockComponent_1.MediumItemGridLevelAndLockComponent, void 0 !== e || i, t)
    }
    SetLevelAndStar(e) {
        this.RefreshComponent(MediumItemGridLvAndStarComponent_1.MediumItemGridLvAndStarComponent, void 0 !== e?.Level || void 0 !== e?.Star, e)
    }
    SetItemPrice(e) {
        this.RefreshComponent(MediumItemGridItemPriceComponent_1.MediumItemGridItemPriceComponent, void 0 !== e, e)
    }
    SetFrameEffectVisible(e) {
        this.RefreshComponent(MediumItemGridFrameEffectComponent_1.MediumItemGridFrameEffectComponent, e, e)
    }
    SetRedDotVisible(e) {
        this.RefreshComponent(MediumItemGridRedDotComponent_1.MediumItemGridRedDotComponent, e, e)
    }
    SetNewVisible(e) {
        this.RefreshComponent(MediumItemGridNewFlagComponent_1.MediumItemGridNewFlagComponent, e, e)
    }
    SetStartLevel(e) {}
    SetRoleHead(e) {
        this.RefreshComponent(MediumItemGridRoleHeadComponent_1.MediumItemGridRoleHeadComponent, void 0 !== e && 0 < e.RoleConfigId, e)
    }
    SetVisionRoleHead(e) {
        this.RefreshComponent(MediumItemGridVisionRoleHeadComponent_1.MediumItemGridVisionRoleHeadComponent, void 0 !== e && 0 < e.RoleConfigId, e)
    }
    SetPhantomIsSpecialSkill(e) {
        var i = void 0 !== e && 0 !== e;
        this.RefreshComponent(MediumItemGridPhantomSpecialSkillComponent_1.MediumItemGridPhantomSpecialSkillComponent, i, e)
    }
    SetPhantomSortNum(e) {
        var i = void 0 !== e && 0 < e;
        this.RefreshComponent(MediumItemGridPhantomSortNumComponent_1.MediumItemGridPhantomSortNumComponent, i, e)
    }
    SetComposeIcon(e) {
        this.RefreshComponent(MediumItemGridComposeTag_1.MediumItemGridComposeTag, void 0 !== e, e)
    }
    SetComposeChangeAble(e) {
        this.RefreshComponent(MediumItemGridChangeAbleComponent_1.MediumItemGridChangeAbleComponent, e, e)
    }
    SetVisionSlotState(e) {
        this.RefreshComponent(MediumItemGridVisionSlotComponent_1.MediumItemGridVisionSlotComponent, void 0 !== e && 0 < e.length, e)
    }
    SetDevelopRewardInfo(e) {
        this.RefreshComponent(MediumItemGridDevelopRewardComponent_1.MediumItemGridDevelopRewardComponent, void 0 !== e, e)
    }
    SetIsMainVision(e) {
        this.RefreshComponent(MediumItemGridMainVisionComponent_1.MediumItemGridMainVisionComponent, e, e)
    }
    SetCoolDown(e, i) {
        i = {
            CoolDown: e,
            TotalCdTime: i
        };
        this.RefreshComponent(MediumItemGridCoolDownComponent_1.MediumItemGridCoolDownComponent, void 0 !== e && 0 < e, i)
    }
    SetIsProhibit(e) {
        this.RefreshComponent(MediumItemGridProhibitComponent_1.MediumItemGridProhibitComponent, e, e)
    }
    SetReduceButton(e) {
        var i = e?.IsVisible,
            e = this.RefreshComponent(MediumItemGridReduceButtonComponent_1.MediumItemGridReduceButtonComponent, i, e);
        e && (i ? (e.BindReduceButtonCallback(this.OnClickedReduceButton), e.BindLongPressCallback(this.lwt)) : (e.UnBindReduceButtonCallback(), e.UnBindLongPressCallback()))
    }
    SetSortIndex(e, i = !1) {
        i ? this.RefreshComponent(MediumItemGridSortHighlightIndexComponent_1.MediumItemGridSortHighlightIndexComponent, void 0 !== e, e) : this.RefreshComponent(MediumItemGridSortIndexComponent_1.MediumItemGridSortIndexComponent, void 0 !== e, e)
    }
    SetTeamIcon(e) {
        this.RefreshComponent(MediumItemGridTeamIconComponent_1.MediumItemGridTeamIconComponent, void 0 !== e, e)
    }
    BindReduceLongPress(e) {
        this.hwt = e
    }
    UnBindReduceLongPress() {
        this.hwt = void 0
    }
    SetCheckTickVisible(e) {
        var i = {
            IsCheckTick: e
        };
        this.RefreshComponent(MediumItemGridCheckTickComponent_1.MediumItemGridCheckTickComponent, e, i)
    }
    SetCheckTickPerformance(e, i, t, m) {
        i = {
            IsCheckTick: e,
            HexColor: i,
            Alpha: t,
            TickHexColor: m
        };
        this.RefreshComponent(MediumItemGridCheckTickComponent_1.MediumItemGridCheckTickComponent, e, i)
    }
    SetTimeFlagVisible(e) {
        this.RefreshComponent(MediumItemGridTimeFlagComponent_1.MediumItemGridTimeFlagComponent, e, e)
    }
    SetReceivedFlagVisible(e) {
        this.RefreshComponent(MediumItemGridReceivedComponent_1.MediumItemGridReceivedComponent, e, e)
    }
    SetEmptySlotVisible(e) {
        var i = this.RefreshComponent(MediumItemGridEmptySlotComponent_1.MediumItemGridEmptySlotComponent, e, e);
        i && (e ? i.BindEmptySlotButtonCallback(this.OnClickedEmptySlotButton) : i.UnBindEmptySlotButtonCallback())
    }
    SetOnlyEmptyVisible(e, i) {
        e = this.RefreshComponent(MediumItemGridEmptyComponent_1.MediumItemGridEmptyComponent, e, e);
        e && (e.OnClickedCallback = i.OnClickedCallback, e.SetClickable(!!i.IsClickable))
    }
    Cwt(e) {
        this.GetSprite(3).SetUIActive(e)
    }
    SetElement(e) {
        this.RefreshComponent(MediumItemGridElementComponent_1.MediumItemGridElementComponent, void 0 !== e, e)
    }
    SetRecommendVisible(e) {
        this.RefreshComponent(MediumItemGridRecommendComponent_1.MediumItemGridRecommendComponent, e, e)
    }
    SetUnRecommendVisible(e) {
        this.RefreshComponent(MediumItemGridUnRecommendComponent_1.MediumItemGridUnRecommendComponent, e, e)
    }
    SetIsDisable(e) {
        this.RefreshComponent(MediumItemGridDisableComponent_1.MediumItemGridDisableComponent, e, e)
    }
    SetVisionFetterGroup(e) {
        this.RefreshComponent(MediumItemGridVisionFetterComponent_1.MediumItemGridVisionFetterComponent, void 0 !== e && 0 < e, e)
    }
    IsDisable() {
        var e = this.GetItemGridComponent(MediumItemGridDisableComponent_1.MediumItemGridDisableComponent);
        return !!e && e.GetActive()
    }
    SetTrialRoleVisible(e) {
        this.RefreshComponent(MediumItemGridTimeFlagComponent_1.MediumItemGridTimeFlagComponent, e, e)
    }
    SetRoleRightBottomTagVisible(e) {
        this.RefreshComponent(MediumItemGridRoleRightBottomTag_1.MediumItemGridRoleRightBottomTag, void 0 !== e, e)
    }
    SetTrialRoleRightBottomTagVisible(e) {
        this.RefreshComponent(MediumItemGridTrialRoleRightBottomTag_1.MediumItemGridTrialRoleRightBottomTag, void 0 !== e, e)
    }
    SetIconSprite(e) {
        this.RefreshComponent(MediumItemGridSpriteIconComponent_1.MediumItemGridSpriteIconComponent, void 0 !== e && "" !== e, e)
    }
    SetSkinIcon(e) {
        void 0 !== e && this.RefreshComponent(MediumItemGridSkinComponent_1.MediumItemGridSkinComponent, !0, e)
    }
    fOt(e) {
        var i = this.GetTexture(1);
        i && (e && "" !== e ? (i.SetUIActive(!0), this.SetTextureByPath(e, i)) : i.SetUIActive(!1))
    }
    ApplyEmptyDisplay(e) {
        var i = e.BottomTextId,
            t = e.BottomText,
            e = e.BottomTextParameter,
            m = !StringUtils_1.StringUtils.IsEmpty(i) || !StringUtils_1.StringUtils.IsEmpty(t);
        this.SetBottomTextVisible(m), m && (this.SetBottomTextId(i, e), this.SetBottomText(t))
    }
    ApplyPropBaseDisplay(e) {
        var i = e.ItemConfigId,
            t = e.BottomTextId,
            m = e.BottomText,
            o = e.BottomTextParameter,
            n = e.SpriteIconPath,
            d = (this.Data = e.Data, this.GetTexture(1)),
            r = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(e.ItemConfigId),
            d = (e.IsIconHide ? d?.SetUIActive(!1) : e.IconPath ? (this.SetTextureByPath(e.IconPath, d), d?.SetUIActive(!0)) : 13 === r ? this.eV1(i) : 21 === r ? this.cJf(i) : this.UTt(i), 10 === r && this.SetSkinIcon(i), this.SetIconSprite(n), e.QualityId ? this.SetQualityIconById(this.GetSprite(0), e.QualityId, void 0, e.QualityType) : e.QualityIcon ? this.Bjc(e.QualityIcon) : this.dwt(i), !StringUtils_1.StringUtils.IsEmpty(t) || !StringUtils_1.StringUtils.IsEmpty(m));
        this.SetBottomTextVisible(d), d && (this.SetBottomTextId(t, o), this.SetBottomText(m)), this.SetExtendToggleEnable(!0), this.Cwt(!0)
    }
    ApplyPhantomBaseDisplay(e) {
        var i = e.ItemConfigId,
            t = e.BottomTextId,
            m = e.BottomText,
            o = e.BottomTextParameter,
            n = e.MonsterId,
            d = e.QualityIconResourceId,
            n = (this.Data = e.Data, n ? this.pwt(n) : this.UTt(i), void 0 !== d ? this.vwt(d) : e.QualityId ? this.SetQualityIconById(this.GetSprite(0), e.QualityId, void 0, e.QualityType) : this.dwt(i), !StringUtils_1.StringUtils.IsEmpty(t) || !StringUtils_1.StringUtils.IsEmpty(m));
        this.SetBottomTextVisible(n), n && (this.SetBottomTextId(t, o), this.SetBottomText(m)), this.SetExtendToggleEnable(!0), this.Cwt(!0)
    }
    ApplyCharacterBaseDisplay(e) {
        let i = e.ItemConfigId;
        var t, m = e.BottomTextId,
            o = e.BottomText,
            n = e.BottomTextParameter,
            d = e.SkinId,
            e = (this.Data = e.Data, this.GetTexture(1)),
            d = (i > TRIAL_ROLE_ID && (t = ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(i), i = t.ParentId), d ? (t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(d).RoleHeadIconLarge, this.SetRoleSkinIcon(t, e, d)) : (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i).RoleHeadIconBig, this.SetRoleIcon(t, e, i)), this.dwt(i), e?.SetUIActive(!0), !StringUtils_1.StringUtils.IsEmpty(m) || !StringUtils_1.StringUtils.IsEmpty(o));
        this.SetBottomTextVisible(d), d && (this.SetBottomTextId(m, n), this.SetBottomText(o)), this.SetExtendToggleEnable(!0), this.Cwt(!0)
    }
    ApplyForecastCharacterBaseDisplay(e) {
        this.Data = e.Data;
        var i = e.Data,
            t = ConfigManager_1.ConfigManager.RoleDevConfig.GetRoleDevProsProjectConfig(i.Id).RoleHeadIcon,
            t = (this.fOt(t), this.SetElement(i.ElementId), this.SetBottomText(e.BottomText), !StringUtils_1.StringUtils.IsEmpty(e.BottomTextId) || !StringUtils_1.StringUtils.IsEmpty(e.BottomText));
        this.SetBottomTextVisible(t), t && (this.SetBottomTextId(e.BottomTextId, e.BottomTextParameter), this.SetBottomText(e.BottomText)), this.SetRoleDevTag(e.RoleDevTag), this.SetExtendToggleEnable(!0), this.Cwt(!0)
    }
    UTt(e) {
        var i = this.GetTexture(1);
        void 0 === e ? i.SetUIActive(!1) : (this.rwt !== e && (this.rwt = e, this.SetItemIcon(i, e)), i.SetUIActive(!0))
    }
    eV1(e) {
        this.SetDangoPluginIcon({
            PluginItemId: e
        }), this.GetTexture(1)?.SetUIActive(!1)
    }
    cJf(e) {
        var i = this.GetTexture(1);
        void 0 !== e && (e = ConfigManager_1.ConfigManager.MotorDiyConfig.GetMotorStickerConfig(e)?.IconMiddle) ? (this.SetTextureByPath(e, i), i.SetUIActive(!0)) : i.SetUIActive(!1)
    }
    pwt(e) {
        var i = this.GetTexture(1);
        void 0 === e ? i.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterIcon(e), this.SetTextureByPath(e, i), i.SetUIActive(!0))
    }
    dwt(e) {
        var i = this.GetSprite(0);
        void 0 === e ? i.SetUIActive(!1) : this.nwt === e ? 10 !== ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(e) && i.SetUIActive(!0) : (i.SetUIActive(!0), this.zO1(e), this.nwt = e)
    }
    zO1(e) {
        var i = this.GetSprite(0),
            t = ConfigManager_1.ConfigManager.InventoryConfig?.GetItemDataTypeByConfigId(e);
        13 === t ? this.JO1(e) : 10 === t ? this.SetSkinQuality(e) : (this.GetSprite(8)?.SetUIActive(!1), this.SetItemQualityIcon(i, e, void 0, "MediumItemGridQualitySpritePath"))
    }
    JO1(e) {
        var i = this.GetSprite(0),
            e = ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityByPluginItemId(e);
        this.SetSpriteByPath(e.MediumItemGridQualitySpritePath, i, !0)
    }
    vwt(e) {
        var i = this.GetSprite(0);
        void 0 === e || (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e), StringUtils_1.StringUtils.IsEmpty(e)) ? i.SetUIActive(!1) : (this.SetSpriteByPath(e, i, !0), i.SetUIActive(!0))
    }
    Bjc(e) {
        var i = this.GetSprite(0),
            t = !!e;
        i.SetUIActive(t), t && this.SetSpriteByPath(e, i, !1)
    }
    SetSkinQuality(e) {
        var i = this.GetSprite(8);
        void 0 === e ? i.SetUIActive(!1) : (this.nwt !== e && (this.GetSprite(0)?.SetUIActive(!1), this.nwt = e, e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e), e = ConfigManager_1.ConfigManager.CommonConfig.GetItemQualityById(e.QualityId), this.SetSpriteByPath(e.SkinQualityItemA, i, !1)), i.SetUIActive(!0))
    }
    SetBottomTextVisible(e) {
        var i = this.GetText(2);
        i.IsUIActiveSelf() !== e && i.SetUIActive(e)
    }
    SetBottomTextId(e, i) {
        var t = this.GetText(2);
        StringUtils_1.StringUtils.IsEmpty(e) || (i ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, e, ...i) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, e))
    }
    SetBottomText(e) {
        var i = this.GetText(2);
        StringUtils_1.StringUtils.IsEmpty(e) || i.SetText(e)
    }
    BindReduceButtonCallback(e, i) {
        this.swt = e
    }
    UnBindReduceButtonCallback() {
        this.swt = void 0
    }
    BindEmptySlotButtonCallback(e) {
        this.awt = e
    }
    UnBindEmptySlotButtonCallback() {
        this.awt = void 0
    }
    GetItemGridExtendToggle() {
        return this.GetExtendToggle(6)
    }
    fwt(e) {
        this.RefreshComponent(MediumItemGridCostComponent_1.MediumItemGridCostComponent, void 0 !== e, e)
    }
    SetBottomTextColor(e) {
        this.GetText(2).SetColor(UE.Color.FromHex(e))
    }
    SetHalfAreaInfo(e) {
        var i = !!e;
        this.RefreshComponent(MediumItemGridHalfAreaComponent_1.MediumItemGridHalfAreaComponent, i, e)
    }
    SetUpGradeVisible(e) {
        this.RefreshComponent(MediumItemGridUpgradeComponent_1.MediumItemGridUpgradeComponent, e, e)
    }
    SetTagsInfo(e) {
        var i = !!e?.length;
        this.RefreshComponent(MediumItemGridTagsComponent_1.MediumItemGridTagsComponent, i, e)
    }
    SetRightTopValueInfo(e) {
        var i = !!e;
        this.RefreshComponent(MediumItemGridRightTopValueComponent_1.MediumItemGridRightTopValueComponent, i, e)
    }
    SetIsBranchUpgrade(e) {
        this.RefreshComponent(MediumItemGridBranchUpgradeComponent_1.MediumItemGridBranchUpgradeComponent, e, e)
    }
    SetSubIconPath(e) {
        this.RefreshComponent(MediumItemGridSubIconComponent_1.MediumItemGridSubIconComponent, !!e, e)
    }
    SetRoleDevTag(e) {
        this.RefreshComponent(MediumItemGridRoleDevTagComponent_1.MediumItemGridRoleDevTagComponent, void 0 !== e, e)
    }
    SetRoleDevelopTagMark(e) {
        this.RefreshComponent(MediumItemGridRoleDevelopTagMarkComponent_1.MediumItemGridRoleDevelopTagMarkComponent, e, e)
    }
    SetWarningTips(e) {
        this.RefreshComponent(MediumItemGridWarningTipsComponent_1.MediumItemGridWarningTipsComponent, e, e)
    }
    SetUpgradeArrow(e) {
        this.RefreshComponent(MediumItemGridUpgradeArrowComponent_1.MediumItemGridUpgradeArrowComponent, e, e)
    }
    SetTemplateIcon(e) {
        this.RefreshComponent(MediumItemGridTemplateIconComponent_1.MediumItemGridTemplateIconComponent, e, e)
    }
}
exports.MediumItemGrid = MediumItemGrid;
//# sourceMappingURL=MediumItemGrid.js.map