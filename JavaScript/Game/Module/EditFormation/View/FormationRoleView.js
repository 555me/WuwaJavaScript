"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationRoleView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    MiniElementItem_1 = require("../../Common/MiniElementItem"),
    RoleUtils_1 = require("../../RoleUi/RoleUtils"),
    RoleTrialLabelItem_1 = require("../../RoleUi/View/RoleTrialLabelItem"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController"),
    TowerCostItem_1 = require("../../TowerDetailUi/View/TowerCostItem"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    EditFormationDefine_1 = require("../EditFormationDefine"),
    RoleFormationLikeItem_1 = require("../RoleFormationLikeItem"),
    UiPanelFormationRoleDangoExtension_1 = require("../UiPanelFormationRoleDangoExtension"),
    UiPanelFormationRolePhantomExtension_1 = require("../UiPanelFormationRolePhantomExtension"),
    FormationRoleDragStateItem_1 = require("./FormationRoleDragStateItem"),
    FormationSkillBranchItem_1 = require("./FormationSkillBranchItem"),
    HEALTH_ID = 3;
class FormationRoleView extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.b5t = void 0, this.OnPointDown = void 0, this.OnGamePadDown = void 0, this.OnDragStart =
            void 0, this.OnDragMove = void 0, this.OnDragEnd = void 0, this.cC = 0, this.q5t = void 0, this
            .Mne = void 0, this.BIl = void 0, this.G5t = void 0, this.N5t = void 0, this.O5t = void 0, this
            .k5t = void 0, this.Nzs = void 0, this.PSc = void 0, this.VRc = void 0, this.SPe = void 0, this
            .oHg = void 0, this.nHg = void 0, this.F5t = void 0, this.V5t = void 0, this.G2e = void 0, this
            .H5t = !1, this.IsDragDisabled = !1, this.j5t = !1, this.UOf = void 0, this.NLg = void 0, this.eBC =
            void 0, this.W5t = () => {
                ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex || this.b5t && this
                    .b5t(this.cC)
            }, this.x3_ = void 0, this._fe = !1, this.vlm = !1, this.HLg = 0, this.GFo = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-OnPointerUp"),
                    ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex === this.cC && (
                        ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = 0, this
                        ._fe = !1, this.EndShowDragItem(), this.jLg())
            }, this.Ngo = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-OnPointerDown"),
                    this.Mne && this.q5t === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && !this
                    .IsDragDisabled && (ControllerHolder_1.ControllerHolder.FormationDragController
                        .DraggingIndex ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 5,
                            "FormationRoleView-CanDragStart-false") : (ControllerHolder_1.ControllerHolder
                            .FormationDragController.DraggingIndex = this.cC, this._fe = !0, this.HLg = 0, this
                            .OnPointDown?.(i, this.Mne ?? 0, this.BIl ?? 0, this.cC)))
            }, this.GamePadPress = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadPress"),
                    this.Mne && this.q5t === ModelManager_1.ModelManager.PlayerInfoModel.GetId() && !this
                    .IsDragDisabled && (this._fe = !0, this.HLg = 0, this.OnGamePadDown?.(this.RootItem, this
                        .Mne ?? 0, this.BIl ?? 0, this.cC))
            }, this.GamePadRelease = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadRelease"),
                    this.vlm ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                        "FormationRoleView-GamePad-DragLogic") : (this.b5t && this.b5t(this.cC), this
                    .GamePadUp())
            }, this.GamePadUp = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-GamePadUp"), this
                    .Mne && (this._fe = !1, this.EndShowDragItem(), this.jLg(i))
            }, this.vKe = i => {
                i && this.vlm && this.OnDragMove?.(i)
            }, this.scC = !1, this.sHg = !1, this.kzs = () => {
                this.Fzs()
            }, this.Cwc = i => {
                var t = ModelManager_1.ModelManager.PlayerInfoModel.GetId(),
                    t = void 0 !== this.q5t && this.q5t <= 0 ? t : this.q5t;
                const e = this.Mne;
                i.has(t) && -1 !== i.get(t)
                    .findIndex(i => i === e) && this.DSc()
            }, this.rAt = (i, t) => {
                this.vlm && i && !Info_1.Info.IsInGamepad() && this.MouseCancelDrag()
            }, this.GEp = i => {
                i === this.Mne && this.C9f(this.Mne ?? 0, this.q5t ?? ModelManager_1.ModelManager
                    .PlayerInfoModel.GetId())
            }, this.tBC = i => {
                var t = ModelManager_1.ModelManager.InstanceDungeonModel;
                if (t.GetMatchTeamInfo()) {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
                    if (t.GetPrewarPlayerReadyState(e)) return Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                            "InstanceDungeon", 95, "[玩法技能分支] [匹配] 玩家准备状态为true，不能切换技能形态", ["position", this
                                .cC
                            ], ["playerId", e]), ScrollingTipsController_1.ScrollingTipsController
                        .ShowTipsByTextId("ErrorCode_700039_Text"), t = ModelManager_1.ModelManager
                        .RoleModel.GetRoleBranchIndexById(this.Mne, i), void this.eBC?.SetActiveBranchIndex(
                            0 === t ? 1 : 0)
                }
                e = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.Mne, i);
                ModelManager_1.ModelManager.RoleModel.IsInGamePlayRoleEdit ? ControllerHolder_1.ControllerHolder
                    .RoleController.ModifyRoleSkillBranchInCurrentGamePlay(this.Mne, e) : ControllerHolder_1
                    .ControllerHolder.RoleController.RequestRoleSkillBranchModify(this.Mne, e)
            }, this.iBC = i => {
                i = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIdByIndex(this.Mne, i), i =
                    ConfigManager_1.ConfigManager.RoleConfig.GetSkillBranchConfigById(i);
                return i ? i.Icon : ""
            }, this.cC = i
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
            [9, UE.UIArtText],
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
            [29, UE.UITexture],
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
            [40, UE.UIItem],
            [41, UE.UIItem],
            [42, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.W5t]
        ]
    }
    BindOnSelectRole(i) {
        this.b5t = i
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.GEp)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged, this.kzs),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshFormationDango, this.Cwc),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchInGamePlayChanged, this.GEp)
    }
    async OnBeforeStartAsync() {
        var i = [];
        i.push(super.OnBeforeStartAsync()), i.push(this.Vzs()), i.push(this.xSc()), i.push(this.xOf()), this
            .NLg = new FormationRoleDragStateItem_1.FormationRoleDragStateItem, i.push(this.NLg
                .CreateThenShowByActorAsync(this.GetItem(38)
                    .GetOwner())), this.eBC = new FormationSkillBranchItem_1.FormationSkillBranchItem, this.eBC
            .SwitchBranchHandler = this.tBC, i.push(this.eBC?.CreateThenShowByActorAsync(this.GetItem(41)
                .GetOwner())), await Promise.all(i), this.eBC?.SetUiActive(!1)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.F5t =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.V5t = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.oHg = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.nHg = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .GetItem(7)
            .SetAlpha(0);
        var i = this.GetDraggable(37);
        i.OnPointerCancelCallBack.Bind(this.GFo), i.OnPointerUpCallBack.Bind(this.GFo), i.OnPointerDownCallBack
            .Bind(this.Ngo), i.OnPointerDragCallBack.Bind(this.vKe), this.x3_ = this.GetItem(5)
    }
    MouseCancelDrag() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "FormationRoleView-MouseCancelDrag"), this
            .Mne && (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = 0, this._fe = !
                1, this.EndShowDragItem(), this.jLg(!0))
    }
    OnTick(i) {
        this._fe && (this.HLg += i, this.HLg > EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME ? this
        .$Lg() : this.HLg > EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME && this.WLg())
    }
    WLg() {
        this.sHg && (this.oHg?.StopCurrentSequence(), this.nHg?.PlaySequencePurely("CircleOut"), this.sHg = !1),
            this.scC || (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!1), this
                .scC = !0), this.GetItem(40)
            .SetUIActive(!1), this.NLg?.SetBarFill((this.HLg - EditFormationDefine_1
                .FORMATION_DRAG_START_SHOW_TIME) / (EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME -
                EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME))
    }
    EndShowDragItem() {
        this.sHg && (this.oHg?.StopCurrentSequence(), this.nHg?.PlaySequencePurely("CircleOut"), this.sHg = !1),
            this.scC && (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!0), this
                .scC = !1), this.GetItem(40)
            .SetUIActive(!1), this.NLg?.SetBarFill(0)
    }
    $Lg() {
        this.vlm || (this.vlm = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                "FormationRoleView-StartMove"), this.eBC?.SetUiActive(!1), this.EndShowDragItem(), this
            .OnDragStart?.(), this.x3_.SetUIActive(!1), this.GetItem(42)
            .SetUIActive(!1), this.GetItem(1)
            .SetUIActive(!0), this.GetItem(1)
            .SetAlpha(1), this.GetItem(3)
            .SetUIActive(!1))
    }
    jLg(i) {
        this.Mne && this.vlm && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                "FormationRoleView-StopMove"), this.vlm = !1, this.x3_.SetUIActive(!0), this.GetItem(42)
            .SetUIActive(!0), this.GetItem(1)
            .SetAlpha(0), this.GetItem(3)
            .SetUIActive(!0), this.C9f(this.Mne, this.q5t ?? ModelManager_1.ModelManager.PlayerInfoModel
                .GetId()), this.OnDragEnd?.(i))
    }
    ShowOtherItemUpState() {
        (ModelManager_1.ModelManager.PlayerInfoModel.GetId() === this.q5t ? (this.sHg || this.vlm || (this.oHg
            ?.PlaySequencePurely("CircleIn"), this.sHg = !0), this.GetItem(40)) : this.GetItem(39))
        .SetUIActive(!0)
    }
    RefreshLockItemState(i) {
        i ? (i = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), ((this.Mne ?? 0) <= 0 || i !== this
            .q5t) && (this.GetItem(39)
                .SetUIActive(!0), this.GetItem(3)
                .SetUIActive(!1))) : (this.GetItem(39)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0))
    }
    GetPlayerId() {
        return this.q5t ?? 0
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0, this.Nzs = void 0, this.PSc = void 0
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t;
        return this.Nzs && i[0].includes("FirstSelf") ? i.length < 2 || void 0 === (t = this.Nzs
                .GetGuideUiItemAndUiItemForShowEx(i)) ? void 0 : ("G" === i[1] && (t[1] = this.GetButton(0)
                .RootUIComp), t) : this.PSc && i[0].includes("FirstDangoSlot") ? this.PSc
            .GetGuideUiItemAndUiItemForShowEx(i) : void 0
    }
    Refresh(i, t, e, s, o, h, r, n = !0) {
        i && this.Mne !== i && (this.GetItem(5)
                .SetUIActive(!0), this.V5t?.StopSequenceByKey("PlayerOut", !1, !1)), this.GetItem(42)
            .SetUIActive(0 < i), this.U5t(i, t, e, s, h, n), this.RefreshTowerCost(i), this
            .RefreshWeeklyRogueTag(), this.wyt(o, h), this.RefreshThirdPartyItem(r), this.H5t = !1, this.K5t(!
            1), this.Fzs(), this.DSc(), this.GetItem(15)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0)
    }
    RefreshThirdPartyItem(i) {
        var t = ControllerHolder_1.ControllerHolder.KuroSdkController.NeedShowThirdPartyId(),
            e = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon || ModelManager_1
            .ModelManager.GameModeModel.IsMulti;
        t && e ? (this.GetItem(28)
            ?.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 27, "当前第三方信息", [
                "onlineId", i
            ], ["thirdPartyItem", this.GetItem(28)]), void 0 !== i && "" !== i ? (this.GetText(31)
                ?.SetText(i), this.GetText(31)
                ?.SetUIActive(!0), this.GetItem(30)
                ?.SetUIActive(!1), this.GetTexture(29)
                ?.SetUIActive(!0), t = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetThirdPartyLogoTexturePath("40"), this.SetTextureByPath(t, this.GetTexture(29)), e =
                ConfigManager_1.ConfigManager.UiResourceConfig.GetThirdPartyTextColor(0), this.GetText(31)
                ?.SetColor(UE.Color.FromHex(e))) : (this.GetText(31)
                ?.SetUIActive(!1), this.GetItem(30)
                ?.SetUIActive(!0), this.GetTexture(29)
                ?.SetUIActive(!1))) : (this.GetItem(28)
            ?.SetUIActive(!1), this.GetText(31)
            ?.SetUIActive(!1), this.GetItem(30)
            ?.SetUIActive(!1), this.GetTexture(29)
            ?.SetUIActive(!1))
    }
    U5t(t, e, s, o, h, r) {
        this.Mne = t, this.BIl = e;
        var n = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t),
            e = e ? ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(e) : void 0;
        if (n) {
            var a = this.GetText(8),
                a = (a && ("" === o ? a.SetUIActive(!1) : (a.SetUIActive(!0), a.SetText(o))), n.ElementId);
            this.N5t || (o = this.GetItem(10)) && (this.N5t = new MiniElementItem_1.MiniElementItem(a, o, o
                .GetOwner())), this.N5t?.RefreshMiniElement(a);
            const l = this.GetItem(7),
                _ = this.GetSpine(6);
            l.SetAlpha(0);
            o = (e || n)
                .FormationSpineAtlas, a = (e || n)
                .FormationSpineSkeletonData;
            const d = e ? e.SpineParam : [0, 0, 1];
            this.SetSpineAssetByPath(o, a, _)
                .then(() => {
                    l.SetAlpha(1), _.SetAnimation(0, "idle", !0), l.SetAnchorOffsetX(d[0]), l
                        .SetAnchorOffsetY(d[1]), l.SetUIItemScale(new UE.Vector(d[2], d[2], d[2]))
                });
            n = this.GetArtText(9), e = (n && n.SetText(s.toString()), this.GetItem(25)
                .SetUIActive(!1), !ModelManager_1.ModelManager.GameModeModel.IsMulti && !ModelManager_1
                .ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon && ModelManager_1.ModelManager
                .RoleModel.GetRoleDataById(t)
                .IsTrialRole());
            let i = !0;
            (ModelManager_1.ModelManager.GameModeModel.IsMulti || ModelManager_1.ModelManager
                .EditBattleTeamModel.IsMultiInstanceDungeon) && (i = h === ModelManager_1.ModelManager
                .CreatureModel.GetPlayerId()), this.j5t = !1, !i || e || ModelManager_1.ModelManager.TowerModel
                .IsOpenFloorFormation() || ControllerHolder_1.ControllerHolder.LordGymController
                .IsInLordGymDungeon() || (this.j5t = ModelManager_1.ModelManager.EditFormationModel.IsRoleDead(
                    t), this.j5t && (o = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t)
                        ?.GetAttributeData())
                    ?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = o <= 0)), this.GetItem(24)
                .SetUIActive(this.j5t), this.BOf(t), this.pZf(t, r), this.C9f(t, h)
        }
    }
    wyt(t, e) {
        var s = 0 < t;
        if (this.GetItem(12)
            .SetUIActive(s), this.GetSprite(14)
            .SetUIActive(!1), s) {
            let i = void 0;
            s = e === ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), s = (i = s ?
                EditFormationDefine_1.SELF_ONLINE_INDEX : EditFormationDefine_1.OTHER_ONLINE_INDEX, this.SPe
                .StopSequenceByKey("LocationNotice", !1, !0), s && this.q5t !== e && this.SPe
                .PlayLevelSequenceByName("LocationNotice"), StringUtils_1.StringUtils.Format(i, t
                .toString())), s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(s), s = (
                this.SetSpriteByPath(s, this.GetSprite(13), !1), ModelManager_1.ModelManager.OnlineModel
                .GetCurrentTeamListById(e)
                ?.PingState);
            this.RefreshPing(s)
        }
        this.G5t = t, this.q5t = e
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
        this.Mne ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0), this.V5t?.PlayLevelSequenceByName(
                "PlayerOut")) : this.GetItem(5)
            .SetUIActive(!1), this.q5t = void 0, this.Mne = void 0, this.G5t = void 0, this.H5t = !1, this.K5t(!
                1), this.GetItem(12)
            .SetUIActive(!1), this.GetSprite(14)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0), this.GetItem(1)
            .SetUIActive(!0), this.GetItem(42)
            .SetUIActive(!1), this.DSc()
    }
    RefreshPing(i) {
        let t = void 0;
        switch (i) {
            case Protocol_1.Aki.Protocol.r7s.Proto_UNKNOWN:
                t = "SP_SignalUnknown";
                break;
            case Protocol_1.Aki.Protocol.r7s.Proto_POOR:
                t = "SP_SignalPoor"
        }
        var e, i = this.GetSprite(14);
        t ? (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t), this.SetSpriteByPath(e, i, !
            1), i.SetUIActive(!0)) : i.SetUIActive(!1)
    }
    SetCanAddRole(i) {
        this.GetItem(3)
            .SetUIActive(i), this.GetItem(4)
            .SetUIActive(!i)
    }
    RefreshPrepareState() {
        var i = ModelManager_1.ModelManager.EditBattleTeamModel.IsMultiInstanceDungeon,
            t = this.GetItem(15),
            e = this.GetItem(17),
            s = this.GetItem(24);
        if (e.SetUIActive(!1), t.SetUIActive(!1), i)
            if (!ModelManager_1.ModelManager.EditBattleTeamModel.IsRoleConflict(this.q5t, this.Mne) ||
                TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || ModelManager_1.ModelManager
                .DangoAbyssModel.CheckInAbyssEditFormationState() || ModelManager_1.ModelManager.MultiMotorModel
                .CheckInMultiMotorEditFormationState()) {
                s.SetUIActive(this.j5t);
                i = ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo();
                if (i) {
                    var o = i.qVn,
                        h = this.q5t ?? o;
                    switch (ModelManager_1.ModelManager.InstanceDungeonModel.GetPlayerUiState(h)) {
                        case Protocol_1.Aki.Protocol.G5s.Proto_Selecting:
                            t.SetUIActive(!0), this.GetItem(16)
                                .SetUIActive(!0), this.G2e !== Protocol_1.Aki.Protocol.G5s.Proto_Selecting &&
                                this.SPe.PlayLevelSequenceByName("Connecting"), this.G2e = Protocol_1.Aki
                                .Protocol.G5s.Proto_Selecting;
                            break;
                        case Protocol_1.Aki.Protocol.G5s.CTs:
                            h !== o && (t.SetUIActive(!0), this.GetItem(16)
                                .SetUIActive(!1), this.G2e !== Protocol_1.Aki.Protocol.G5s.CTs && this.SPe
                                .PlayLevelSequenceByName("Match"), this.G2e = Protocol_1.Aki.Protocol.G5s
                                .CTs);
                            break;
                        default:
                            this.G2e = Protocol_1.Aki.Protocol.G5s.Proto_Wait
                    }
                }
            } else s.SetUIActive(!1), e.SetUIActive(!0)
    }
    SetMatchState(i) {
        this.H5t !== i && (this.H5t = i, this.Mne && (i ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0), this
            .SPe?.StopSequenceByKey("LocationNotice", !1, !0), this.V5t?.PlayLevelSequenceByName(
                "PlayerOut")) : (this.V5t?.StopSequenceByKey("PlayerOut", !1, !1), this.SPe
            ?.StopSequenceByKey("LocationNotice", !1, !0), this.F5t?.IsPlayingSequence("PlayerIn") ?
            this.F5t?.ReplaySequenceByKey("PlayerIn") : this.F5t?.PlayLevelSequenceByName(
                "PlayerIn"))), this.K5t(i))
    }
    K5t(i) {
        this.GetItem(2)
            .SetUIActive(i), this.GetItem(3)
            .SetUIActive(!i), this.GetButton(0)
            .SetSelfInteractive(!i), i ? (this.F5t?.StopSequenceByKey("PlayerIn", !1, !0), this.SPe
                ?.PlayLevelSequenceByName("Matching")) : (this.SPe?.StopSequenceByKey("Matching", !1, !0), this
                .Mne && (this.F5t?.IsPlayingSequence("PlayerIn") ? this.F5t?.ReplaySequenceByKey("PlayerIn") :
                    this.F5t?.PlayLevelSequenceByName("PlayerIn")))
    }
    SetMatchTime(i) {
        this.GetText(23)
            .SetText(TimeUtil_1.TimeUtil.GetTimeString(i))
    }
    RefreshWeeklyRogueTag() {
        ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() && (this.GetItem(32)
            .SetUIActive(ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(this.Mne)),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(33), "WeeklyRogueTag"))
    }
    RefreshTowerCost(i) {
        if (ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation()) {
            var t = ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(i, ModelManager_1.ModelManager
                    .TowerModel.CurrentSelectDifficulties),
                e = ConfigManager_1.ConfigManager.TowerClimbConfig.GetTowerInfo(ModelManager_1.ModelManager
                    .TowerModel.CurrentSelectFloor)
                ?.Cost;
            const s = t < e,
                o = ModelManager_1.ModelManager.TowerModel.GetFloorIncludeRole(i, ModelManager_1.ModelManager
                    .TowerModel.CurrentSelectFloor);
            i = s && !o;
            this.GetItem(18)
                .SetUIActive(!0), this.O5t || (this.O5t = new TowerCostItem_1.TowerCostItem, this.O5t
                    .CreateThenShowByActorAsync(this.GetItem(21)
                        .GetOwner())
                    .finally(() => {
                        this.O5t.SetUiActive(!s && !o)
                    })), this.k5t || (this.k5t = new TowerCostItem_1.TowerCostItem, this.k5t
                    .CreateThenShowByActorAsync(this.GetItem(22)
                        .GetOwner())
                    .finally(() => {
                        this.k5t.SetUiActive(!s || o)
                    })), this.GetItem(19)
                .SetUIActive(i), this.GetItem(20)
                .SetUIActive(!i), this.O5t.SetUiActive(!s && !o), this.k5t.SetUiActive(!s || o), s || o ? o &&
                this.k5t.Update(t) : (this.O5t.Update(t), this.k5t.Update(t - e))
        } else this.GetItem(18)
            .SetUIActive(!1)
    }
    async xSc() {
        var i, t = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig;
        t && 33 === t.InstSubType && (t = this.GetItem(5), await (i = new UiPanelFormationRoleDangoExtension_1
                .UiPanelFormationRoleDangoExtension)
            .CreateThenShowByActorAsync(t.GetOwner()), i.SetRelativeUiActive(!0), this.PSc = i, this.VRc =
            new RoleFormationLikeItem_1.RoleFormationLikeItem, await this.VRc.CreateThenShowByActorAsync(
                this.GetItem(34)
                .GetOwner()), this.VRc.SetActive(!1))
    }
    DSc() {
        var i;
        this.PSc && (i = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), i = void 0 !== this.q5t && this
            .q5t <= 0 ? i : this.q5t, this.PSc.Refresh(this.cC, this.Mne ?? 0, i), ModelManager_1
            .ModelManager.DangoAbyssModel.CheckIsInMatch()) && (this.VRc?.SetActive(!0), this.VRc?.Refresh(
            i))
    }
    async Vzs() {
        var i, t;
        TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() && (i = this.GetItem(5), await (t =
                new UiPanelFormationRolePhantomExtension_1.UiPanelFormationRolePhantomExtension(this
                    .RootItem))
            .CreateThenShowByActorAsync(i.GetOwner()), t.SetRelativeUiActive(!0), this.Nzs = t,
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnShowPhantomInFormation))
    }
    Fzs() {
        var i, t, e;
        this.Nzs && (i = ModelManager_1.ModelManager.PlayerInfoModel.GetId(), t = void 0 !== this.q5t && this
            .q5t <= 0 ? i : this.q5t, e = this.Mne, this.Nzs.PlayerId = t, this.Nzs.RoleCfgId = e, e =
            TowerDefenceController_1.TowerDefenseController.BuildTeamPhantomIconData(t, e), this.Nzs
            .SetIcon(e, TowerDefenceController_1.TowerDefenseController.CheckIsSelf(t)), this.Nzs
            .SetRedDotActive(i === t && !e))
    }
    async xOf() {
        this.UOf = new RoleTrialLabelItem_1.RoleTrialLabelItem, await this.UOf.CreateThenShowByActorAsync(this
            .GetItem(35)
            .GetOwner()), this.UOf.SetActive(!1)
    }
    BOf(i) {
        !RoleUtils_1.RoleUtils.IsTrialRole(i) || 0 === RoleUtils_1.RoleUtils.GetTrialRoleType(i) ? this.UOf
            ?.SetUiActive(!1) : (this.UOf?.SetUiActive(!0), this.UOf?.Refresh(i))
    }
    pZf(i, t) {
        var e = this.GetItem(36);
        RoleUtils_1.RoleUtils.IsSpecialTrialRole(i) ? t ? (e.SetUIActive(!1), (t = ModelManager_1.ModelManager
                .SceneTeamModel.GetTeamItem(i, {
                    ParamType: 0,
                    OnlyMyRole: !0
                })) && t.EntityHandle && t.EntityHandle.Entity ? this.j5t = ModelManager_1.ModelManager
            .EditFormationModel.IsRoleDead(i) : (t = (ModelManager_1.ModelManager.RoleModel.GetRoleDataById(
                        i)
                    ?.GetAttributeData())
                ?.GetAttrValueById(HEALTH_ID) ?? 0, this.j5t = t <= 0), this.GetItem(24)
            .SetUIActive(this.j5t)) : e.SetUIActive(!0) : e.SetUIActive(!1)
    }
    C9f(i, t) {
        if (this.eBC) {
            var e = ModelManager_1.ModelManager.RoleModel.IsRoleHasBranch(i);
            if (this.eBC.SetUiActive(e), e) {
                if (UiManager_1.UiManager.IsViewOpen("EditBattleTeamView")) {
                    var e = ModelManager_1.ModelManager.EditBattleTeamModel.GetCurrentDungeonConfig
                        ?.InstSubType,
                        s = void 0 !== e && ModelManager_1.ModelManager.RoleModel
                        .IsInHideSkillBranchInstSubTypeList(e);
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 副本子类型屏蔽判定", ["position",
                            this.cC
                        ], ["configId", i], ["playerId", t], ["instSubType", e], ["isNeedHideSkillBranch",
                            s]), s) return void this.eBC.SetUiActive(!1)
                }
                var {
                    IsMulti: e,
                    MultiSkillBranchId: s
                } = this.VYC(t), o = t === ModelManager_1.ModelManager.PlayerInfoModel.GetId();
                if (e && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 联机编队角色技能分支刷新", [
                        "position", this.cC
                    ], ["playerId", t], ["selfPlayerId", ModelManager_1.ModelManager.PlayerInfoModel
                    .GetId()], ["multiSkillBranchId", s]), e && !o) {
                    this.eBC.SetToggleInteractive(!1);
                    const h = ModelManager_1.ModelManager.RoleModel.GetRoleBranchIndexById(i, s);
                    this.eBC.SetActiveBranchIndex(h), void this.eBC.RefreshIcon(this.iBC)
                } else {
                    this.eBC.SetToggleInteractive(!0);
                    const h = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(i);
                    this.eBC.SetActiveBranchIndex(h), this.eBC.RefreshIcon(this.iBC)
                }
            }
        }
    }
    VYC(t) {
        var i, e = {
            IsMulti: !1,
            MultiSkillBranchId: 0
        };
        return ModelManager_1.ModelManager.InstanceDungeonModel.GetMatchTeamInfo() ? (e.IsMulti = !0, i =
            ModelManager_1.ModelManager.InstanceDungeonModel.GetPrewarFormationDataList()
            .find(i => i.GetPlayerId() === t && i.GetConfigId() === this.Mne), e.MultiSkillBranchId = i
            ?.GetMultiSkillBranchId() ?? 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("InstanceDungeon", 95,
                "[玩法技能分支] [匹配信息]", ["position", this.cC], ["playerId", t], ["configId", this.Mne], [
                    "multiSkillBranchId", e.MultiSkillBranchId
                ])) : ModelManager_1.ModelManager.GameModeModel.IsMulti && (e.IsMulti = !0, e
            .MultiSkillBranchId = ModelManager_1.ModelManager.EditFormationModel
            .GetCurrentFormationSkillBranchId(this.cC), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
            "InstanceDungeon", 95, "[玩法技能分支] [多人大世界编队]", ["position", this.cC], ["multiSkillBranchId", e
                .MultiSkillBranchId
            ]), e
    }
}
exports.FormationRoleView = FormationRoleView;
//# sourceMappingURL=FormationRoleView.js.map
