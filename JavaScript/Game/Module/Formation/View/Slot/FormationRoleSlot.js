"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FormationRoleSlot = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
MiniElementItem_1 = require("../../../Common/MiniElementItem");
RoleUtils_1 = require("../../../RoleUi/RoleUtils");
TowerCostItem_1 = require("../../../TowerDetailUi/View/TowerCostItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
SlotExtensionRegistry_1 = require("../../Extension/Slot/SlotExtensionRegistry");
FormationDefine_1 = require("../../FormationDefine");
FormationRoleDragStateItem_1 = require("./FormationRoleDragStateItem");
FormationSlotBase_1 = require("./FormationSlotBase");
class FormationRoleSlot extends FormationSlotBase_1.FormationSlotBase
{
    constructor()
    {
        super(...arguments);
        this.LogTag = "FormationRoleSlot";
        this.mOv = 0;
        this.j5t = !1;
        this.fOv = void 0;
        this.M5M = void 0;
        this.N5t = void 0;
        this.O5t = void 0;
        this.k5t = void 0;
        this.NLg = void 0;
        this.SPe = void 0;
        this.F5t = void 0;
        this.V5t = void 0;
        this.oHg = void 0;
        this.nHg = void 0;
        this.x3_ = void 0;
        this.sHg = !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.SpineSkeletonAnimationComponent], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIArtText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UISprite], [14, UE.UISprite], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIText], [24, UE.UIItem], [28, UE.UIItem], [29, UE.UITexture], [30, UE.UIText], [31, UE.UIItem], [32, UE.UIText], [33, UE.UIItem], [34, UE.UIItem], [35, UE.UIItem], [36, UE.UIDraggableComponent], [37, UE.UIItem], [38, UE.UIItem], [39, UE.UIItem], [40, UE.UIItem], [41, UE.UIItem], [42, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.OnClickChooseButton]]
    }
    async OnBeforeStartAsync()
    {
        var t = [super.OnBeforeStartAsync()];
        this.NLg = new FormationRoleDragStateItem_1.FormationRoleDragStateItem, t.push(this.NLg.CreateThenShowByActorAsync(this.GetItem(37).GetOwner())), await Promise.all(t);
        this.Extensions = await SlotExtensionRegistry_1.SlotExtensionRegistry.AttachAll(this; this.Position)
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.F5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.V5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.oHg = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.nHg = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetItem(7).SetAlpha(0);
        this.BindDragCallbacks(this.GetDraggable(36));
        this.x3_ = this.GetItem(5)
    }
    OnBeforeDestroy()
    {
        this.SPe?.Clear();
        this.SPe = void 0, super.OnBeforeDestroy()
    }
    OnDragShowProgress(t)
    {
        this.T2y();
        this.GetItem(39).SetUIActive(!1);
        this.NLg?.SetBarFill(t)
    }
    OnDragShowEnd()
    {
        this.T2y();
        this.GetItem(39).SetUIActive(!1);
        this.NLg?.SetBarFill(0)
    }
    T2y()
    {
        this.sHg && (this.oHg?.StopCurrentSequence(); this.nHg?.PlaySequencePurely("CircleOut"); this.sHg = !1)
    }
    OnEnterMoveState()
    {
        this.x3_.SetUIActive(!1);
        this.GetItem(41).SetUIActive(!1);
        this.GetItem(1).SetUIActive(!0);
        this.GetItem(1).SetAlpha(1);
        this.GetItem(3).SetUIActive(!1)
    }
    OnExitMoveState()
    {
        this.x3_.SetUIActive(!0);
        this.GetItem(41).SetUIActive(!0);
        this.GetItem(1).SetAlpha(0);
        this.GetItem(3).SetUIActive(!0)
    }
    ShowOtherItemUpState()
    {
        (this.IsSelfSlot ? (this.sHg || this.StartDrag || (this.oHg?.PlaySequencePurely("CircleIn"); this.sHg = !0); this.GetItem(39)) : this.GetItem(38)).SetUIActive(!0)
    }
    RefreshLockItemState(t)
    {
        t ? ((this.ConfigId ?? 0) <= 0 || !this.IsSelfSlot) && (this.GetItem(38).SetUIActive(!0); this.GetItem(3).SetUIActive(!1)) : (this.GetItem(38).SetUIActive(!1); this.GetItem(3).SetUIActive(!0))
    }
    Refresh(t)
    {
        var i = 0 < t.ConfigId;
        e = 2 === this.mOv;
        !e && i && this.ConfigId !== t.ConfigId && (this.GetItem(5).SetUIActive(!0); this.V5t?.StopSequenceByKey("PlayerOut", !1, !1); this.F5t?.IsPlayingSequence("PlayerIn") ? this.F5t?.ReplaySequenceByKey("PlayerIn") : this.F5t?.PlayLevelSequenceByName("PlayerIn"));
        this.GetItem(41).SetUIActive(i && !e);
        this.ConfigId = t.ConfigId;
        this.SkinId = t.SkinId;
        this.PlayerInternal = t.PlayerId;
        this.OnlineIndex = t.OnlineIndex;
        this.IsSelfSlot = t.IsSelf;
        this.j5t = t.IsDead;
        this.fOv = t.Prepare;
        this.IsThirdPartyVisibleInternal = t.IsThirdPartyVisible, i ? (this.RefreshName(t.Name); this.Hxt(t.ConfigId); this.RAr(t.ConfigId, t.SkinId); this.RefreshLevel(t.Level); this.pOv(t.IsDead); this.ISc(t); this.wyt(t.OnlineIndex, t.PlayerId, t.IsSelf); this.RefreshThirdPartyItem(t.ThirdPartyOnlineId); this.yOv(t.ConfigId, t.CanUseSpecialTrialRole); this.SOv(e ? 2 : 1), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, t)) : this.SOv(e ? 2 : 0)
    }
    Hxt(t)
    {
        var i;
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        t && (t = t.ElementId; this.N5t || (i = this.GetItem(10)) && (this.N5t = new MiniElementItem_1.MiniElementItem(t, i; i.GetOwner())); this.N5t?.RefreshMiniElement(t))
    }
    RAr(t, i)
    {
        t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
        if (t)
        {
            i = i ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i) : void 0;
            const s = this.GetItem(7);
            h = this.GetSpine(6);
            s.SetAlpha(0);
            var e = (i || t).FormationSpineAtlas;
            t = (i || t).FormationSpineSkeletonData;
            const r = i ? i.SpineParam : [0, 0, 1];
            this.SetSpineAssetByPath(e, t, h).then(() =>
            {
                s.SetAlpha(1);
                h.SetAnimation(0, "idle", !0);
                s.SetAnchorOffsetX(r[0]);
                s.SetAnchorOffsetY(r[1]);
                s.SetUIItemScale(new UE.Vector(r[2], r[2], r[2]))
            })
        }
    }
    pOv(t)
    {
        this.GetItem(24).SetUIActive(t)
    }
    ISc(t)
    {
        this.MOv(t.WeeklyRogue);
        this.EOv(t.TowerCost)
    }
    MOv(t)
    {
        t ? (this.GetItem(31).SetUIActive(t.IsRecommendRole), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(32), "WeeklyRogueTag")) : this.GetItem(31).SetUIActive(!1)
    }
    EOv(t)
    {
        if (t)
        {
            const
            {
                CurrentCost: i,
                NeedCost: e,
                IsHaveChallenge: s
            } = t;
            h = i < e;
            t = h && !s;
            this.GetItem(18).SetUIActive(!0);
            this.O5t || (this.O5t = new TowerCostItem_1.TowerCostItem; this.O5t.CreateThenShowByActorAsync(this.GetItem(21).GetOwner()).finally(() =>
            {
                this.O5t.SetUiActive(!h && !s)
            }));
            this.k5t || (this.k5t = new TowerCostItem_1.TowerCostItem; this.k5t.CreateThenShowByActorAsync(this.GetItem(22).GetOwner()).finally(() =>
            {
                this.k5t.SetUiActive(!h || s)
            }));
            this.GetItem(19).SetUIActive(t);
            this.GetItem(20).SetUIActive(!t);
            this.O5t.SetUiActive(!h && !s);
            this.k5t.SetUiActive(!h || s), h || s ? s && this.k5t.Update(i) : (this.O5t.Update(i); this.k5t.Update(i - e))
        }
        else this.GetItem(18).SetUIActive(!1)
    }
    wyt(t, i, e)
    {
        var s = 0 < t;
        this.GetItem(12).SetUIActive(s);
        this.GetSprite(14).SetUIActive(!1), s && (s = e ? FormationDefine_1.SELF_ONLINE_INDEX_SPRITE : FormationDefine_1.OTHER_ONLINE_INDEX_SPRITE; this.SPe.StopSequenceByKey("LocationNotice", !1, !0), e && this.PlayerInternal !== i && this.SPe.PlayLevelSequenceByName("LocationNotice"); e = StringUtils_1.StringUtils.Format(s, t.toString()); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.SetSpriteByPath(s; this.GetSprite(13), !1));
        this.OnlineIndex = t;
        this.PlayerInternal = i
    }
    SOv(t)
    {
        this.mOv = t;
        var i = this.GetItem(2);
        e = this.GetItem(3);
        s = this.GetItem(15);
        h = this.GetItem(16);
        r = this.GetItem(17);
        o = this.GetItem(1);
        a = this.GetButton(0);
        switch (i.SetUIActive(!1); s.SetUIActive(!1); h.SetUIActive(!1); r.SetUIActive(!1); a.SetSelfInteractive(!0), t)
        {
            case 0:
                e.SetUIActive(!0);
                o.SetUIActive(!0);
                this.GetItem(12).SetUIActive(!1);
                this.GetSprite(14).SetUIActive(!1);
                break;
            case 1:
                e.SetUIActive(!0);
                break;
            case 2:
                i.SetUIActive(!0);
                e.SetUIActive(!1);
                r.SetUIActive(void 0 !== this.fOv && this.fOv.IsRoleConflict && !this.fOv.ShouldSuppressByGameplay);
                a.SetSelfInteractive(!1);
                break;
            case 3:
                s.SetUIActive(!0);
                h.SetUIActive(!0);
                break;
            case 5:
                s.SetUIActive(!0);
                break;
            case 4:
                r.SetUIActive(!0)
        }
    }
    Reset()
    {
        this.SPe?.Clear();
        this.SPe = void 0, super.Reset()
    }
    ResetRole()
    {
        var t = 2 === this.mOv;
        this.ConfigId && !t ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0); this.V5t?.PlayLevelSequenceByName("PlayerOut")) : (this.GetItem(5).SetUIActive(!1), t || this.V5t?.IsPlayingSequence("PlayerOut") || this.GetItem(1).SetAlpha(1));
        this.PlayerInternal = void 0;
        this.ConfigId = void 0;
        this.OnlineIndex = void 0;
        this.IsSelfSlot = !1;
        this.j5t = !1;
        this.fOv = void 0;
        this.GetItem(41).SetUIActive(!1);
        this.GetItem(24).SetUIActive(!1);
        this.SOv(t ? 2 : 0), SlotExtensionRegistry_1.SlotExtensionRegistry.InvokeRefresh(this.Extensions, (0, FormationDefine_1.CreateEmptySlotDisplayData)())
    }
    SetCanAddRole(t)
    {
        this.GetItem(3).SetUIActive(t);
        this.GetItem(4).SetUIActive(!t)
    }
    RefreshPrepareState(t)
    {
        if (void 0 !== t && this.fOv && (this.fOv = {
                ...this.fOv,
                PlayerUiState: t
            }), 2 !== this.mOv)
            if (this.fOv)
                if (this.fOv.IsRoleConflict && !this.fOv.ShouldSuppressByGameplay) this.GetItem(24).SetUIActive(!1);
        this.SOv(4);
        else
        {
            this.GetItem(24).SetUIActive(this.j5t);
            var i = this.fOv.PlayerUiState;
            if (void 0 === i) this.SOv(this.ConfigId ? 1 : 0);
            else switch (i)
            {
                case Protocol_1.Aki.Protocol.G5s.Proto_Selecting:
                    this.SOv(3);
                    this.M5M !== i && this.SPe.PlayLevelSequenceByName("Connecting");
                    this.M5M = i;
                    break;
                case Protocol_1.Aki.Protocol.G5s.CTs:
                    this.fOv.IsHost ? this.SOv(1) : (this.SOv(5); this.M5M !== i && this.SPe.PlayLevelSequenceByName("Match"); this.M5M = i);
                    break;
                default:
                    this.SOv(this.ConfigId ? 1 : 0);
                    this.M5M = Protocol_1.Aki.Protocol.G5s.Proto_Wait
            }
        }
        else this.SOv(this.ConfigId ? 1 : 0)
    }
    SetMatchState(t)
    {
        var i;
        2 === this.mOv === t || (i = t ? 2 : this.ConfigId ? 1 : 0, t || this.GetItem(41).SetUIActive(!!this.ConfigId); this.ConfigId && (t ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0); this.SPe?.StopSequenceByKey("LocationNotice", !1, !0); this.V5t?.PlayLevelSequenceByName("PlayerOut"); this.SPe?.PlayLevelSequenceByName("Matching")) : (this.V5t?.StopSequenceByKey("PlayerOut", !1, !1); this.SPe?.StopSequenceByKey("LocationNotice", !1, !0); this.SPe?.StopSequenceByKey("Matching", !1, !0); this.F5t?.IsPlayingSequence("PlayerIn") ? this.F5t?.ReplaySequenceByKey("PlayerIn") : this.F5t?.PlayLevelSequenceByName("PlayerIn"))); this.SOv(i), t) || this.RefreshPrepareState()
    }
    SetMatchTime(t)
    {
        this.GetText(23).SetText(TimeUtil_1.TimeUtil.GetTimeString(t))
    }
    RefreshThirdPartyItem(t)
    {
        var i, e, s;
        this.IsThirdPartyVisibleInternal ? (this.GetItem(28)?.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 110, "FormationRoleSlot-RefreshThirdPartyItem", ["onlineId", t]); s = void 0 !== t && "" !== t; i = this.GetText(30); e = this.GetTexture(29), i?.SetUIActive(!0), e?.SetUIActive(!0), s ? (i?.SetText(t); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartyWhiteLogoTexturePath("40"); this.SetTextureByPath(s, e)) : (LguiUtil_1.LguiUtil.SetLocalTextNew(i, "CrossNetworkPlayer_Name"); t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_PlatformPcPhoneWhite40"); this.SetTextureByPath(t, e))) : (this.GetItem(28)?.SetUIActive(!1); this.GetText(30)?.SetUIActive(!1); this.GetTexture(29)?.SetUIActive(!1))
    }
    yOv(t, i)
    {
        var e = this.GetItem(35);
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(t) ? i ? (e.SetUIActive(!1); this.j5t = this.Provider.ResolveSpecialTrialDeadState(t); this.GetItem(24).SetUIActive(this.j5t)) : e.SetUIActive(!0) : e.SetUIActive(!1)
    }
    GetPingSprite()
    {
        return this.GetSprite(14)
    }
    GetNameText()
    {
        return this.GetText(8)
    }
    GetLevelArtText()
    {
        return this.GetArtText(9)
    }
    GetRoleItemOwner()
    {
        return this.GetItem(5).GetOwner()
    }
    GetPanelRoleItemOwner()
    {
        return this.GetItem(42).GetOwner()
    }
    GetLikeItemOwner()
    {
        return this.GetItem(33)?.GetOwner()
    }
    GetTrialRoleItemOwner()
    {
        return this.GetItem(34)?.GetOwner()
    }
    GetChooseButtonRoot()
    {
        return this.GetButton(0)?.RootUIComp
    }
    GetSkillBranchToggleItemOwner()
    {
        return this.GetItem(40)?.GetOwner()
    }
}
exports.FormationRoleSlot = FormationRoleSlot;
//# sourceMappingURL=FormationRoleSlot.js.map
