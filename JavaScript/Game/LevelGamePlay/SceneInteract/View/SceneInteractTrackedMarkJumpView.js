"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractTrackedMarkJumpView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
InputMultiKeyItem_1 = require("../../../Module/Common/InputKey/InputMultiKeyItem");
SceneInteractPointViewBase_1 = require("./SceneInteractPointViewBase");
class SceneInteractTrackedMarkJumpView extends SceneInteractPointViewBase_1.SceneInteractPointViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qtt = void 0
    }
    OnRegisterComponent()
    {
        Info_1.Info.IsInTouch() ? this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]] : this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e;
        this.RefreshPosition(), Info_1.Info.IsInTouch() || (e = this.GetItem(2); this.Qtt = new InputMultiKeyItem_1.InputMultiKeyItem, await this.Qtt.CreateThenShowByActorAsync(e.GetOwner()))
    }
    OnBeforeDestroy()
    {
        this.Qtt = void 0
    }
    RefreshKeyAction(e)
    {
        this.ActionName = e;
        this.Qtt && (e ? this.Qtt?.RefreshByActionOrAxis(
        {
            ActionOrAxisName: e
        }) : this.Qtt.SetActive(!1))
    }
}
exports.SceneInteractTrackedMarkJumpView = SceneInteractTrackedMarkJumpView;
//# sourceMappingURL=SceneInteractTrackedMarkJumpView.js.map
