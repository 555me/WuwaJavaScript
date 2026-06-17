"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RogueBattleTeamEditSlot = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    FormationRoleDragStateItem_1 = require("../../EditFormation/View/FormationRoleDragStateItem"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RogueBattleDefine_1 = require("../RogueBattleDefine"),
    RogueBattleTeamEditFetterIconItem_1 = require("./RogueBattleTeamEditFetterIconItem"),
    RogueBattleTokenElement_1 = require("./RogueBattleTokenElement");
class RogueBattleTeamEditSlot extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.OnPointDown = void 0, this.OnDragStart = void 0, this.OnDragMove = void 0, this
            .OnDragEnd = void 0, this.OnGamePadDown = void 0, this.BIl = void 0, this.NLg = void 0, this.x3_ =
            void 0, this._fe = !1, this.vlm = !1, this.HLg = 0, this.SPe = void 0, this.oHg = void 0, this.nHg =
            void 0, this.ConfigId = 0, this.Index = 0, this.ElementItem = void 0, this.FetterLayout = void 0,
            this.OnClickCallBack = void 0, this.rV_ = () => {
                this.OnClickCallBack?.(this.Index)
            }, this.GFo = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                    "RogueBattleTeamEditSlot-OnPointerUp"), ControllerHolder_1.ControllerHolder
                    .FormationDragController.DraggingIndex === this.Index + 1 && (ControllerHolder_1
                        .ControllerHolder.FormationDragController.DraggingIndex = 0, this._fe = !1, this
                        .EndShowDragItem(), this.jLg())
            }, this.Ngo = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                    "RogueBattleTeamEditSlot-OnPointerDown"), this.ConfigId && (ControllerHolder_1
                    .ControllerHolder.FormationDragController.DraggingIndex ? Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("Formation", 5, "RogueBattleTeamEditSlot-CanDragStart-false") : (
                        ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = this
                        .Index + 1, this._fe = !0, this.HLg = 0, this.OnPointDown?.(t, this.ConfigId ?? 0,
                            this.BIl ?? 0, this.Index + 1)))
            }, this.vKe = t => {
                t && this.vlm && this.OnDragMove?.(t)
            }, this.scC = !1, this.GamePadUp = t => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "RogueBattleTeamEditSlot-GamePadUp"),
                    this.ConfigId && ControllerHolder_1.ControllerHolder.FormationDragController
                    .DraggingIndex === this.Index + 1 && (ControllerHolder_1.ControllerHolder
                        .FormationDragController.DraggingIndex = 0, this._fe = !1, this.EndShowDragItem(), this
                        .jLg(t))
            }, this.GamePadPress = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                    "RogueBattleTeamEditSlot-OnGamePadDown"), this.ConfigId && (ControllerHolder_1
                    .ControllerHolder.FormationDragController.DraggingIndex ? Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("Formation", 5, "FormationRoleView-CanDragStart-false") : (ControllerHolder_1
                        .ControllerHolder.FormationDragController.DraggingIndex = this.Index + 1, this
                        ._fe = !0, this.HLg = 0, this.OnGamePadDown?.(this.RootItem, this.ConfigId ?? 0,
                            this.BIl ?? 0, this.Index + 1)))
            }, this.GamePadRelease = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                        "RogueBattleTeamEditSlot-GamePadRelease"), this.vlm ? Log_1.Log.CheckDebug() && Log_1
                    .Log.Debug("Formation", 5, "RogueBattleTeamEditSlot-GamePad-DragLogic") : (this
                        .OnClickCallBack && this.OnClickCallBack(this.Index + 1), this.GamePadUp())
            }, this.sHg = !1, this.rAt = (t, e) => {
                this.vlm && t && !Info_1.Info.IsInGamepad() && this.MouseCancelDrag()
            }, this.BNe = () => {
                var t = 0 === this.Index,
                    e = ModelManager_1.ModelManager.RogueBattleModel.GetRogueResNewRoleFlag();
                this.GetItem(10)
                    .SetUIActive(t && e)
            }, this.Index = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [17, UE.UIDraggableComponent],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.rV_]
        ]
    }
    async OnBeforeStartAsync() {
        this.ElementItem = new RogueBattleTokenElement_1.RogueBattleTokenElement, await this.ElementItem
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.NLg = new FormationRoleDragStateItem_1.FormationRoleDragStateItem, await this
            .NLg.CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner()), this.FetterLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7),
            () => new RogueBattleTeamEditFetterIconItem_1.RogueBattleTeamEditFetterIconItem), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.oHg = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.nHg = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem)
    }
    OnStart() {
        var t = this.GetDraggable(17);
        t.OnPointerCancelCallBack.Bind(this.GFo), t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerDownCallBack
            .Bind(this.Ngo), t.OnPointerDragCallBack.Bind(this.vKe), this.x3_ = this.GetItem(1)
    }
    OnBeforeShow() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RogueResNewRoleFlagChange, this.BNe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RogueResNewRoleFlagChange, this.BNe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt)
    }
    OnTick(t) {
        this._fe && (this.HLg += t, this.HLg > EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME ? this
        .$Lg() : this.HLg > EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME && this.WLg())
    }
    Reset() {}
    GetConfigId() {
        return this.ConfigId
    }
    WLg() {
        this.sHg && (this.oHg?.StopCurrentSequence(), this.nHg?.PlaySequencePurely("CircleOut"), this.sHg = !1),
            this.scC || (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!1), this
                .scC = !0), this.GetItem(20)
            .SetUIActive(!1), this.NLg?.SetBarFill((this.HLg - EditFormationDefine_1
                .FORMATION_DRAG_START_SHOW_TIME) / (EditFormationDefine_1.FORMATION_DRAG_START_MOVE_TIME -
                EditFormationDefine_1.FORMATION_DRAG_START_SHOW_TIME))
    }
    EndShowDragItem() {
        this.sHg && (this.oHg?.StopCurrentSequence(), this.nHg?.PlaySequencePurely("CircleOut"), this.sHg = !1),
            this.scC && (ControllerHolder_1.ControllerHolder.FormationDragController.SetCustomShield(!0), this
                .scC = !1), this.GetItem(20)
            .SetUIActive(!1), this.NLg?.SetBarFill(0)
    }
    MouseCancelDrag() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5, "RogueBattleTeamEditSlot-MouseCancelDrag"),
            this.ConfigId && ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex === this
            .Index + 1 && (ControllerHolder_1.ControllerHolder.FormationDragController.DraggingIndex = 0, this
                ._fe = !1, this.EndShowDragItem(), this.jLg(!0))
    }
    $Lg() {
        this.vlm || (this.vlm = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                "RogueBattleTeamEditSlot-StartMove"), this.EndShowDragItem(), this.OnDragStart?.(), this.x3_
            .SetUIActive(!1))
    }
    jLg(t) {
        this.ConfigId && this.vlm && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Formation", 5,
                "RogueBattleTeamEditSlot-StopMove"), this.vlm = !1, this.x3_.SetUIActive(!0), this.OnDragEnd
            ?.(t))
    }
    ShowOtherItemUpState() {
        this.sHg || this.vlm || (this.oHg?.PlaySequencePurely("CircleIn"), this.sHg = !0, this.GetItem(20)
            .SetUIActive(!0))
    }
    RefreshLockItemState(t) {
        t ? (this.ConfigId ?? 0) <= 0 && (this.GetItem(19)
            .SetUIActive(!0), this.GetItem(21)
            .SetUIActive(!1)) : (this.GetItem(19)
            .SetUIActive(!1), this.GetItem(21)
            .SetUIActive(!0))
    }
    GetPlayerId() {
        return ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? 0
    }
    UpdateRoleInfo(t, e) {
        const r = ModelManager_1.ModelManager.RogueBattleModel.GetFormationDataByIndex(e);
        if (this.BNe(), this.GetText(6)
            .SetText((this.Index + 1)
                .toString()), 0 === t) this.GetItem(1)
            ?.SetUIActive(!1), this.XJu(t), this.ConfigId = t;
        else {
            this.GetItem(1)
                ?.SetUIActive(!0);
            e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
            const h = e.GetRoleConfig();
            var i = ModelManager_1.ModelManager.RogueBattleModel.GetIncIdByRoleId(t),
                i = ModelManager_1.ModelManager.RogueBattleModel.GetRoleInfoById(i),
                o = e.GetRoleSkinId(),
                o = (this.BIl = o, ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(o));
            if (h) {
                const n = this.GetSpine(2),
                    l = n.GetOwner()
                    .GetComponentByClass(UE.UIItem.StaticClass());
                l.SetAlpha(0);
                var s = (o || h)
                    .FormationSpineAtlas,
                    a = (o || h)
                    .FormationSpineSkeletonData;
                const _ = o ? o.SpineParam : [0, 0, 1];
                this.SetSpineAssetByPath(s, a, n)
                    .then(() => {
                        l.SetAlpha(1), n.SetAnimation(0, "idle", !0), l.SetAnchorOffsetX(_[0]), l
                            .SetAnchorOffsetY(_[1]), l.SetUIItemScale(new UE.Vector(_[2], _[2], _[2]))
                    }), this.ElementItem?.Refresh(h.ElementId, !1, 0), this.GetText(3)
                    .SetText(e.GetName()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4),
                        "RogueRes_FightFormation_RoleLevel", ModelManager_1.ModelManager.MapRogueModel
                        .GetRogueRoleLevel()), this.GetText(9)
                    .SetText(i.F6n.toString());
                o = new UiAsyncTask_1.UiAsyncTask("RogueBattleTeamEditSlot.UpdateRoleInfo", async () => {
                    var t = [],
                        e = ConfigManager_1.ConfigManager.RogueBattleConfig.GetRogueResBondRole(h
                            .Id);
                    if (e) {
                        var i = [];
                        for (const s of e.BondIds) {
                            var o = ModelManager_1.ModelManager.RogueBattleModel
                                .GetRoleBondDataById(s);
                            i.push({
                                OldRoleBondInfo: o,
                                NewRoleBondInfo: o,
                                AddStar: 0
                            })
                        }
                        i.sort(RogueBattleDefine_1.sortRogueBattleRoleBondUpdateInfo), t.push(this
                            .FetterLayout.RefreshByDataAsync(i))
                    }
                    await Promise.all(t);
                    e = r.On1;
                    e && this.FetterLayout.GetLayoutItemByKey(e)
                        ?.SetLinkEffectOn(!0)
                });
                this.RunAsyncTask(o), this.XJu(t), this.ConfigId = t
            }
        }
    }
    XJu(t) {
        this.ConfigId !== t && (0 === t ? (this.SPe?.StopSequenceByKey("PlayerIn", !1, !1), this.SPe
            ?.IsPlayingSequence("PlayerOut") ? this.SPe?.ReplaySequenceByKey("PlayerOut") : this.SPe
            ?.PlayLevelSequenceByName("PlayerOut")) : (this.SPe?.StopSequenceByKey("PlayerOut", !1, !1),
            this.SPe?.IsPlayingSequence("PlayerIn") ? this.SPe?.ReplaySequenceByKey("PlayerIn") : this
            .SPe?.PlayLevelSequenceByName("PlayerIn")))
    }
}
exports.RogueBattleTeamEditSlot = RogueBattleTeamEditSlot;
//# sourceMappingURL=RogueBattleTeamEditSlot.js.map
