"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayCueMotorcyclePullCollection = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayCueHookCommonItem_1 = require("./CommonItem/GameplayCueHookCommonItem"),
    GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueMotorcyclePullCollection extends GameplayCueBase_1.GameplayCueBase {
    constructor() {
        super(...arguments), this.$$o = void 0, this.Ptg = void 0, this.Wnr = void 0
    }
    OnInit() {}
    OnTick(e) {
        var t;
        this.$$o && this.Ptg?.Valid && this.Ptg.Active && this.Ptg.PullCollectionWithProgress && ((t = this.Ptg.TriggerLocation.ToUeVector()) ? (this.$$o.Tick(t), this.Wnr = t) : this.Wnr && this.$$o.Tick(this.Wnr))
    }
    OnCreate() {
        var e = this.EntityHandle.Entity?.GetComponent(57);
        e?.Valid ? (e = e.PullingTarget)?.Valid && e.Active ? (this.Ptg = e, this.$$o = GameplayCueHookCommonItem_1.GameplayCueHookCommonItem.Spawn(this.ActorInternal, FNameUtil_1.FNameUtil.GetDynamicFName(this.CueConfig.Socket), e.TriggerLocation.ToUeVector(), this.CueConfig.Resources)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 79, "GameplayCueMotorcyclePullCollection播放失败, 当前探索组件正在交互实体已失效") : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 79, "GameplayCueMotorcyclePullCollection播放失败, 当前探索组件已失效")
    }
    OnDestroy() {
        this.$$o && (this.$$o.Destroy(), this.$$o = void 0)
    }
}
exports.GameplayCueMotorcyclePullCollection = GameplayCueMotorcyclePullCollection;
//# sourceMappingURL=GameplayCueMotorcyclePullCollection.js.map