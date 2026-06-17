"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleSkillLeftRouletteItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem");
class BattleSkillLeftRouletteItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Qtt = void 0, this.Aah = () => {
            this.RefreshKeyItem(), this.RefreshVisible()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(0);
        this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateThenShowByActorAsync(e
            .GetOwner()), this.RefreshKeyItem(), this.RefreshVisible(), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.BattleUiRouletteKeyChanged, this.Aah)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiRouletteKeyChanged, this.Aah)
    }
    RefreshKeyItem() {
        var e = ModelManager_1.ModelManager.SkillButtonUiModel.GamepadData;
        "Gamepad_LeftShoulder" !== e.RouletteKey && e.RouletteKey && (e = {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.幻象探索选择界面
        }, this.Qtt.RefreshByActionOrAxis(e))
    }
    RefreshVisible() {
        var e, t;
        this.IsDestroyOrDestroying || (ModelManager_1.ModelManager.DangoAbyssModel
        .CheckIfInSmallWorldInstance() || !Info_1.Info.IsInGamepad() || (t = ModelManager_1.ModelManager
                .SkillButtonUiModel.GamepadData)
            .GetIsPressCombineButton() ? this.SetActive(!1) : (e = ModelManager_1.ModelManager
                .LevelFuncFlagModel.GetFuncFlagEnable(1), t = "Gamepad_LeftShoulder" !== t.RouletteKey &&
                void 0 !== t.RouletteKey && e, this.SetActive(t)))
    }
}
exports.BattleSkillLeftRouletteItem = BattleSkillLeftRouletteItem;
//# sourceMappingURL=BattleSkillLeftRouletteItem.js.map
