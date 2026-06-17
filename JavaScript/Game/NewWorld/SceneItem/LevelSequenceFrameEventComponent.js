"use strict";
var LevelSequenceFrameEventComponent_1, __decorate = this && this.__decorate || function (e, t, n, o) {
    var r, i = arguments.length,
        s = i < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, o);
    else
        for (var a = e.length - 1; 0 <= a; a--)(r = e[a]) && (s = (i < 3 ? r(s) : 3 < i ? r(t, n, s) : r(t, n)) ||
            s);
    return 3 < i && s && Object.defineProperty(t, n, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelSequenceFrameEventComponent = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../Core/Net/Net"),
    LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
let LevelSequenceFrameEventComponent = LevelSequenceFrameEventComponent_1 =
    class LevelSequenceFrameEventComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.Wpo = 0, this.wDe = 0, this.iRl = new Map, this.rRl =
                void 0, this.oRl = new Map, this.nRl = new Map, this.aZu = new Array, this.pJC = void 0, this
                .OnSequencePaused = () => {
                    for (const e of this.aZu) this.sRl(e.Key), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay",
                        26, "[SceneItemReference][EventComp] 补做遗漏的帧事件", ["key", e.Key], ["id", this.wDe]);
                    this.aZu = []
                }
        }
        OnInitData(e) {
            var t, n, o = e.GetParam(LevelSequenceFrameEventComponent_1)[0],
                o = (this.Lo = o, this.Wpo = e.CreatureDataId, this.wDe = e.PbDataId, [...this.Lo.ForwardSections]
                    .sort((e, t) => e.FrameId - t.FrameId)),
                e = [...this.Lo.BackWardSections].sort((e, t) => t.FrameId - e.FrameId);
            for ([t, n] of [
                    [o, this.oRl],
                    [e, this.nRl]
                ])
                for (const r of t) "EventMark" === r.Type ? this.iRl.has(r.Key) ? Log_1.Log.CheckError() && Log_1
                    .Log.Error("Entity", 26, "[SceneItemReference][EventComp] 场景引用实体帧事件组件key重复") : this.iRl.set(r
                        .Key, r) : "Mark" === r.Type && (n.has(r.Key) ? Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Entity", 26, "[SceneItemReference][EventComp] 场景引用实体帧事件组件key重复") : n.set(r.Key, t
                        .indexOf(r)));
            return !0
        }
        OnClear() {
            return this.Lo = void 0, this.iRl.clear(), !0
        }
        ExecuteEvent(e) {
            var t, n = this.iRl.get(e);
            n ? ((t = this.aZu.pop()) && t.Key === e || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26,
                    "[SceneItemReference][EventComp] 帧事件执行顺序有错误", ["key", e], ["id", this.wDe]), n.ActionList &&
                ((t = LevelGeneralContextDefine_1.EntityContext.Create(this.Entity.Id))
                    .ClientExecuteActions = !0, t.SequencePath = this.pJC, Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("LevelPlay", 26, "[SceneItemReference][EventComp] 执行帧事件", ["key", e], ["id", this
                        .wDe]), ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(n
                        .ActionList, t), this.sRl(e))) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay",
                26, "[SceneItemReference][EventComp] 找不到key", ["key", e], ["id", this.wDe])
        }
        OnSequencePlayToMark(e, n, t, o) {
            this.pJC = o;
            var r = this.rRl;
            if (this.rRl = e, !t && r && r !== this.rRl) {
                var i = this.oRl.get(r) < this.oRl.get(this.rRl),
                    s = i ? this.oRl : this.nRl,
                    a = i ? this.Lo.ForwardSections : [...this.Lo.BackWardSections].reverse();
                let t = void 0;
                this.aZu = [];
                for (let e = s.get(this.rRl) - 1; e > s.get(r); e--)
                    if ("Mark" !== a[e].Type) {
                        if (i ? n > a[e].FrameId : n < a[e].FrameId) {
                            t = a[e];
                            break
                        }
                        this.aZu.push(a[e])
                    } t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26,
                    "[SceneItemReference][EventComp] 补帧", ["id", this.wDe], ["mark", e], ["frame", n], [
                        "isForwards", i
                    ], ["request key", t?.Key]), this.sRl(t.Key)), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "LevelPlay", 26, "[SceneItemReference][EventComp] 切换状态，准备执行帧事件：", ["id", this.wDe], ["list",
                        this.aZu
                    ])
            }
        }
        sRl(e) {
            var t = Protocol_1.Aki.Protocol.Tp_.create();
            t.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(), t.F4n = this.Wpo, t.Z4n = e, Net_1
                .Net.Call(24624, t, e => {})
        }
    };
LevelSequenceFrameEventComponent = LevelSequenceFrameEventComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(178)], LevelSequenceFrameEventComponent), exports.LevelSequenceFrameEventComponent =
    LevelSequenceFrameEventComponent;
//# sourceMappingURL=LevelSequenceFrameEventComponent.js.map
