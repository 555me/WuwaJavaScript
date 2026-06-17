"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleArrowBattleMain = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    MotorcycleControlMobilePanel_1 = require("../../../BattleUi/Views/Motorcycle/MotorcycleControlMobilePanel"),
    MotorcycleArrowBattleProgressItem_1 = require("../ChildItem/MotorcycleArrowBattleProgressItem"),
    MotorcycleArrowBossHpItem_1 = require("../ChildItem/MotorcycleArrowBossHpItem"),
    MotorcycleArrowHpPlayerItem_1 = require("../ChildItem/MotorcycleArrowHpPlayerItem"),
    MotorcycleArrowScore_1 = require("../ChildItem/MotorcycleArrowScore"),
    SimpleBossStateItem_1 = require("../ChildItem/SimpleBossStateItem");
class MotorcycleArrowBattleMain extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.HpPlayerItem = void 0, this.BattleProgressItem = void 0, this.ScoreItem =
            void 0, this.BossHpItem = void 0, this.BossHpItem2 = void 0, this.SaveItem = void 0, this.R8g =
            void 0, this.ButtonControlL = void 0, this.ButtonControlR = void 0, this.ButtonStop = void 0, this
            .jef = void 0, this.b8g = 0, this.Z4l = () => {
                this.ButtonStop.RootUIComp.SetUIActive(!0), this.ScoreItem.ShowAsync(), this.BattleProgressItem
                    .ShowAsync(), this.HpPlayerItem.ShowAsync(), this.jef?.ShowBattleVisibleChildView()
            }, this.zAg = t => {
                2 === t.ActionType ? (this.BossHpItem?.SetActive(!1), this.BossHpItem2?.SetActive(!1)) : (this
                    .BossHpItem?.GetActive() || (this.BossHpItem?.SetActive(!0), this.BossHpItem2
                        ?.SetActive(!0), this.BossHpItem?.UpdateHeadStateInfo(t, !1), this.BossHpItem2
                        ?.RefreshBossInfo(t)), this.BossHpItem?.UpdateHeadStateInfo(t), this.BossHpItem2
                    ?.UpdateHeadStateInfo(t))
            }, this.BGg = t => {
                this.BossHpItem2?.SetBossName(t)
            }, this.kGg = () => {
                UiManager_1.UiManager.OpenView("MotorFightPauseView")
            }, this.Io = () => {
                this.R8g?.Remove(), this.SaveItem?.SetUIActive(!0), this.R8g = TimerSystem_1.TimerSystem.Delay(
                () => {
                    this.R8g = void 0, this.SaveItem?.SetUIActive(!1)
                }, this.b8g)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.kGg]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.HpPlayerItem = new MotorcycleArrowHpPlayerItem_1
            .MotorcycleArrowHpPlayerItem, await this.HpPlayerItem.CreateByActorAsync(this.GetItem(1)
                .GetOwner()), this.BattleProgressItem = new MotorcycleArrowBattleProgressItem_1
            .MotorcycleArrowBattleProgressItem, await this.BattleProgressItem.CreateByActorAsync(this.GetItem(0)
                .GetOwner()), this.ScoreItem = new MotorcycleArrowScore_1.MotorcycleArrowScore, await this
            .ScoreItem.CreateByActorAsync(this.GetItem(2)
                .GetOwner()), this.BossHpItem = new MotorcycleArrowBossHpItem_1.MotorcycleArrowBossHpItem,
            await this.BossHpItem.CreateByResourceIdAsync("UiItem_MotoBossState", this.GetItem(7)), this
            .BossHpItem2 = new SimpleBossStateItem_1.SimpleBossStateItem, await this.BossHpItem2
            .CreateByResourceIdAsync("UiItem_BossState_Prefab", this.GetItem(7)), Info_1.Info.IsInTouch() && (
                this.jef = new MotorcycleControlMobilePanel_1.MotorcycleControlMobilePanel, await this.jef
                .CreateByResourceIdAsync("UiItem_MotorcycleControl", this.GetRootItem())), this.ButtonControlL =
            this.GetButton(5), this.ButtonControlR = this.GetButton(6), this.ButtonStop = this.GetButton(8),
            this.ButtonControlL.RootUIComp.SetUIActive(!1), this.ButtonControlR.RootUIComp.SetUIActive(!1), this
            .ButtonStop.RootUIComp.SetUIActive(!1), this.SaveItem = this.GetItem(3), this.SaveItem.SetUIActive(!
                1), this.GetItem(9)
            .SetUIActive(!1), this.b8g = CommonParamById_1.configCommonParamById.GetIntConfig(
                "MotorArrowLevelSaveShowDuration"), this.OnAddEventListener()
    }
    OnBeforeDestroy() {
        this.OnRemoveEventListener(), this.SaveItem?.SetUIActive(!1), this.R8g?.Remove()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowBossHpChange, this.zAg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.MotorArrowBossCreate, this.BGg), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.MotorArrowSave, this.Io)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowBossHpChange, this.zAg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowBossCreate, this.BGg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this
                .Z4l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowSave, this.Io)
    }
    OnTickBattleChildViewPanel(t) {
        this.BattleProgressItem?.OnTick(t), this.ScoreItem?.OnTick(t), this.HpPlayerItem?.OnTick(t), this.jef
            ?.Tick(t), this.BossHpItem?.GetActive() && (this.BossHpItem?.OnTick(t), this.BossHpItem2?.OnTick(t))
    }
    OnStart() {}
}
exports.MotorcycleArrowBattleMain = MotorcycleArrowBattleMain;
//# sourceMappingURL=MotorcycleArrowBattleMain.js.map
