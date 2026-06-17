"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMotorcycleFixHook = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayCueHookCommonItem_1 = require("./CommonItem/GameplayCueHookCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueMotorcycleFixHook extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.$$o = void 0
    }
    OnInit() {}
    OnTick(e) {}
    OnCreate() {
        var e, o = this.EntityHandle.Entity?.GetComponent(61);
        o?.Valid ? (e = o.GetInteractingTargetLocation()) ? this.$$o = GameplayCueHookCommonItem_1
            .GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(this
                .CueConfig.Socket), e.ToUeVector(), this.inC()) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Battle", 79, "GameplayCueMotorcycleFixHook播放失败, interactingTargetLocation为空", [
                    "ClientEntityId", o.Entity.Id
                ]) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 79,
                "GameplayCueMotorcycleFixHook播放失败, 当前探索组件已失效")
    }
    inC() {
        var o = this.EntityHandle.Entity?.GetComponent(1),
            t = this.CueConfig.Resources;
        if (!o?.Valid) return t;
        var a = [];
        for (let e = 0; e < t.length; e++) a[e] = o.GetReplaceEffect(t[e]) ?? t[e];
        return a
    }
    OnDestroy() {
        this.$$o && (this.$$o.Destroy(), this.$$o = void 0)
    }
}
exports.GameplayCueMotorcycleFixHook = GameplayCueMotorcycleFixHook;
//# sourceMappingURL=GameplayCueMotorcycleFixHook.js.map
