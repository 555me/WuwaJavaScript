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
        this.uSv = void 0;
        this.cSv = (e, t, i) =>
        {
            this.dSv(i)
        }
    }
    OnCreate()
    {
        var e;
        return !!super.OnCreate() && (this.Entity.EntityType !== IComponent_1.EWuWaGoEntityType.StartGrid && (this.uSv = this.GameData.GetGridById(this.Entity.StandGridId); this.uSv?.AddOccupiedUnitChangedListener(this.cSv), (e = this.uSv?.OccupiedUnitId ?? WuWaGoDefine_1.INVALID_UNIT_ID) !== WuWaGoDefine_1.INVALID_UNIT_ID) && this.dSv(e), !0)
    }
    OnDestroy()
    {
        this.uSv?.RemoveOccupiedUnitChangedListener(this.cSv);
        this.uSv = void 0, super.OnDestroy()
    }
    dSv(e)
    {
        var t = this.GameData.MainControlRole?.Id;
        void 0 !== t && e === t && this.Entity.SetState("关卡.Common.状态.激活") && (this.uSv?.RemoveOccupiedUnitChangedListener(this.cSv); this.uSv = void 0)
    }
    async OnExecuteAction()
    {
        await Promise.resolve()
    }
}
exports.TraversalGridController = TraversalGridController;
//# sourceMappingURL=TraversalGridController.js.map
