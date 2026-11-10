"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputBehaviorInputHandler = void 0;
const Time_1 = require("../../../../../../../Core/Common/Time");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
InputController_1 = require("../../../../../../Input/InputController");
InputEnums_1 = require("../../../../../../Input/InputEnums");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
class InputBehaviorInputHandler
{
    constructor(e, t, s)
    {
        this.RCp = t;
        this.RSo = s;
        this.wxS = new Set;
        this.bxS = [];
        this.PxS = new Map;
        this.G1S = !1;
        this.AxS = 0;
        this.DxS = (e, t) =>
        {
            if (this.G1S && !t && this.UxS.has(e))
            {
                this.wxS.delete(e);
                this.PxS.delete(e);
                for (let t = this.bxS.length - 1; 0 <= t; t--) this.bxS[t].Action === e && this.bxS.splice(t, 1)
            }
        };
        var n = new Set;
        for (let t = 0; t < e.Num(); t++)
        {
            var i = e.Get(t).BehaviorConditionArray;
            for (let t = 0; t < i.Num(); t++)
            {
                var r = i.Get(t);
                1 !== r.ConditionType && 2 !== r.ConditionType && 3 !== r.ConditionType || void 0 !== (r = InputBehaviorInputHandler.GetInputAction(r.InputType)) && n.add(r)
            }
        }
        this.UxS = n
    }
    static GetInputAction(t)
    {
        switch (t)
        {
            case 0:
                return InputEnums_1.EInputAction.攻击;
            case 1:
                return InputEnums_1.EInputAction.技能1;
            case 2:
                return InputEnums_1.EInputAction.大招;
            case 3:
                return InputEnums_1.EInputAction.幻象1;
            case 4:
                return InputEnums_1.EInputAction.幻象2;
            case 5:
                return InputEnums_1.EInputAction.闪避;
            case 6:
                return InputEnums_1.EInputAction.跳跃;
            case 7:
                return InputEnums_1.EInputAction.锁定目标;
            case 8:
                return InputEnums_1.EInputAction.瞄准;
            case 9:
                return InputEnums_1.EInputAction.下降;
            default:
                return
        }
    }
    xxS(t)
    {
        return !0 === ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) && !this.RSo.GetInputFilter().BlockAction(t)
    }
    Start()
    {
        if (!this.G1S && 0 !== this.UxS.size)
        {
            for (const t of this.UxS) this.xxS(t) && InputController_1.InputController.IsKeyDown(t) && this.PxS.set(t,
            {
                StartTime: this.RCp,
                PressedInNotify: !1,
                PressId: ++this.AxS
            });
            this.RSo.AddInputObserver(this), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleInputEnableChanged; this.DxS);
            this.G1S = !0
        }
    }
    Clear()
    {
        this.G1S && this.RSo.RemoveInputObserver(this);
        this.OnObserverCleared()
    }
    OnObserverCleared()
    {
        this.G1S && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleInputEnableChanged; this.DxS); this.G1S = !1);
        this.wxS.clear();
        this.bxS.length = 0;
        this.PxS.clear()
    }
    ConsumeInputFrame()
    {
        for (const r of this.PxS.keys()) InputController_1.InputController.IsKeyDown(r) && this.xxS(r) || this.PxS.delete(r);
        if (0 !== this.wxS.size || 0 !== this.bxS.length || 0 !== this.PxS.size)
        {
            var t, e;
            s = Time_1.Time.WorldTimeSeconds;
            n = [];
            for ([t, e] of this.PxS) n.push(
            {
                Action: t,
                HoldDuration: Math.max(0, s - e.StartTime),
                PressedInNotify: e.PressedInNotify,
                PressId: e.PressId
            });
            var i = {
                PressedActions: new Set(this.wxS),
                ReleaseEvents: this.bxS.slice(),
                HoldStates: n
            };
            return this.wxS.clear();
            this.bxS.length = 0, i
        }
    }
    OnInputPress(t, e)
    {
        this.UxS.has(t) && (this.wxS.add(t); this.PxS.set(t,
        {
            StartTime: e,
            PressedInNotify: !0,
            PressId: ++this.AxS
        }))
    }
    OnInputRelease(t, e)
    {
        var s;
        this.UxS.has(t) && (s = Time_1.Time.WorldTimeSeconds; this.bxS.push(
        {
            Action: t,
            ElapsedSinceAnsBegin: Math.max(0, s - this.RCp)
        }); this.PxS.delete(t))
    }
}
exports.InputBehaviorInputHandler = InputBehaviorInputHandler;
//# sourceMappingURL=InputBehaviorInputHandler.js.map
