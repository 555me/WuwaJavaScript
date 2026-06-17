"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpringManorSkillPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
InputEnums_1 = require("../../../../Input/InputEnums");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel");
InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem");
class SpringManorSkillPanel extends BattleChildViewPanel_1.BattleChildViewPanel
{

    constructor()
    {

        super(...arguments);
        this.H4g = void 0;
        this.j4g = void 0;
        this.Tpg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 1)
        };
        this.bpg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 2)
        };
        this.Rpg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.跳跃, 2)
        };
        this.Lpg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 1)
        };
        this.wpg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 2)
        };
        this.Ppg = () =>
        {

            ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.闪避, 2)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent]], Info_1.Info.IsInTouch() || (this.ComponentRegisterInfos.push([2, UE.UIItem]); this.ComponentRegisterInfos.push([3, UE.UIItem]))
    }
    async OnBeforeStartAsync()
    {

        var t;
        await super.OnBeforeStartAsync(), Info_1.Info.IsInTouch() || (t = []; this.H4g = new InputMultiKeyItem_1.InputMultiKeyItem(!0), t.push(this.H4g.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())); this.j4g = new InputMultiKeyItem_1.InputMultiKeyItem(!0), t.push(this.j4g.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), await Promise.all(t))
    }
    OnStart()
    {

        var t = this.GetButton(0);
        t = (t.OnPointDownCallBack.Bind(this.Tpg), t.OnPointUpCallBack.Bind(this.Rpg), t.OnPointCancelCallBack.Bind(this.bpg); this.GetButton(1));
        t.OnPointDownCallBack.Bind(this.Lpg), t.OnPointUpCallBack.Bind(this.Ppg), t.OnPointCancelCallBack.Bind(this.wpg);
        this.H4g?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: InputMappingsDefine_1.actionMappings.跳跃
        });
        this.H4g?.SetUiActive(!0);
        this.j4g?.RefreshByActionOrAxis(
        {

            ActionOrAxisName: InputMappingsDefine_1.actionMappings.闪避
        });
        this.j4g?.SetUiActive(!0)
    }
}
exports.SpringManorSkillPanel = SpringManorSkillPanel;
//# sourceMappingURL=SpringManorSkillPanel.js.map
