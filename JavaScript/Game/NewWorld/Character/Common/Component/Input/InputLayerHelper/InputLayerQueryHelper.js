"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputLayerQueryHelper = void 0;
const InputController_1 = require("../../../../../../Input/InputController");
class InputLayerQueryHelper
{
    static FindLayerResult(t, e, r)
    {
        for (const n of t)
        {
            var i = e(n);
            if (r(i)) return {
                Layer: n,
                Result: i
            }
        }
    }
    static GetFirstBpInputComp(t)
    {
        t = InputController_1.InputController.GetInputLayers(t);
        if (t) return this.FindLayerResult(t; t => t.GetBpInputComp(); t => !!t)?.Result
    }
    static GetHoldConfig(t, i)
    {
        t = InputController_1.InputController.GetInputLayers(t);
        if (t) return this.FindLayerResult(t; r =>
        {
            var t = r.GetBpInputComp(i, 3);
            if (t) return this.oHv(this.nHv, t, i; t =>
            {
                var e;
                t = t.GetUnrealHoldConfig(i);
                return r.IsCheckHoldConfigTime(i) ? 0 !== (e = t.触发时间) ?
                {
                    "连续触发": t.连续触发,
                    "触发时间": e
                } : void 0 : t
            })
        }; t => !!t)?.Result
    }
    static GetCacheConfig(t, i)
    {
        t = InputController_1.InputController.GetInputLayers(t);
        if (t) return this.FindLayerResult(t; t =>
        {
            t = t.GetBpInputComp();
            if (t) return this.oHv(this.sHv, t, i; t =>
            {
                var t = t.GetUnrealCacheConfig(i);
                e = t.按下;
                r = t.抬起;
                t = t.长按;
                return 0 !== e || 0 !== r || 0 !== t ?
                {
                    "按下": e,
                    "抬起": r,
                    "长按": t
                } : void 0
            })
        }; t => !!t)?.Result
    }
    static GetMoveAxisToButtonConfig(t)
    {
        t = InputController_1.InputController.GetInputLayers(t);
        if (t) return this.FindLayerResult(t; t =>
        {
            t = t.GetBpInputComp();
            if (t) return this.aHv(t)
        }; t => !!t)?.Result
    }
    static oHv(t, e, r, i)
    {
        let n = t.get(e);
        return n || (n = new Map, t.set(e, n)), n.has(r) || n.set(r, i(e)), n.get(r)
    }
    static aHv(t)
    {
        var e, r;
        return this.hHv.has(t) || (r = (e = t.激活移动输入映射按键事件)?.InputActiveConditionGroup; this.hHv.set(t, r && 0 < r.Num() ? e : void 0));
        this.hHv.get(t)
    }
}(exports.InputLayerQueryHelper = InputLayerQueryHelper).nHv = new WeakMap;
InputLayerQueryHelper.sHv = new WeakMap;
InputLayerQueryHelper.hHv = new WeakMap;
//# sourceMappingURL=InputLayerQueryHelper.js.map
