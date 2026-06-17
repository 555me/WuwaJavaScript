"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainModel = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    DirectTrainSubActivityViewModel_1 = require("./DirectTrainSubActivityViewModel");
class DirectTrainModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.pu0 = new Map, this.yu0 = new Map, this.Su0 = 0
    }
    GetProMainActivityId() {
        return this.Su0
    }
    GetProMainActivityHelpId() {
        return this.Su0 ? (ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(this.Su0) ??
                ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.Su0))
            ?.GetHelpId() ?? 0 : 0
    }
    GetSubActivityCache(e) {
        return this.pu0.get(e)
    }
    GetAllSubActivityCaches() {
        return this.pu0
    }
    GetAllProSubActivityCaches() {
        return this.yu0
    }
    BuildSubActivityViewModel(e) {
        var i, e = this.pu0.get(e) ?? this.yu0.get(e);
        if (e) return (i = new DirectTrainSubActivityViewModel_1.DirectTrainSubActivityViewModel)
            .LoadConfig(e), i
    }
    BuildSubActivityViewModels(e, i) {
        var t, i = i ?? this.pu0,
            r = void 0 !== e ? ConfigManager_1.ConfigManager.ActivityDirectTrainConfig
            ?.GetDirectTrainMainConfByActivityId(e)
            ?.SubActivityIds : void 0;
        const o = new Map;
        if (r)
            for (let e = 0; e < r.length; e++) o.set(r[e], e);
        const n = new Map;
        let a = 0;
        for ([t] of i) n.set(t, a++);
        var s, c = [];
        for ([, s] of i) {
            var v = new DirectTrainSubActivityViewModel_1.DirectTrainSubActivityViewModel;
            v.LoadConfig(s), c.push(v)
        }
        const u = Number.MAX_SAFE_INTEGER;
        return c.sort((e, i) => {
            var t, r;
            return e.IsFinish !== i.IsFinish ? e.IsFinish ? 1 : -1 : (t = o.get(e.SubActivityId) ??
                u) !== (r = o.get(i.SubActivityId) ?? u) ? t - r : (n.get(e.SubActivityId) ?? u) - (n
                    .get(i.SubActivityId) ?? u)
        }), c
    }
    RefreshSubActivityCache(e) {
        var i = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
        i ? (i = {
            Id: e,
            IsUnLock: i.IsUnLock(),
            IsFinish: i.FinishShowState,
            InShowTime: i.CheckIfInShowTime()
        }, this.pu0.set(e, i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainMain] RefreshSubActivityCache", ["subActivityId", e], ["解锁", i.IsUnLock], [
                "完成", i.IsFinish
            ], ["展示中", i.InShowTime])) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain",
            95, "[DirectTrainMain] RefreshSubActivityCache 子活动数据缺失，跳过", ["subActivityId", e])
    }
    LoadFromProInfoProto(e) {
        if (this.yu0.clear(), this.Su0 = 0, e) {
            this.Su0 = e.H10?.s5n ?? 0;
            e = e.kjm ?? [];
            if (e.length <= 0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                "[DirectTrainPro] 子活动数据为空");
            else {
                var i = [];
                for (const o of e) {
                    var t = o.s5n,
                        r = ModelManager_1.ModelManager.ActivityDirectTrainModel?.GetActivityById(t),
                        r = {
                            Id: t,
                            IsUnLock: r?.IsUnLock() ?? !1,
                            IsFinish: r?.FinishShowState ?? !1,
                            InShowTime: r?.CheckIfInShowTime() ?? !1
                        };
                    this.yu0.set(t, r), i.push(`子活动${t}: 解锁=${r.IsUnLock}, 完成=${r.IsFinish}, 展示中=` + r
                        .InShowTime)
                }
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainPro] 数据刷新完成",
                    ["子活动列表", i.join(" | ")])
            }
        } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainPro] proto 为空，跳过")
    }
    Eu0() {
        return ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
            .Proto_ThroughTrainFirstCheck)
    }
    HasUnReadSubActivity() {
        var e = this.Eu0();
        if (e) {
            for (const i of this.pu0.keys())
                if (!e.Has(i)) return !0;
            for (const t of this.yu0.keys())
                if (!e.Has(t)) return !0
        }
        return !1
    }
    MarkSubActivityListAsRead(e) {
        var i = this.Eu0();
        if (i) {
            var t = [];
            for (const r of e) i.Has(r) || (i.Add(r), t.push(r));
            0 < t.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                "[DirectTrainMain] 标记已读", ["ids", t]), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.ActivityDirectTrainRedDotUpdate, 0))
        }
    }
}
exports.DirectTrainModel = DirectTrainModel;
//# sourceMappingURL=DirectTrainModel.js.map
