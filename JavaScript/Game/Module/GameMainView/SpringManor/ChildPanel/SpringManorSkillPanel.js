"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorSkillPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    InputEnums_1 = require("../../../../Input/InputEnums"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem");
class SpringManorSkillPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.T4g = void 0, this.R4g = void 0, this.Tpg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 1)
        }, this.bpg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 2)
        }, this.Rpg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 2)
        }, this.Lpg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 1)
        }, this.wpg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 2)
        }, this.Ppg = () => {
            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 2)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent]
        ], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([2, UE.UIItem]), this.ComponentRegisterInfos.push([3, UE.UIItem]))
    }
    async OnBeforeStartAsync() {
        var t;
        await super.OnBeforeStartAsync(), Info_1.Info.IsInTouch() || (t = [], this.T4g = new InputMultiKeyItem_1.InputMultiKeyItem(!0), t.push(this.T4g.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())), this.R4g = new InputMultiKeyItem_1.InputMultiKeyItem(!0), t.push(this.R4g.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(t))
    }
    OnStart() {
        var t = this.GetButton(0),
            t = (t.OnPointDownCallBack.Bind(this.Tpg), t.OnPointUpCallBack.Bind(this.Rpg), t.OnPointCancelCallBack.Bind(this.bpg), this.GetButton(1));
        t.OnPointDownCallBack.Bind(this.Lpg), t.OnPointUpCallBack.Bind(this.Ppg), t.OnPointCancelCallBack.Bind(this.wpg), this.T4g?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.跳跃
        }), this.T4g?.SetUiActive(!0), this.R4g?.RefreshByActionOrAxis({
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.闪避
        }), this.R4g?.SetUiActive(!0)
    }
}
exports.SpringManorSkillPanel = SpringManorSkillPanel;
//# sourceMappingURL=SpringManorSkillPanel.js.map