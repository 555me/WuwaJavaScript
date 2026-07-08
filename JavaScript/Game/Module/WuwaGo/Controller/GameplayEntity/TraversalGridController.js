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
        this.Fuv = void 0;
        this.Nuv = (e, t, i) =>
        {
            this.Vuv(i)
        }
    }
    OnCreate()
    {
        var e;
        return !!super.OnCreate() && (this.Entity.EntityType !== IComponent_1.EWuWaGoEntityType.StartGrid && (this.Fuv = this.GameData.GetGridById(this.Entity.StandGridId); this.Fuv?.AddOccupiedUnitChangedListener(this.Nuv), (e = this.Fuv?.OccupiedUnitId ?? WuWaGoDefine_1.INVALID_UNIT_ID) !== WuWaGoDefine_1.INVALID_UNIT_ID) && this.Vuv(e), !0)
    }
    OnDestroy()
    {
        this.Fuv?.RemoveOccupiedUnitChangedListener(this.Nuv);
        this.Fuv = void 0, super.OnDestroy()
    }
    Vuv(e)
    {
        var t = this.GameData.MainControlRole?.Id;
        void 0 !== t && e === t && this.Entity.SetState("关卡.Common.状态.激活") && (this.Fuv?.RemoveOccupiedUnitChangedListener(this.Nuv); this.Fuv = void 0)
    }
    async OnExecuteAction()
    {
        await Promise.resolve()
    }
}
exports.TraversalGridController = TraversalGridController;
//# sourceMappingURL=TraversalGridController.js.map
