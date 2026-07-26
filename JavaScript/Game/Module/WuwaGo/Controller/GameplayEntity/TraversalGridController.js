"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TraversalGridController = void 0;
const IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoDefine_1 = require("../../WuWaGoDefine");
GameplayEntityControllerBase_1 = require("./GameplayEntityControllerBase");
class TraversalGridController extends GameplayEntityControllerBase_1.GameplayEntityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Kfv = void 0;
        this.Qfv = (e, t, i) =>
        {
            this.Xfv(i)
        }
    }
    OnCreate()
    {
        var e;
        return !!super.OnCreate() && (this.Entity.EntityType !== IComponent_1.EWuWaGoEntityType.StartGrid && (this.Kfv = this.GameData.GetGridById(this.Entity.StandGridId); this.Kfv?.AddOccupiedUnitChangedListener(this.Qfv), (e = this.Kfv?.OccupiedUnitId ?? WuWaGoDefine_1.INVALID_UNIT_ID) !== WuWaGoDefine_1.INVALID_UNIT_ID) && this.Xfv(e), !0)
    }
    OnDestroy()
    {
        this.Kfv?.RemoveOccupiedUnitChangedListener(this.Qfv);
        this.Kfv = void 0, super.OnDestroy()
    }
    Xfv(e)
    {
        var t = this.GameData.MainControlRole?.Id;
        void 0 !== t && e === t && this.Entity.SetState("关卡.Common.状态.激活") && (this.Kfv?.RemoveOccupiedUnitChangedListener(this.Qfv); this.Kfv = void 0)
    }
    async OnExecuteAction()
    {
        await Promise.resolve()
    }
}
exports.TraversalGridController = TraversalGridController;
//# sourceMappingURL=TraversalGridController.js.map
