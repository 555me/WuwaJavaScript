"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MechanismUtils = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
class MechanismUtils {
    static GetAllAnimNotifyEvents(e) {
        return MechanismUtils.qjc(e, !1)
    }
    static GetAllAnimNotifyStateEvents(e) {
        return MechanismUtils.qjc(e, !0)
    }
    static GetAllAnimNotifyEventsByPath(e, t) {
        MechanismUtils.Gjc(e)
            .then(e => {
                e && (e = MechanismUtils.GetAllAnimNotifyEvents(e), t(e))
            })
    }
    static GetAllAnimNotifyStateEventsByPath(e, t) {
        MechanismUtils.Gjc(e)
            .then(e => {
                e && (e = MechanismUtils.GetAllAnimNotifyStateEvents(e), t(e))
            })
    }
    static async Gjc(e) {
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, e => {
            t.SetResult(e)
        });
        e = await t.Promise;
        if (e.IsValid()) return e
    }
    static qjc(e, t) {
        var s = UE.KuroSequenceRuntimeFunctionLibrary.FindMasterTracksByType(e, UE.MovieSceneMechanismTrack
            .StaticClass());
        if (s && s.Num()) {
            var i = [];
            for (let e = 0; e < s.Num(); e++) {
                var r = s.Get(e);
                if (!r.bIsEvalDisabled) {
                    var a = UE.KuroSequenceRuntimeFunctionLibrary.GetSections(r);
                    if (a && a.Num())
                        for (let e = 0; e < a.Num(); e++)
                            if (t) {
                                var o, n = a.Get(e);
                                n instanceof UE.MovieSceneMechanismRepeaterSection && ((o = n.Event) ? (o = {
                                    EventName: o.EventName.toString(),
                                    EventType: o.EventNotifyStateType.toString(),
                                    IsAnimNotifyState: o.bAnimNotifyState,
                                    StartFrame: n.GetStartFrame()
                                        .Value.Value,
                                    EndFrame: n.GetEndFrame()
                                        .Value.Value,
                                    RowIndex: n.GetRowIndex()
                                }, i.push(o)) : Log_1.Log.CheckError() && Log_1.Log.Error("Temp", 1,
                                    "测试输出报错", ["startFrame", n.GetStartFrame()
                                        .Value.Value
                                    ]))
                            } else {
                                var m = a.Get(e);
                                if (m instanceof UE.MovieSceneMechanismTriggerSection) {
                                    var c = m.EventChannel;
                                    if (c && c.KeyValues.Num())
                                        for (let e = 0; e < c.KeyValues.Num(); e++) {
                                            var l = c.KeyValues.Get(e),
                                                l = {
                                                    EventName: l.EventName.toString(),
                                                    EventType: l.EventNotifyType.toString(),
                                                    IsAnimNotifyState: l.bAnimNotifyState,
                                                    StartFrame: c.KeyTimes.Get(e)
                                                        .Value,
                                                    EndFrame: c.KeyTimes.Get(e)
                                                        .Value,
                                                    RowIndex: m.GetRowIndex()
                                                };
                                            i.push(l)
                                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Temp", 1, "测试输出报错", [
                                            "startFrame", m.GetStartFrame()
                                            .Value.Value
                                        ])
                                }
                            }
                }
            }
            return i.sort((e, t) => e.StartFrame !== t.StartFrame ? e.StartFrame - t.StartFrame : e.RowIndex - t
                .RowIndex), i
        }
    }
}
exports.MechanismUtils = MechanismUtils;
//# sourceMappingURL=MechanismUtils.js.map
