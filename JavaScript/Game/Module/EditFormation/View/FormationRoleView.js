"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationRoleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    PlatformSdkManagerNew_1 = require("../../../../Launcher/Platform/PlatformSdk/PlatformSdkManagerNew"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    MiniElementItem_1 = require("../../Common/MiniElementItem"),
    RoleUtils_1 = require("../../RoleUi/RoleUtils"),
    RoleTrialLabelItem_1 = require("../../RoleUi/View/RoleTrialLabelItem"),
    TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController"),
    TowerCostItem_1 = require("../../TowerDetailUi/View/TowerCostItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    EditFormationDefine_1 = require("../EditFormationDefine"),
    RoleFormationLikeItem_1 = require("../RoleFormationLikeItem"),
    UiPanelFormationRoleDangoExtension_1 = require("../UiPanelFormationRoleDangoExtension"),
    UiPanelFormationRolePhantomExtension_1 = require("../UiPanelFormationRolePhantomExtension"),
    HEALTH_ID = 3;
class FormationRoleView extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.b5t = void 0, this.cC = 0, this.q5t = void 0, this.Mne = void 0, this.G5t = void 0, this.N5t = void 0, this.O5t = void 0, this.k5t = void 0, this.Nzs = void 0, this.PSc = void 0, this.VRc = void 0, this.SPe = void 0, this.F5t = void 0, this.V5t = void 0, this.G2e = void 0, this.H5t = !1, this.j5t = !1, this.ZDf = void 0, this.W5t = () => {
            this.b5t && this.b5t(this.cC)
        }, this.kzs = () => {
            this.Fzs()
        }, this.Cwc = e => {
            var i = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
                i = void 0 !== this.q5t && this.q5t <= 0 ? i : this.q5t;
            const t = this.Mne;
            e.has(i) && -1 !== e.get(i).findIndex(e => e === t) && this.DSc()
        }, this.cC = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.SpineSkeletonAnimationComponent],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UISprite],
            [14, UE.UISprite],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIText],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [31, UE.UIText],
            [30, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIText],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.W5t]
        ]
    }
    BindOnSelectRole(e) {
        this.b5t = e
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc)
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), await this.Vzs(), await this.xSc(), await this.eUf()
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.F5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.V5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(7).SetAlpha(0)
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0, this.Nzs = void 0, this.PSc = void 0
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var i;
        return this.Nzs && e[0].includes("FirstSelf") ? e.length < 2 || void 0 === (i = this.Nzs.GetGuideUiItemAndUiItemForShowEx(e)) ? void 0 : ("G" === e[1] && (i[1] = this.GetButton(0).RootUIComp), i) : this.PSc && e[0].includes("FirstDangoSlot") ? this.PSc.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
    Refresh(e, i, t, s, o, h, r, n = !0) {
        e && this.Mne !== e && (this.GetItem(5).SetUIActive(!0), this.V5t?.StopSequenceByKey("PlayerOut", !1, !1)), this.U5t(e, i, t, s, h, n), this.RefreshTowerCost(e), this.RefreshWeeklyRogueTag(), this.wyt(o, h), this.RefreshPlayStationItem(r), this.H5t = !1, this.K5t(!1), this.Fzs(), this.DSc(), this.GetItem(15).SetUIActive(!1), this.GetItem(2).SetUIActive(!1), this.GetItem(3).SetUIActive(!0)
    }
    RefreshPlayStationItem(e) {
        var i = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedShowThirdPartyId(),
            t = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon || ModelManager_1.ModelManager.GameModeModel.IsMulti;
        i && t ? (this.GetItem(28)?.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 27, "当前第三方信息", ["onlineId", e], ["playStationItem", this.GetItem(28)]), void 0 !== e && "" !== e ? (this.GetText(31)?.SetText(e), this.GetText(31)?.SetUIActive(!0), this.GetItem(30)?.SetUIActive(!1), this.GetItem(29)?.SetUIActive(!0)) : (this.GetText(31)?.SetUIActive(!1), this.GetItem(30)?.SetUIActive(!0), this.GetItem(29)?.SetUIActive(!1))) : (this.GetItem(28)?.SetUIActive(!1), this.GetText(31)?.SetUIActive(!1), this.GetItem(30)?.SetUIActive(!1), this.GetItem(29)?.SetUIActive(!1))
    }
    U5t(i, t, s, o, h, r) {
        this.Mne = i;
        var n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i),
            t = t ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t) : void 0;
        if (n) {
            var a = this.GetText(8),
                a = (a && ("" === o ? a.SetUIActive(!1) : (a.SetUIActive(!0), a.SetText(o))), n.ElementId);
            this.N5t || (o = this.GetItem(10)) && (this.N5t = new MiniElementItem_1.MiniElementItem(a, o, o.GetOwner())), this.N5t?.RefreshMiniElement(a);
            const l = this.GetItem(7),
                _ = this.GetSpine(6);
            l.SetAlpha(0);
            o = (t || n).FormationSpineAtlas, a = (t || n).FormationSpineSkeletonData;
            const M = t ? t.SpineParam : [0, 0, 1];
            this.SetSpineAssetByPath(o, a, _).then(() => {
                l.SetAlpha(1), _.SetAnimation(0, "idle", !0), l.SetAnchorOffsetX(M[0]), l.SetAnchorOffsetY(M[1]), l.SetUIItemScale(new UE.Vector(M[2], M[2], M[2]))
            });
            n = this.GetText(9), t = (n && LguiUtil_1.LguiUtil.SetLocalText(n, "LevelShow", s), this.GetItem(25).SetUIActive(!1), !ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon && ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i).IsTrialRole());
            let e = !0;
            (ModelManager_1.ModelManager.GameModeModel.IsMulti || ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon) && (e = h === ModelManager_1.ModelManager.CreatureModel.GetPlayerId()), this.j5t = !1, !e || t || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || (this.j5t = ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(i), this.j5t && (o = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)?.GetAttributeData())?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = o <= 0)), this.GetItem(24).SetUIActive(this.j5t), this.tUf(i), this.l9f(i, r)
        }
    }
    wyt(i, t) {
        var s = 0 < i;
        if (this.GetItem(12).SetUIActive(s), this.GetSprite(14).SetUIActive(!1), s) {
            let e = void 0;
            s = t === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), s = (e = s ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX, this.SPe.StopSequenceByKey("LocationNotice", !1, !0), s && this.q5t !== t && this.SPe.PlayLevelSequenceByName("LocationNotice"), StringUtils_1.StringUtils.Format(e, i.toString())), s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s), s = (this.SetSpriteByPath(s, this.GetSprite(13), !1), ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(t)?.PingState);
            this.RefreshPing(s)
        }
        this.G5t = i, this.q5t = t
    }
    Reset() {
        this.SPe?.Clear(), this.SPe = void 0, this.b5t = void 0, this.ResetRole()
    }
    GetPlayer() {
        return this.q5t
    }
    GetConfigId() {
        return this.Mne
    }
    GetOnlineIndex() {
        return this.G5t
    }
    ResetRole() {
        this.Mne ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !1), this.V5t?.PlayLevelSequenceByName("PlayerOut")) : this.GetItem(5).SetUIActive(!1), this.q5t = void 0, this.Mne = void 0, this.G5t = void 0, this.H5t = !1, this.K5t(!1), this.GetItem(12).SetUIActive(!1), this.GetSprite(14).SetUIActive(!1), this.GetItem(15).SetUIActive(!1), this.GetItem(2).SetUIActive(!1), this.GetItem(3).SetUIActive(!0), this.GetItem(1).SetUIActive(!0), this.DSc()
    }
    RefreshPing(e) {
        let i = void 0;
        switch (e) {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                i = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                i = "SP_SignalPoor"
        }
        var t, e = this.GetSprite(14);
        i ? (t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i), this.SetSpriteByPath(t, e, !1), e.SetUIActive(!0)) : e.SetUIActive(!1)
    }
    SetCanAddRole(e) {
        this.GetItem(3).SetUIActive(e), this.GetItem(4).SetUIActive(!e)
    }
    RefreshPrepareState() {
        var e = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon,
            i = this.GetItem(15),
            t = this.GetItem(17),
            s = this.GetItem(24);
        if (t.SetUIActive(!1), i.SetUIActive(!1), e)
            if (!ModelManager_1.ModelManager.EditBattleTeamModel.IsRoleConflict(this.q5t, this.Mne) || TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState()) {
                s.SetUIActive(this.j5t);
                e = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
                if (e) {
                    var o = e.qVn,
                        h = this.q5t ?? o;
                    switch (ModelManager_1.ModelManager.InstanceDungeonModel.GetPlayerUiState(h)) {
                        case Protocol_1.Aki.Protocol.G5s.Proto_Selecting:
                            i.SetUIActive(!0), this.GetItem(16).SetUIActive(!0), this.G2e !== Protocol_1.Aki.Protocol.G5s.Proto_Selecting && this.SPe.PlayLevelSequenceByName("Connecting"), this.G2e = Protocol_1.Aki.Protocol.G5s.Proto_Selecting;
                            break;
                        case Protocol_1.Aki.Protocol.G5s.CTs:
                            h !== o && (i.SetUIActive(!0), this.GetItem(16).SetUIActive(!1), this.G2e !== Protocol_1.Aki.Protocol.G5s.CTs && this.SPe.PlayLevelSequenceByName("Match"), this.G2e = Protocol_1.Aki.Protocol.G5s.CTs);
                            break;
                        default:
                            this.G2e = Protocol_1.Aki.Protocol.G5s.Proto_Wait
                    }
                }
            } else s.SetUIActive(!1), t.SetUIActive(!0)
    }
    SetMatchState(e) {
        this.H5t !== e && (this.H5t = e, this.Mne && (e ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !1), this.SPe?.StopSequenceByKey("LocationNotice", !1, !0), this.V5t?.PlayLevelSequenceByName("PlayerOut")) : (this.V5t?.StopSequenceByKey("PlayerOut", !1, !1), this.SPe?.StopSequenceByKey("LocationNotice", !1, !0), this.F5t?.IsPlayingSequence("PlayerIn") || this.F5t?.PlayLevelSequenceByName("PlayerIn"))), this.K5t(e))
    }
    K5t(e) {
        this.GetItem(2).SetUIActive(e), this.GetItem(3).SetUIActive(!e), this.GetButton(0).SetSelfInteractive(!e), e ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0), this.SPe?.PlayLevelSequenceByName("Matching")) : (this.SPe?.StopSequenceByKey("Matching", !1, !0), this.Mne && !this.F5t?.IsPlayingSequence("PlayerIn") && this.F5t?.PlayLevelSequenceByName("PlayerIn"))
    }
    SetMatchTime(e) {
        this.GetText(23).SetText(TimeUtil_1.TimeUtil.GetTimeString(e))
    }
    RefreshWeeklyRogueTag() {
        ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() && (this.GetItem(32).SetUIActive(ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(this.Mne)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "WeeklyRogueTag"))
    }
    RefreshTowerCost(e) {
        if (ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation()) {
            var i = ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(e, ModelManager_1.ModelManager.TowerModel.CurrentSelectDifficulties),
                t = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor)?.Cost;
            const s = i < t,
                o = ModelManager_1.ModelManager.TowerModel.GetFloorIncludeRole(e, ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor);
            e = s && !o;
            this.GetItem(18).SetUIActive(!0), this.O5t || (this.O5t = new TowerCostItem_1.TowerCostItem, this.O5t.CreateThenShowByActorAsync(this.GetItem(21).GetOwner()).finally(() => {
                this.O5t.SetUiActive(!s && !o)
            })), this.k5t || (this.k5t = new TowerCostItem_1.TowerCostItem, this.k5t.CreateThenShowByActorAsync(this.GetItem(22).GetOwner()).finally(() => {
                this.k5t.SetUiActive(!s || o)
            })), this.GetItem(19).SetUIActive(e), this.GetItem(20).SetUIActive(!e), this.O5t.SetUiActive(!s && !o), this.k5t.SetUiActive(!s || o), s || o ? o && this.k5t.Update(i) : (this.O5t.Update(i), this.k5t.Update(i - t))
        } else this.GetItem(18).SetUIActive(!1)
    }
    async xSc() {
        var e, i = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig;
        i && 33 === i.InstSubType && (i = this.GetItem(5), await (e = new UiPanelFormationRoleDangoExtension_1.UiPanelFormationRoleDangoExtension).CreateThenShowByActorAsync(i.GetOwner()), e.SetRelativeUiActive(!0), this.PSc = e, this.VRc = new RoleFormationLikeItem_1.RoleFormationLikeItem, await this.VRc.CreateThenShowByActorAsync(this.GetItem(34).GetOwner()), this.VRc.SetActive(!1))
    }
    DSc() {
        var e;
        this.PSc && (e = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), e = void 0 !== this.q5t && this.q5t <= 0 ? e : this.q5t, this.PSc.Refresh(this.cC, this.Mne ?? 0, e), ModelManager_1.ModelManager.DangoAbyssModel.CheckIsInMatch()) && (this.VRc?.SetActive(!0), this.VRc?.Refresh(e))
    }
    async Vzs() {
        var e, i;
        TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() && (e = this.GetItem(5), await (i = new UiPanelFormationRolePhantomExtension_1.UiPanelFormationRolePhantomExtension(this.RootItem)).CreateThenShowByActorAsync(e.GetOwner()), i.SetRelativeUiActive(!0), this.Nzs = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnShowPhantomInFormation))
    }
    Fzs() {
        var e, i, t;
        this.Nzs && (e = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), i = void 0 !== this.q5t && this.q5t <= 0 ? e : this.q5t, t = this.Mne, this.Nzs.PlayerId = i, this.Nzs.RoleCfgId = t, t = TowerDefenceController_1.TowerDefenseController.BuildTeamPhantomIconData(i, t), this.Nzs.SetIcon(t, TowerDefenceController_1.TowerDefenseController.CheckIsSelf(i)), this.Nzs.SetRedDotActive(e === i && !t))
    }
    async eUf() {
        this.ZDf = new RoleTrialLabelItem_1.RoleTrialLabelItem, await this.ZDf.CreateThenShowByActorAsync(this.GetItem(35).GetOwner()), this.ZDf.SetActive(!1)
    }
    tUf(e) {
        !RoleUtils_1.RoleUtils.IsTrialRole(e) || 0 === RoleUtils_1.RoleUtils.GetTrialRoleType(e) ? this.ZDf?.SetUiActive(!1) : (this.ZDf?.SetUiActive(!0), this.ZDf?.Refresh(e))
    }
    l9f(e, i) {
        var t = this.GetItem(36);
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(e) ? i ? (t.SetUIActive(!1), (i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(e, {
            ParamType: 0,
            OnlyMyRole: !0
        })) && i.EntityHandle && i.EntityHandle.Entity ? this.j5t = ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(e) : (i = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e)?.GetAttributeData())?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = i <= 0), this.GetItem(24).SetUIActive(this.j5t)) : t.SetUIActive(!0) : t.SetUIActive(!1)
    }
}
exports.FormationRoleView = FormationRoleView;
//# sourceMappingURL=FormationRoleView.js.map