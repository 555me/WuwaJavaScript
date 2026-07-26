"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionViewBase = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
class RoverlikeActionViewBase extends UiViewBase_1.UiViewBase
{
    OnBeforeCreateImplementImplement()
    {
        this.Bcv()?.Push(this)
    }
    OnBeforeDestroyImplement()
    {
        this.Bcv()?.Pop(this)
    }
    TryInteractAction(e)
    {
        var t = this.Bcv();
        return !!t && t.TryAction(this, e)
    }
    Bcv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.ActionStack
    }
}
exports.RoverlikeActionViewBase = RoverlikeActionViewBase;
//# sourceMappingURL=RoverlikeActionViewBase.js.map
