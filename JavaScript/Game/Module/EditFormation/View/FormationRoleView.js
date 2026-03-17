"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationRoleView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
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
    FormationRoleDragStateItem_1 = require("./FormationRoleDragStateItem"),
    HEALTH_ID = 3;
class FormationRoleView extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.b5t = void 0, this.OnPointDown = void 0, this.OnGamePadDown = void 0, this.OnDragStart = void 0, this.OnDragMove = void 0, this.OnDragEnd = void 0, this.cC = 0, this.q5t = void 0, this.Mne = void 0, this.BIl = void 0, this.G5t = void 0, this.N5t = void 0, this.O5t = void 0, this.k5t = void 0, this.Nzs = void 0, this.PSc = void 0, this.VRc = void 0, this.SPe = void 0, this.P9g = void 0, this.A9g = void 0, this.F5t = void 0, this.V5t = void 0, this.G2e = void 0, this.H5t = !1, this.j5t = !1, this.UOf = void 0, this.XLg = void 0, this.W5t = () => {
            ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex || this.b5t && this.b5t(this.cC)
        }, this.x3_ = void 0, this._fe = !1, this.vlm = !1, this.JLg = 0, this.GFo = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-OnPointerUp"), ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex === this.cC && (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = 0, this._fe = !1, this.EndShowDragItem(), this.zLg())
        }, this.Ngo = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-OnPointerDown"), this.Mne && this.q5t === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5, "FormationRoleView-CanDragStart-false") : (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = this.cC, this._fe = !0, this.JLg = 0, this.OnPointDown?.(t, this.Mne ?? 0, this.BIl ?? 0, this.cC)))
        }, this.GamePadPress = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadPress"), this.Mne && this.q5t === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && (this._fe = !0, this.JLg = 0, this.OnGamePadDown?.(this.RootItem, this.Mne ?? 0, this.BIl ?? 0, this.cC))
        }, this.GamePadRelease = () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadRelease"), this.vlm ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePad-DragLogic") : (this.b5t && this.b5t(this.cC), this.GamePadUp())
        }, this.GamePadUp = t => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadUp"), this.Mne && (this._fe = !1, this.EndShowDragItem(), this.zLg(t))
        }, this.vKe = t => {
            t && this.vlm && this.OnDragMove?.(t)
        }, this.A1C = !1, this.D9g = !1, this.kzs = () => {
            this.Fzs()
        }, this.Cwc = t => {
            var i = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
                i = void 0 !== this.q5t && this.q5t <= 0 ? i : this.q5t;
            const e = this.Mne;
            t.has(i) && -1 !== t.get(i).findIndex(t => t === e) && this.DSc()
        }, this.rAt = (t, i) => {
            this.vlm && t && !Info_1.Info.IsInGamepad() && this.MouseCancelDrag()
        }, this.cC = t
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
            [36, UE.UIItem],
            [37, UE.UIDraggableComponent],
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.W5t]
        ]
    }
    BindOnSelectRole(t) {
        this.b5t = t
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    async OnBeforeStartAsync() {
        var t = [];
        t.push(super.OnBeforeStartAsync()), t.push(this.Vzs()), t.push(this.xSc()), t.push(this.xOf()), this.XLg = new FormationRoleDragStateItem_1.FormationRoleDragStateItem, t.push(this.XLg.CreateThenShowByActorAsync(this.GetItem(38).GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.F5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.V5t = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.P9g = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.A9g = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetItem(7).SetAlpha(0);
        var t = this.GetDraggable(37);
        t.OnPointerCancelCallBack.Bind(this.GFo), t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerDownCallBack.Bind(this.Ngo), t.OnPointerDragCallBack.Bind(this.vKe), this.x3_ = this.GetItem(5)
    }
    MouseCancelDrag() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-MouseCancelDrag"), this.Mne && (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = 0, this._fe = !1, this.EndShowDragItem(), this.zLg(!0))
    }
    OnTick(t) {
        this._fe && (this.JLg += t, this.JLg > EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME ? this.ZLg() : this.JLg > EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME && this.ewg())
    }
    ewg() {
        this.D9g && (this.P9g?.StopCurrentSequence(), this.A9g?.PlaySequencePurely("CircleOut"), this.D9g = !1), this.A1C || (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!1), this.A1C = !0), this.GetItem(40).SetUIActive(!1), this.XLg?.SetBarFill((this.JLg - EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME) / (EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME - EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME))
    }
    EndShowDragItem() {
        this.D9g && (this.P9g?.StopCurrentSequence(), this.A9g?.PlaySequencePurely("CircleOut"), this.D9g = !1), this.A1C && (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!0), this.A1C = !1), this.GetItem(40).SetUIActive(!1), this.XLg?.SetBarFill(0)
    }
    ZLg() {
        this.vlm || (this.vlm = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-StartMove"), this.EndShowDragItem(), this.OnDragStart?.(), this.x3_.SetUIActive(!1), this.GetItem(1).SetUIActive(!0), this.GetItem(1).SetAlpha(1), this.GetItem(3).SetUIActive(!1))
    }
    zLg(t) {
        this.Mne && this.vlm && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-StopMove"), this.vlm = !1, this.x3_.SetUIActive(!0), this.GetItem(1).SetAlpha(0), this.GetItem(3).SetUIActive(!0), this.OnDragEnd?.(t))
    }
    ShowOtherItemUpState() {
        (ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.q5t ? (this.D9g || this.vlm || (this.P9g?.PlaySequencePurely("CircleIn"), this.D9g = !0), this.GetItem(40)) : this.GetItem(39)).SetUIActive(!0)
    }
    RefreshLockItemState(t) {
        t ? (t = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), ((this.Mne ?? 0) <= 0 || t !== this.q5t) && (this.GetItem(39).SetUIActive(!0), this.GetItem(3).SetUIActive(!1))) : (this.GetItem(39).SetUIActive(!1), this.GetItem(3).SetUIActive(!0))
    }
    GetPlayerId() {
        return this.q5t ?? 0
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0, this.Nzs = void 0, this.PSc = void 0
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i;
        return this.Nzs && t[0].includes("FirstSelf") ? t.length < 2 || void 0 === (i = this.Nzs.GetGuideUiItemAndUiItemForShowEx(t)) ? void 0 : ("G" === t[1] && (i[1] = this.GetButton(0).RootUIComp), i) : this.PSc && t[0].includes("FirstDangoSlot") ? this.PSc.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
    Refresh(t, i, e, s, o, h, r, n = !0) {
        t && this.Mne !== t && (this.GetItem(5).SetUIActive(!0), this.V5t?.StopSequenceByKey("PlayerOut", !1, !1)), this.U5t(t, i, e, s, h, n), this.RefreshTowerCost(t), this.RefreshWeeklyRogueTag(), this.wyt(o, h), this.RefreshPlayStationItem(r), this.H5t = !1, this.K5t(!1), this.Fzs(), this.DSc(), this.GetItem(15).SetUIActive(!1), this.GetItem(2).SetUIActive(!1), this.GetItem(3).SetUIActive(!0)
    }
    RefreshPlayStationItem(t) {
        var i = PlatformSdkManagerNew_1.PlatformSdkManagerNew.GetPlatformSdk()?.NeedShowThirdPartyId(),
            e = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon || ModelManager_1.ModelManager.GameModeModel.IsMulti;
        i && e ? (this.GetItem(28)?.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 27, "当前第三方信息", ["onlineId", t], ["playStationItem", this.GetItem(28)]), void 0 !== t && "" !== t ? (this.GetText(31)?.SetText(t), this.GetText(31)?.SetUIActive(!0), this.GetItem(30)?.SetUIActive(!1), this.GetItem(29)?.SetUIActive(!0)) : (this.GetText(31)?.SetUIActive(!1), this.GetItem(30)?.SetUIActive(!0), this.GetItem(29)?.SetUIActive(!1))) : (this.GetItem(28)?.SetUIActive(!1), this.GetText(31)?.SetUIActive(!1), this.GetItem(30)?.SetUIActive(!1), this.GetItem(29)?.SetUIActive(!1))
    }
    U5t(i, e, s, o, h, r) {
        this.Mne = i, this.BIl = e;
        var n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i),
            e = e ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e) : void 0;
        if (n) {
            var a = this.GetText(8),
                a = (a && ("" === o ? a.SetUIActive(!1) : (a.SetUIActive(!0), a.SetText(o))), n.ElementId);
            this.N5t || (o = this.GetItem(10)) && (this.N5t = new MiniElementItem_1.MiniElementItem(a, o, o.GetOwner())), this.N5t?.RefreshMiniElement(a);
            const l = this.GetItem(7),
                _ = this.GetSpine(6);
            l.SetAlpha(0);
            o = (e || n).FormationSpineAtlas, a = (e || n).FormationSpineSkeletonData;
            const d = e ? e.SpineParam : [0, 0, 1];
            this.SetSpineAssetByPath(o, a, _).then(() => {
                l.SetAlpha(1), _.SetAnimation(0, "idle", !0), l.SetAnchorOffsetX(d[0]), l.SetAnchorOffsetY(d[1]), l.SetUIItemScale(new UE.Vector(d[2], d[2], d[2]))
            });
            n = this.GetText(9), e = (n && LguiUtil_1.LguiUtil.SetLocalText(n, "LevelShow", s), this.GetItem(25).SetUIActive(!1), !ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon && ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i).IsTrialRole());
            let t = !0;
            (ModelManager_1.ModelManager.GameModeModel.IsMulti || ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon) && (t = h === ModelManager_1.ModelManager.CreatureModel.GetPlayerId()), this.j5t = !1, !t || e || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || (this.j5t = ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(i), this.j5t && (o = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i)?.GetAttributeData())?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = o <= 0)), this.GetItem(24).SetUIActive(this.j5t), this.BOf(i), this.pZf(i, r)
        }
    }
    wyt(i, e) {
        var s = 0 < i;
        if (this.GetItem(12).SetUIActive(s), this.GetSprite(14).SetUIActive(!1), s) {
            let t = void 0;
            s = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), s = (t = s ? EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX, this.SPe.StopSequenceByKey("LocationNotice", !1, !0), s && this.q5t !== e && this.SPe.PlayLevelSequenceByName("LocationNotice"), StringUtils_1.StringUtils.Format(t, i.toString())), s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s), s = (this.SetSpriteByPath(s, this.GetSprite(13), !1), ModelManager_1.ModelManager.OnlineModel.GetCurrentTeamListById(e)?.PingState);
            this.RefreshPing(s)
        }
        this.G5t = i, this.q5t = e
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
    RefreshPing(t) {
        let i = void 0;
        switch (t) {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                i = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                i = "SP_SignalPoor"
        }
        var e, t = this.GetSprite(14);
        i ? (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i), this.SetSpriteByPath(e, t, !1), t.SetUIActive(!0)) : t.SetUIActive(!1)
    }
    SetCanAddRole(t) {
        this.GetItem(3).SetUIActive(t), this.GetItem(4).SetUIActive(!t)
    }
    RefreshPrepareState() {
        var t = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon,
            i = this.GetItem(15),
            e = this.GetItem(17),
            s = this.GetItem(24);
        if (e.SetUIActive(!1), i.SetUIActive(!1), t)
            if (!ModelManager_1.ModelManager.EditBattleTeamModel.IsRoleConflict(this.q5t, this.Mne) || TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState()) {
                s.SetUIActive(this.j5t);
                t = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
                if (t) {
                    var o = t.qVn,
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
            } else s.SetUIActive(!1), e.SetUIActive(!0)
    }
    SetMatchState(t) {
        this.H5t !== t && (this.H5t = t, this.Mne && (t ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !1), this.SPe?.StopSequenceByKey("LocationNotice", !1, !0), this.V5t?.PlayLevelSequenceByName("PlayerOut")) : (this.V5t?.StopSequenceByKey("PlayerOut", !1, !1), this.SPe?.StopSequenceByKey("LocationNotice", !1, !0), this.F5t?.IsPlayingSequence("PlayerIn") || this.F5t?.PlayLevelSequenceByName("PlayerIn"))), this.K5t(t))
    }
    K5t(t) {
        this.GetItem(2).SetUIActive(t), this.GetItem(3).SetUIActive(!t), this.GetButton(0).SetSelfInteractive(!t), t ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0), this.SPe?.PlayLevelSequenceByName("Matching")) : (this.SPe?.StopSequenceByKey("Matching", !1, !0), this.Mne && !this.F5t?.IsPlayingSequence("PlayerIn") && this.F5t?.PlayLevelSequenceByName("PlayerIn"))
    }
    SetMatchTime(t) {
        this.GetText(23).SetText(TimeUtil_1.TimeUtil.GetTimeString(t))
    }
    RefreshWeeklyRogueTag() {
        ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() && (this.GetItem(32).SetUIActive(ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(this.Mne)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "WeeklyRogueTag"))
    }
    RefreshTowerCost(t) {
        if (ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation()) {
            var i = ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(t, ModelManager_1.ModelManager.TowerModel.CurrentSelectDifficulties),
                e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor)?.Cost;
            const s = i < e,
                o = ModelManager_1.ModelManager.TowerModel.GetFloorIncludeRole(t, ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor);
            t = s && !o;
            this.GetItem(18).SetUIActive(!0), this.O5t || (this.O5t = new TowerCostItem_1.TowerCostItem, this.O5t.CreateThenShowByActorAsync(this.GetItem(21).GetOwner()).finally(() => {
                this.O5t.SetUiActive(!s && !o)
            })), this.k5t || (this.k5t = new TowerCostItem_1.TowerCostItem, this.k5t.CreateThenShowByActorAsync(this.GetItem(22).GetOwner()).finally(() => {
                this.k5t.SetUiActive(!s || o)
            })), this.GetItem(19).SetUIActive(t), this.GetItem(20).SetUIActive(!t), this.O5t.SetUiActive(!s && !o), this.k5t.SetUiActive(!s || o), s || o ? o && this.k5t.Update(i) : (this.O5t.Update(i), this.k5t.Update(i - e))
        } else this.GetItem(18).SetUIActive(!1)
    }
    async xSc() {
        var t, i = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig;
        i && 33 === i.InstSubType && (i = this.GetItem(5), await (t = new UiPanelFormationRoleDangoExtension_1.UiPanelFormationRoleDangoExtension).CreateThenShowByActorAsync(i.GetOwner()), t.SetRelativeUiActive(!0), this.PSc = t, this.VRc = new RoleFormationLikeItem_1.RoleFormationLikeItem, await this.VRc.CreateThenShowByActorAsync(this.GetItem(34).GetOwner()), this.VRc.SetActive(!1))
    }
    DSc() {
        var t;
        this.PSc && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), t = void 0 !== this.q5t && this.q5t <= 0 ? t : this.q5t, this.PSc.Refresh(this.cC, this.Mne ?? 0, t), ModelManager_1.ModelManager.DangoAbyssModel.CheckIsInMatch()) && (this.VRc?.SetActive(!0), this.VRc?.Refresh(t))
    }
    async Vzs() {
        var t, i;
        TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() && (t = this.GetItem(5), await (i = new UiPanelFormationRolePhantomExtension_1.UiPanelFormationRolePhantomExtension(this.RootItem)).CreateThenShowByActorAsync(t.GetOwner()), i.SetRelativeUiActive(!0), this.Nzs = i, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnShowPhantomInFormation))
    }
    Fzs() {
        var t, i, e;
        this.Nzs && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), i = void 0 !== this.q5t && this.q5t <= 0 ? t : this.q5t, e = this.Mne, this.Nzs.PlayerId = i, this.Nzs.RoleCfgId = e, e = TowerDefenceController_1.TowerDefenseController.BuildTeamPhantomIconData(i, e), this.Nzs.SetIcon(e, TowerDefenceController_1.TowerDefenseController.CheckIsSelf(i)), this.Nzs.SetRedDotActive(t === i && !e))
    }
    async xOf() {
        this.UOf = new RoleTrialLabelItem_1.RoleTrialLabelItem, await this.UOf.CreateThenShowByActorAsync(this.GetItem(35).GetOwner()), this.UOf.SetActive(!1)
    }
    BOf(t) {
        !RoleUtils_1.RoleUtils.IsTrialRole(t) || 0 === RoleUtils_1.RoleUtils.GetTrialRoleType(t) ? this.UOf?.SetUiActive(!1) : (this.UOf?.SetUiActive(!0), this.UOf?.Refresh(t))
    }
    pZf(t, i) {
        var e = this.GetItem(36);
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(t) ? i ? (e.SetUIActive(!1), (i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(t, {
            ParamType: 0,
            OnlyMyRole: !0
        })) && i.EntityHandle && i.EntityHandle.Entity ? this.j5t = ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(t) : (i = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)?.GetAttributeData())?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = i <= 0), this.GetItem(24).SetUIActive(this.j5t)) : e.SetUIActive(!0) : e.SetUIActive(!1)
    }
}
exports.FormationRoleView = FormationRoleView;
//# sourceMappingURL=FormationRoleView.js.map