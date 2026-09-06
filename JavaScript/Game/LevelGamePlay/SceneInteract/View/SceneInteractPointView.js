"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractPointView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
CombineKeyItem_1 = require("../../../Module/BattleUi/Views/KeyItem/CombineKeyItem");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
SceneInteractPointViewBase_1 = require("./SceneInteractPointViewBase");
class SceneInteractPointView extends SceneInteractPointViewBase_1.SceneInteractPointViewBase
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
        Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([4, UE.UIItem])
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.RefreshPosition(), Info_1.Info.IsInTouch() || (e = this.GetItem(4); this.Qtt = new CombineKeyItem_1.CombineKeyItem, await this.Qtt.CreateThenShowByActorAsync(e.GetOwner()); this.yiC())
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
        this.RemoveEvents()
    }
    yiC()
    {
        this.Qtt && this.Qtt.RefreshAction(InputMappingsDefine_1.actionMappings.跳跃)
    }
}
exports.SceneInteractPointView = SceneInteractPointView;
//# sourceMappingURL=SceneInteractPointView.js.map
