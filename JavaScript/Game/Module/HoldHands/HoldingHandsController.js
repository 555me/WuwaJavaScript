"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HoldingHandsController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CharacterHoldingHandsComponent_1 = require(
        "../../NewWorld/Character/Common/Component/CharacterHoldingHandsComponent"),
    LogReportController_1 = require("../LogReport/LogReportController"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    HoldingHandsUtils_1 = require("./HoldingHandsUtils");
class HoldingHandsController extends ControllerBase_1.ControllerBase {
        static get Model() {
            return ModelManager_1.ModelManager.HoldingHandsModel
        }
        static OnInit() {
            return Net_1.Net.Register(21418, this.C7u), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(21418), !0
        }
        static TickPriority2(e) {
            this.ITu(e)
        }
        static ITu(e) {
            if (this.Model)
                for (const o of this.Model.Relations.values()) o instanceof HoldingHandsUtils_1.Binding && (
                    HoldingHandsUtils_1.HoldingHandsUtils.UpdateBinding(o, e), o.Reachable && !o.LastReachable ?
                    (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82, "[HoldingHandsController] 牵手范围内",
                            ["leader", o.Leader?.Entity.Id], ["follower", o.Follower?.Entity.Id]), o.Leader
                        .OnReachable(!0, o.LeaderHandType), o.Follower.OnReachable(!0, o.FollowerHandType)) : !o
                    .Reachable && o.LastReachable && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                        "[HoldingHandsController] 牵手范围外", ["leader", o.Leader?.Entity.Id], ["follower", o
                            .Follower?.Entity.Id
                        ]), o.Leader.OnReachable(!1, o.LeaderHandType), o.Follower.OnReachable(!1, o
                        .FollowerHandType)), o.UnReachableTime > 1e3 * o.Leader.Params.EndTime) && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Character", 82, "[HoldingHandsController] 因范围外超时断开牵手", [
                        "entityId", o.Leader.Entity.Id
                    ], ["key", o.Key]), HoldingHandsController.RequestReleaseHands(o.Key, "超时终止", !0))
        }
        static b9d(e, o, t, r) {
            var n = new HoldingHandsUtils_1.Invitation;
            n.Key = e, n.Leader = o, n.LeaderHandType = r, n.Follower = t, n.FollowerHandType = 1 - r, this.Model
                ?.SetRelation(e, n), CharacterHoldingHandsComponent_1.CharacterHoldingHandsComponent
                .StartInvitation(n, r), n.Leader.TryAddEvents(), n.Follower.TryAddEvents()
        }
        static AddBinding(e, o, t, r, n = !1, a = !1) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82, "[HoldingHandController.AddBinding]", ["key",
                e], ["Leader", o.Entity.Id], ["Follower", t.Entity.Id], ["invitation", n], ["slowDamping",
                a]);
            var i = 1 - r,
                l = o.GetHandRuntime(r),
                s = t.GetHandRuntime(i),
                d = new HoldingHandsUtils_1.Binding,
                a = (d.Key = e, d.LeaderHandType = r, d.FollowerHandType = i, d.Leader = o, d.LeaderRuntime = l, d
                    .Follower = t, d.FollowerRuntime = s, d.State = 1, d.BindDirDamping = a ? o.Params
                    .BindVecDampingInvitation : o.Params.BindVecDamping, l.IkTarget.Alpha = 1, s.IkTarget.Alpha = 1,
                    this.Model?.SetRelation(e, d), o.OnAddBinding(r, e, n), t.OnAddBinding(i, e, n), !n && t
                    ?.KeepFollowingConfig && t.MoveComp?.MoveController.StartKeepFollowingWithDataAsset(o.ActorComp,
                        t.KeepFollowingConfig, i), UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(o.SkelMesh
                        .GetOwner()));
            return 3 === a && CharacterHoldingHandsComponent_1.CharacterHoldingHandsComponent.LoadCommonParams(), d
        }
        static R9d(e, o = !1) {
            var t = this.Model?.GetRelation(e);
            t && (t.Leader?.OnDeleteRelation(t.LeaderHandType, !0, o), t.Follower?.OnDeleteRelation(t
                .FollowerHandType, !1, o)), this.Model?.DeleteRelation(e)
        }
        static RequestHoldHands(e, o, t, r, n, a = !0, i = "") {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82, "[HoldingHandsController.RequestHoldHands]", [
                "key", e
            ], ["leader", o.Id], ["follower", t.Id], ["leaderHandType", r], ["waitAnim", n], ["waitServer",
                a
            ], ["reason", i]);
            var l, s, d, g = o.Entity?.GetComponent(332),
                t = t.Entity?.GetComponent(332);
            g ? t ? (s = g.GetRelationByHand(r), d = t.GetRelationByHand(1 - r), l = s && d && s === d && s
                    .Leader === g && s.Follower === t, s?.Key && this.RequestReleaseHands(s.Key, "同实体重复添加", !1, !l),
                    d?.Key && this.Model?.GetRelation(d?.Key) && this.RequestReleaseHands(d.Key, "同实体重复添加", !1, !l),
                    this.Model?.GetRelation(e) && this.RequestReleaseHands(e, "同Key重复添加", !1, !0), n ? this
                    .RequestInvitation(e, g, t, r, a) : this.RequestAddBinding(e, g, t, r, !0, a), s =
                    ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity, o.Id === s?.Id && ((d =
                            new LogReportDefine_1.HoldHandEnterLogEvent)
                        .reason = i + (n ? "邀请" : "直接牵手"), LogReportController_1.LogReportController.LogReport(d))
                    ) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 82,
                    "[HoldingHandsController.RequestHoldHands] 无法获取牵手目标组件") : Log_1.Log.CheckError() && Log_1.Log
                .Error("Character", 82, "[HoldingHandsController.RequestHoldHands] 无法获取牵手发起者组件")
        }
        static RequestInvitation(o, t, r, n, e = !0) {
            var a;
            t.IsSitDown() ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                "[HoldingHandsController.RequestInvitation] Leader已在坐下，无法邀请", ["key", o]) : (a = this.bWu(t, r,
                n, !0), e ? Net_1.Net.Call(15620, a, e => {
                e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? this.b9d(o, t, r, n) : Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Character", 82,
                        "[HoldingHandsController.RequestInvitation] HoldHandRequest返回错误", ["ErrorCode",
                            e.Q4n
                        ])
            }) : (this.b9d(o, t, r, n), Net_1.Net.Call(15620, a, () => {})))
        }
        static RequestAddBinding(o, t, r, n, a, e = !0) {
            const i = () => {
                var e;
                this.AddBinding(o, t, r, n)
                    .NoLerpNextUpdate = !0, a && (e = r.GetFollowingPosition(t), r.ActorComp
                        ?.TeleportAndFindStandLocation(e), r.MoveComp?.MoveController?.PushMoveInfo(), r
                        .ActorComp?.SetActorRotation(t.ActorComp.ActorRotation, "跳过动画直接牵手时传送被牵手者并设置旋转"), r
                        .ActorComp?.ClearInput())
            };
            var l = this.bWu(t, r, n, !0);
            e ? Net_1.Net.Call(15620, l, e => {
                e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? i() : Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                    "Character", 82, "[HoldingHandsController.RequestAddBinding] HoldHandRequest返回错误", [
                        "ErrorCode", e.Q4n
                    ])
            }) : (i(), Net_1.Net.Call(15620, l, () => {}))
        }
        static RequestReleaseHands(e, o = "", t = !1, r = !0) {
            var n, a, i = this.Model?.GetRelation(e);
            i ? (n = i.Leader, a = i.Follower, n && a && (this.R9d(e, t), r && (t = this.bWu(n, a, i.LeaderHandType,
                            !1), Net_1.Net.Call(15620, t, () => {}), i = ModelManager_1.ModelManager
                        .SceneTeamModel?.GetCurrentEntity, n.Entity.Id === i?.Id) && ((t = new LogReportDefine_1
                            .HoldHandExitLogEvent)
                        .reason = o, LogReportController_1.LogReportController.LogReport(t)), Log_1.Log
                    .CheckInfo()) && Log_1.Log.Info("Character", 82,
                    "[HoldingHandsController.RequestReleaseHands]", ["key", e], ["reason", o], ["sendRequest",
                        r], ["leader", n.Entity.Id], ["follower", a.Entity.Id])) : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("Character", 82, "[HoldingHandsController.RequestReleaseHands] key不存在", ["key", e])
        }
        static bWu(e, o, t, r) {
            var n = Protocol_1.Aki.Protocol.J8u.create();
            return n.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(), n.F4n = e.ActorComp
                .CreatureData.GetCreatureDataId(), n.TVn = o.ActorComp.CreatureData.GetCreatureDataId(), n.i7u = t,
                n.r7u = r, n
        }
        static SitOnCharCheckHoldHands(r, n) {
            r = r.GetComponent(332);
            if (n && r?.ActorComp) {
                var a = r?.OnLeaderSitDown(),
                    i = a?.Follower;
                if (i?.ActorComp) {
                    var l = r.ActorComp.ActorLocationProxy,
                        s = i.ActorComp.ActorLocationProxy,
                        d = n.CreatureData.GetPbEntityInitData()
                        ?.ComponentsData,
                        g = n.CreatureData.GetPbDataId(),
                        g = ModelManager_1.ModelManager.CreatureModel.GetEntityOwner(ModelManager_1.ModelManager
                            .GameModeModel.MapConfig.MapId, g, !0);
                    let e = 0;
                    g && "Entity" === g?.Type && (e = g.EntityId);
                    g = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(e);
                    let o = -1,
                        t = 5e5;
                    var _ = [];
                    g && (g = (0, IComponent_1.getComponent)(g.ComponentsData, "BaseInfoComponent"))
                        ?.ChildEntityIds && (_.push(e), _.push(...g.ChildEntityIds)), d && (g = (0, IComponent_1
                            .getComponent)(d, "BaseInfoComponent"))
                        ?.ChildEntityIds && _.push(...g.ChildEntityIds);
                    for (const c of _) {
                        ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(c, this.t$u);
                        var H = this.t$u[0]?.Entity?.GetComponent(213),
                            C = H?.GetInteractPoint();
                        C && H?.HasSitDownAction() && H.Entity.Id !== n.Entity.Id && (H = Vector_1.Vector
                            .DistSquared(C, l) + Vector_1.Vector.DistSquared(C, s)) < t && (t = H, o = c)
                    }
                    0 < o && this.Ggd(r, o, i);
                    d = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity;
                    r.Entity.Id === d?.Id && (g = new LogReportDefine_1.HoldHandSitDownLogEvent,
                            LogReportController_1.LogReportController.LogReport(g)), Log_1.Log.CheckInfo() && Log_1
                        .Log.Info("Character", 82, "[HoldingHandsController] 牵手坐下", ["key", a?.Key], ["leader", r
                            .Entity.Id
                        ], ["follower", i.Entity.Id])
                }
            }
        }
        static Ggd(e, o, t) {
            ModelManager_1.ModelManager.CreatureModel.GetEntitiesWithPbDataId(o, this.t$u);
            var r = this.t$u[0];
            if (r) {
                r = r.Entity?.GetComponent(213);
                if (r && r.HasSitDownAction()) {
                    var r = () => {
                            e.IsSitDown() || e.OnLeaderAndFollowerStandUp()
                        },
                        n = t?.Entity.GetComponent(100),
                        a = t?.KeepFollowingConfig?.传送特效buffID,
                        i = [];
                    if (a?.Num())
                        for (let e = 0; e < a.Num(); e++) {
                            var l = a.Get(e);
                            l && !i.includes(l) && i.push(l)
                        }
                    n?.StartNpcSitOnChair({
                        ChairEntityId: o,
                        TeleportEffect: i,
                        InterruptCondition: () => {
                            return !e || !e.Entity.GetComponent(31)
                                ?.GetSitDownState() && !ModelManager_1.ModelManager.PlotModel.IsInPlot
                        },
                        Finish: r,
                        Abort: r
                    })
                }
            }
        }
        static ForceNoLerpNextUpdate(e) {
            (e.Entity?.GetComponent(332))
            ?.SetBindingsNoLerp()
        }
        static GetFollowers(o) {
            var t = o.Entity?.GetComponent(332);
            if (t) {
                var r = [];
                for (let e = 0; e <= 1; e++) {
                    var n = t.GetRelationByHand(e);
                    n && n.Leader.Entity.Id === o.Id && r.push(ModelManager_1.ModelManager.CreatureModel
                        .GetEntityById(n.Follower.Entity.Id))
                }
                return r
            }
        }
    }(exports.HoldingHandsController = HoldingHandsController)
    .C7u = e => {
        var e = MathUtils_1.MathUtils.LongToNumber(e.F4n),
            o = ModelManager_1.ModelManager.CreatureModel?.GetEntity(e);
        o?.Valid ? (o = o.Entity?.GetComponent(332)) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 82,
                "[HoldingHandsController.OnStopHoldHandNotify]", ["leader", o.Entity.Id]), o.ReleaseAllHands(
                "Notify", !1, !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 82,
                "[HoldingHandsController.OnStopHoldHandNotify] Entity没有牵手Component", ["id", e]) : Log_1.Log
        .CheckError() && Log_1.Log.Error("Character", 82, "[HoldingHandsController.OnStopHoldHandNotify] 找不到对应的Entity",
                ["id", e])
    }, HoldingHandsController.t$u = new Array;
//# sourceMappingURL=HoldingHandsController.js.map
