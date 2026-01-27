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
    InputController_1 = require("../../../../Input/InputController"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    MotorcycleArrowBattleProgressItem_1 = require("../ChildItem/MotorcycleArrowBattleProgressItem"),
    MotorcycleArrowBossHpItem_1 = require("../ChildItem/MotorcycleArrowBossHpItem"),
    MotorcycleArrowHpPlayerItem_1 = require("../ChildItem/MotorcycleArrowHpPlayerItem"),
    MotorcycleArrowScore_1 = require("../ChildItem/MotorcycleArrowScore"),
    SimpleBossStateItem_1 = require("../ChildItem/SimpleBossStateItem");
class MotorcycleArrowBattleMain extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.HpPlayerItem = void 0, this.BattleProgressItem = void 0, this.ScoreItem = void 0, this.BossHpItem = void 0, this.BossHpItem2 = void 0, this.SaveItem = void 0, this.e4g = void 0, this.t4g = 0, this.Z4l = () => {
            Info_1.Info.IsInTouch() && (this.GetButton(5).RootUIComp.SetUIActive(!0), this.GetButton(6).RootUIComp.SetUIActive(!0)), this.GetButton(8).RootUIComp.SetUIActive(!0), this.ScoreItem.ShowAsync(), this.BattleProgressItem.ShowAsync(), this.HpPlayerItem.ShowAsync()
        }, this.WAg = t => {
            2 === t.ActionType ? (this.BossHpItem?.SetActive(!1), this.BossHpItem2?.SetActive(!1)) : (this.BossHpItem?.GetActive() || (this.BossHpItem?.SetActive(!0), this.BossHpItem2?.SetActive(!0), this.BossHpItem?.UpdateHeadStateInfo(t, !1), this.BossHpItem2?.RefreshBossInfo(t)), this.BossHpItem?.UpdateHeadStateInfo(t), this.BossHpItem2?.UpdateHeadStateInfo(t))
        }, this.tGg = t => {
            this.BossHpItem2?.SetBossName(t)
        }, this.VZf = () => {
            InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, -1)
        }, this.HZf = () => {
            InputController_1.InputController.InputAxis(InputEnums_1.EInputAxis.MoveRight, 1)
        }, this.iGg = () => {
            UiManager_1.UiManager.OpenView("MotorFightPauseView")
        }, this.Io = () => {
            this.e4g?.Remove(), this.SaveItem?.SetUIActive(!0), this.e4g = TimerSystem_1.TimerSystem.Delay(() => {
                this.e4g = void 0, this.SaveItem?.SetUIActive(!1)
            }, this.t4g)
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
            [8, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [5, this.VZf],
            [6, this.HZf],
            [8, this.iGg]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.HpPlayerItem = new MotorcycleArrowHpPlayerItem_1.MotorcycleArrowHpPlayerItem, await this.HpPlayerItem.CreateByActorAsync(this.GetItem(1).GetOwner()), this.BattleProgressItem = new MotorcycleArrowBattleProgressItem_1.MotorcycleArrowBattleProgressItem, await this.BattleProgressItem.CreateByActorAsync(this.GetItem(0).GetOwner()), this.ScoreItem = new MotorcycleArrowScore_1.MotorcycleArrowScore, await this.ScoreItem.CreateByActorAsync(this.GetItem(2).GetOwner()), this.BossHpItem = new MotorcycleArrowBossHpItem_1.MotorcycleArrowBossHpItem, await this.BossHpItem.CreateByResourceIdAsync("UiItem_MotoBossState", this.GetItem(7)), this.BossHpItem2 = new SimpleBossStateItem_1.SimpleBossStateItem, await this.BossHpItem2.CreateByResourceIdAsync("UiItem_BossState_Prefab", this.GetItem(7)), this.GetButton(5).RootUIComp.SetUIActive(!1), this.GetButton(6).RootUIComp.SetUIActive(!1), this.GetButton(8).RootUIComp.SetUIActive(!1), this.SaveItem = this.GetItem(3), this.SaveItem.SetUIActive(!1), this.t4g = CommonParamById_1.configCommonParamById.GetIntConfig("MotorArrowLevelSaveShowDuration"), this.OnAddEventListener()
    }
    OnBeforeDestroy() {
        this.OnRemoveEventListener(), this.SaveItem?.SetUIActive(!1), this.e4g?.Remove()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowBossHpChange, this.WAg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowBossCreate, this.tGg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorArrowSave, this.Io)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowBossHpChange, this.WAg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowBossCreate, this.tGg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.LevelGamePlayPrepareCountDownEnd, this.Z4l), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorArrowSave, this.Io)
    }
    OnTickBattleChildViewPanel(t) {
        this.BattleProgressItem?.OnTick(t), this.ScoreItem?.OnTick(t), this.HpPlayerItem?.OnTick(t), this.BossHpItem?.GetActive() && (this.BossHpItem?.OnTick(t), this.BossHpItem2?.OnTick(t))
    }
    OnStart() {}
}
exports.MotorcycleArrowBattleMain = MotorcycleArrowBattleMain;
//# sourceMappingURL=MotorcycleArrowBattleMain.js.map