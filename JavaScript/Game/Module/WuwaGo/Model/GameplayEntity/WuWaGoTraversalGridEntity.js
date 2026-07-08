"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoTraversalGridEntity = void 0;
const IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
WuWaGoGameplayEntityBase_1 = require("./WuWaGoGameplayEntityBase");
class WuWaGoTraversalGridEntity extends WuWaGoGameplayEntityBase_1.WuWaGoGameplayEntityBase
{
    constructor(t, e, o, s)
    {
        super(t, e, o, s);
        this.Xuv = void 0
    }
    get HintSteps()
    {
        return this.Xuv
    }
    SetHintSteps(t)
    {
        this.Xuv = t
    }
    Unlock()
    {
        var t = this.EntityType === IComponent_1.EWuWaGoEntityType.StartGrid ? "关卡.Common.状态.激活" : "关卡.Common.状态.常态";
        this.SetState(t)
    }
    RestoreInitialStateForGameOver()
    {
        this.SetState("关卡.Common.状态.封锁")
    }
    OnStateChanged(t)
    {
        this.SwitchSceneItemStateByGameplayEntityState(t)
    }
}
exports.WuWaGoTraversalGridEntity = WuWaGoTraversalGridEntity;
//# sourceMappingURL=WuWaGoTraversalGridEntity.js.map
