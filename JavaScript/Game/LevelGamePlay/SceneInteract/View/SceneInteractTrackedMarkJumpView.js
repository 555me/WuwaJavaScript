"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractTrackedMarkJumpView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
InputMultiKeyItem_1 = require("../../../Module/Common/InputKey/InputMultiKeyItem");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
SceneInteractPointViewBase_1 = require("./SceneInteractPointViewBase");
class SceneInteractTrackedMarkJumpView extends SceneInteractPointViewBase_1.SceneInteractPointViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0;
        this.Wef = e =>
        {
            this.yiC()
        }
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() ? this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]] : this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.RefreshPosition(), Info_1.Info.IsInTouch() || (e = this.GetItem(2); this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateThenShowByActorAsync(e.GetOwner()); this.yiC())
    }
    OnStart()
    {
        this.AddEvents()
    }
    AddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef)
    }
    RemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleStateChanged; this.Wef)
    }
    OnBeforeDestroy()
    {
        this.RemoveEvents();
        this.Qtt = void 0
    }
    yiC()
    {
        this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: InputMappingsDefine_1.actionMappings.跳跃
        })
    }
}
exports.SceneInteractTrackedMarkJumpView = SceneInteractTrackedMarkJumpView;
//# sourceMappingURL=SceneInteractTrackedMarkJumpView.js.map
