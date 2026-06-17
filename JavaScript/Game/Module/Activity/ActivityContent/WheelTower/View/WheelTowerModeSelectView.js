"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerModeSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    WheelTowerScoreItem_1 = require("../Component/WheelTowerScoreItem"),
    ICON_PLAY =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityMowingTower/MowingTower30/Main/SP_IconPlay.SP_IconPlay",
    ICON_LOCK =
    "/Game/Aki/UI/UIResources/UiActivity/Atlas/ActivityMowingTower/MowingTower30/Main/SP_IconLock.SP_IconLock";
class WheelTowerModeSelectView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.Wrf = void 0, this.Qrf = void 0, this.eel = void 0, this
            .Hea = void 0, this.ERf = () => {
                this.Og(!0), this.GetItem(25)
                    ?.SetUIActive(ModelManager_1.ModelManager.WheelTowerModel.ActivityData
                        .ShouldShowRewardRedDot())
            }, this.zrf = () => {
                UiManager_1.UiManager.OpenView("WheelTowerRewardView", void 0, (e, t) => {
                    e && this.AddChildViewById(t)
                })
            }, this.Jrf = () => {
                UiManager_1.UiManager.OpenView("WheelTowerRoundSelectView")
            }, this.lPe = () => {
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1
                    .ControllerHolder.InstanceDungeonController.OnClickInstanceDungeonExitButton() : this
                    .CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIButtonComponent],
            [16, UE.UIText],
            [17, UE.UITexture],
            [18, UE.UITexture],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UITexture],
            [22, UE.UITexture],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem]
        ], this.BtnBindInfo = [
            [12, this.zrf],
            [15, this.Jrf]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            t = (this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, e.push(this.Qyi.CreateThenShowByActorAsync(
                this.GetItem(0)
                .GetOwner())), this.Wrf = new ModeToggleItem, e.push(this.Wrf.CreateThenShowByActorAsync(
                this.GetItem(7)
                .GetOwner())), this.Qrf = new ModeToggleItem, e.push(this.Qrf.CreateThenShowByActorAsync(
                this.GetItem(8)
                .GetOwner())), ModelManager_1.ModelManager.WheelTowerModel.ActivityData),
            i = t.IsLevelUnlocked(!1),
            t = t.IsLevelUnlocked(!0);
        (i || t) && e.push(ActivityControllerHolder_1.ActivityControllerHolder.WheelTowerController
            .RequestRoleEnergyUpdate()), e.push(this.V8f()), await Promise.all(e)
    }
    OnStart() {
        this.Qyi?.SetCloseCallBack(this.lPe), this.Wrf?.SetToggleClickCallback(() => {
                this.Aqd(!1), this.Og()
            }), this.Qrf?.SetToggleClickCallback(() => {
                this.Aqd(!0), this.Og()
            }), this.eel = new WheelTowerScoreItem_1.WheelTowerScoreItem(this, this.GetItem(10)), this.Hea =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Iyf(), this.Ipf(), this._rm()
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    Ipf() {
        var e = ModelManager_1.ModelManager.WheelTowerModel;
        this.R3a();
        let t = e.EndlessMode;
        e.ActivityData.IsLevelUnlocked(t) || (t = !1), this.Aqd(t), this.Wrf?.SetToggleStateForce(!t), this.Qrf
            ?.SetToggleStateForce(t)
    }
    OnTick(e) {
        var [t, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(ModelManager_1
            .ModelManager.WheelTowerModel.ActivityData), s = this.GetText(16);
        s?.SetUIActive(t), t && s?.SetText(i)
    }
    OnBeforeShow() {
        this.OnTick(0), this.ERf()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ERf)
    }
    async OnBeforeShowAsyncImplementImplement() {
        await this.V8f()
    }
    Aqd(e) {
        ModelManager_1.ModelManager.WheelTowerModel.SetEndlessMode(e)
    }
    Iyf() {
        this.GetItem(1)
            ?.SetUIActive(!0), this.GetItem(2)
            ?.SetUIActive(!0), this.GetItem(23)
            ?.SetUIActive(!0), this.GetItem(24)
            ?.SetUIActive(!0)
    }
    Og(e = !1) {
        var t = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            i = t ? "SwitchB_W" : "SwitchW_B",
            e = (this.Hea?.PlayOrReplaySequenceByName(i), e && this.Hea?.EndSequenceLastFrame(i), this.R3a(),
                this.Wrf?.SetToggleStateForce(!t), this.Qrf?.SetToggleStateForce(t), ModelManager_1.ModelManager
                .WheelTowerModel),
            i = e.GetMaxChallengeRound() + 1,
            t = (this.GetText(9)
                ?.SetText(i.toString()), e.GetTotalScore()),
            i = (this.GetText(11)
                ?.SetText(t.toString()), e.GetTotalScoreLevel(t)),
            t = (this.eel?.Refresh(i), ConfigManager_1.ConfigManager.WheelTowerConfig.GetWaveConfigById(e
                .GetCurrentLevelRecord()
                .Wif.Xif)),
            i = (this.SetTextureShowUntilLoaded(t.SmallIcon, this.GetTexture(6)), e.ActivityData
                .GetCurrentRewardProgress(0)),
            t = e.ActivityData.GetTotalRewardProgress(0);
        this.GetText(13)
            ?.SetText(i.toString()), this.GetText(14)
            ?.SetText(t.toString())
    }
    R3a() {
        this.Wrf?.Refresh(!1), this.Qrf?.Refresh(!0)
    }
    async V8f() {
        var e, t = ModelManager_1.ModelManager.WheelTowerModel,
            i = [];
        t.ActivityData.IsLevelUnlocked(!1) && (e = ConfigManager_1.ConfigManager.WheelTowerConfig
                .GetWaveConfigById(t.ActivityData.GetLevelRecord(!1)
                    .Wif.Xif), i.push(this.SetTextureAsync(e.BigIcon[0], this.GetTexture(3))), i.push(this
                    .SetTextureAsync(e.BigIcon[1], this.GetTexture(4))), i.push(this.SetTextureAsync(e.BigIcon[
                    0], this.GetTexture(17))), i.push(this.SetTextureAsync(e.BigIcon[1], this.GetTexture(18)))),
            t.ActivityData.IsLevelUnlocked(!0) && (e = ConfigManager_1.ConfigManager.WheelTowerConfig
                .GetWaveConfigById(t.ActivityData.GetLevelRecord(!0)
                    .Wif.Xif), i.push(this.SetTextureAsync(e.BigIcon[0], this.GetTexture(19))), i.push(this
                    .SetTextureAsync(e.BigIcon[1], this.GetTexture(21))), i.push(this.SetTextureAsync(e.BigIcon[
                    0], this.GetTexture(20))), i.push(this.SetTextureAsync(e.BigIcon[1], this.GetTexture(22)))),
            await Promise.all(i)
    }
    _rm() {
        this.UiBehaviourHomeBtn?.AddExtraAsyncCallback(async () => {
            ModelManager_1.ModelManager.WheelTowerModel.CheckInInstanceDungeon() &&
                await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                .LeaveInstanceDungeonRequest()
        })
    }
}
exports.WheelTowerModeSelectView = WheelTowerModeSelectView;
class ModeToggleItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Erf = void 0, this.N8e = () => {
            this.Erf?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIExtendToggleSpriteTransition],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.N8e]
        ]
    }
    OnStart() {
        const e = this.GetExtendToggle(0);
        e.CanExecuteChange.Bind(() => 1 !== e.ToggleState), this.SetToggleStateForce(!1)
    }
    Refresh(e) {
        var t = ModelManager_1.ModelManager.WheelTowerModel,
            i = t.ActivityData.IsLevelUnlocked(e),
            s = t.IsLevelCompleted(e);
        this.SetExtendToggleSpriteTransitionByPath(i ? ICON_PLAY : ICON_LOCK, this
                .GetUiExtendToggleSpriteTransition(1)), this.GetExtendToggle(0)
            ?.SetSelfInteractive(i), this.GetItem(3)
            ?.SetUIActive(s), this.GetUiExtendToggleSpriteTransition(1)
            ?.RootUIComp.SetUIActive(!s), e && this.GetText(2)
            ?.ShowTextNew(i ? "PrefabTextItem_2898489298_Text" : "WheelTower_EndlessCondition"), this.GetItem(4)
            ?.SetUIActive(t.ActivityData.HasLevelRedDot(e))
    }
    SetToggleClickCallback(e) {
        this.Erf = e
    }
    SetToggleStateForce(e) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0, !1)
    }
}
//# sourceMappingURL=WheelTowerModeSelectView.js.map
