"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractPointViewBase = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class SceneInteractPointViewBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.TargetLocation = Vector_1.Vector.Create();
        this.TempVector = Vector_1.Vector.Create();
        this.ActionName = void 0
    }
    UpdateTargetLocation(e)
    {
        this.TargetLocation = e
    }
    RefreshPosition()
    {
        LguiUtil_1.LguiUtil.ConvertWorldPositionToLguiPosition(this.TargetLocation.ToUeVector(); this.TempVector);
        this.RootItem?.SetUIWorldLocation(this.TempVector.ToUeVectorOld())
    }
    SetActionName(e)
    {
        this.ActionName = e
    }
}
exports.SceneInteractPointViewBase = SceneInteractPointViewBase;
//# sourceMappingURL=SceneInteractPointViewBase.js.map
