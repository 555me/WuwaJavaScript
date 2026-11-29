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
        this.c4S = new Set;
        this.d4S = [];
        this.m4S = new Map;
        this.jcS = !1;
        this.g4S = 0;
        this.f4S = (e, t) =>
        {
            if (this.jcS && !t && this.C4S.has(e))
            {
                this.c4S.delete(e);
                this.m4S.delete(e);
                for (let t = this.d4S.length - 1; 0 <= t; t--) this.d4S[t].Action === e && this.d4S.splice(t, 1)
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
        this.C4S = n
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
    p4S(t)
    {
        return !0 === ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) && !this.RSo.GetInputFilter().BlockAction(t)
    }
    Start()
    {
        if (!this.jcS && 0 !== this.C4S.size)
        {
            for (const t of this.C4S) this.p4S(t) && InputController_1.InputController.IsKeyDown(t) && this.m4S.set(t,
            {
                StartTime: this.RCp,
                PressedInNotify: !1,
                PressId: ++this.g4S
            });
            this.RSo.AddInputObserver(this), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleInputEnableChanged; this.f4S);
            this.jcS = !0
        }
    }
    Clear()
    {
        this.jcS && this.RSo.RemoveInputObserver(this);
        this.OnObserverCleared()
    }
    OnObserverCleared()
    {
        this.jcS && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleInputEnableChanged; this.f4S); this.jcS = !1);
        this.c4S.clear();
        this.d4S.length = 0;
        this.m4S.clear()
    }
    ConsumeInputFrame()
    {
        for (const r of this.m4S.keys()) InputController_1.InputController.IsKeyDown(r) && this.p4S(r) || this.m4S.delete(r);
        if (0 !== this.c4S.size || 0 !== this.d4S.length || 0 !== this.m4S.size)
        {
            var t, e;
            s = Time_1.Time.WorldTimeSeconds;
            n = [];
            for ([t, e] of this.m4S) n.push(
            {
                Action: t,
                HoldDuration: Math.max(0, s - e.StartTime),
                PressedInNotify: e.PressedInNotify,
                PressId: e.PressId
            });
            var i = {
                PressedActions: new Set(this.c4S),
                ReleaseEvents: this.d4S.slice(),
                HoldStates: n
            };
            return this.c4S.clear();
            this.d4S.length = 0, i
        }
    }
    OnInputPress(t, e)
    {
        this.C4S.has(t) && (this.c4S.add(t); this.m4S.set(t,
        {
            StartTime: e,
            PressedInNotify: !0,
            PressId: ++this.g4S
        }))
    }
    OnInputRelease(t, e)
    {
        var s;
        this.C4S.has(t) && (s = Time_1.Time.WorldTimeSeconds; this.d4S.push(
        {
            Action: t,
            ElapsedSinceAnsBegin: Math.max(0, s - this.RCp)
        }); this.m4S.delete(t))
    }
}
exports.InputBehaviorInputHandler = InputBehaviorInputHandler;
//# sourceMappingURL=InputBehaviorInputHandler.js.map
