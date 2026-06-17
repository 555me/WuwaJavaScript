"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonBossStateDoubleView = exports.CommonBossStateViewForDouble = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BossStateViewBase_1 = require("./BossStateViewBase"),
    CommonBossStateView_1 = require("./CommonBossStateView");
var EAttributeId = Protocol_1.Aki.Protocol.Vks;
const LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SceneTeamEvent_1 = require("../../../SceneTeam/SceneTeamEvent"),
    BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer"),
    VisibleAnimMachine_1 = require("../State/VisibleAnimMachine"),
    SHOW_LOCKED_ANIM_TIME = 167,
    CLOSE_LOCKED_ANIM_TIME = 167;
class CommonBossStateViewForDouble extends CommonBossStateView_1.CommonBossStateView {
    async InitializeAsync() {
        await super.InitializeAsync(), this.WeaknessItem && (this.WeaknessItem.SkipDestroyActor = !0, this
            .WeaknessItem.DisableRecycleItem())
    }
}
exports.CommonBossStateViewForDouble = CommonBossStateViewForDouble;
class CommonBossStateDoubleView extends BossStateViewBase_1.BossStateViewBase {
    constructor() {
        super(...arguments), this.QMf = void 0, this.KMf = void 0, this.TBf = void 0, this.bBf = void 0, this
            .B8f = void 0, this.k8f = void 0, this.q8f = void 0, this.O8f = void 0, this.G8f = void 0, this
            .XMf = !0, this.YMf = !0, this.zMf = !1, this.Ecu = (e, t, i) => {
                var s, h = this.GetEntity()
                    ?.GetComponent(0);
                h && t && (t.Id !== h.GetSummonerId() && !h.CustomServerEntityIds.indexOf(t.Id) || ([h, t] =
                    this.JMf(), h && t && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                        .AddEntity, this.Ecu), (s = this.XMf && this.YMf || !this.XMf && !this.YMf) &&
                    t ? (this.KMf?.Activate(t), this.Dst()) : !s && h && (this.QMf?.Activate(h), this
                        .Dst())))
            }, this.OnCharSetShowTarget = (e, t, i) => {
                var s = e === this.QMf?.GetEntityId(),
                    e = e === this.KMf?.GetEntityId() && !s;
                this.O8f?.SetVisible(s, s ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME), this.G8f
                    ?.SetVisible(e, e ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async InitializeAsync(e) {
        let t = this.GetItem(0);
        var i = t.GetOwner();
        i && (this.QMf = new CommonBossStateViewForDouble, this.QMf.SkipDestroyActor = !0, await this.QMf
                .NewByRootActorAsync(i), this.QMf?.Initialize(i)), (i = (t = this.GetItem(1))
                .GetOwner()) && (this.KMf = new CommonBossStateViewForDouble, this.KMf.SkipDestroyActor = !0,
                await this.KMf.NewByRootActorAsync(i), this.KMf?.Initialize(i)), this.B8f =
            new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.B8f.InitTweenAnim(4, this.GetItem(4), !
                0), this.B8f.InitTweenAnim(5, this.GetItem(5), !0), this.TBf = this.GetItem(2), this.bBf = this
            .GetItem(3), this.TBf.SetVisibility(!1), this.bBf.SetVisibility(!1), this.k8f =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.q8f = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.O8f = new VisibleAnimMachine_1.VisibleAnimMachine, this
            .O8f.InitCallback(e => {
                this.B8f.Active(4, e), this.TBf?.SetUIActive(e)
            }, e => {
                this.k8f.PlaySequencePurely(e ? "SleL" : "UnSleL")
            }, e => {}), this.G8f = new VisibleAnimMachine_1.VisibleAnimMachine, this.G8f.InitCallback(e => {
                this.B8f.Active(5, e), this.bBf?.SetUIActive(e)
            }, e => {
                this.q8f.PlaySequencePurely(e ? "SleR" : "UnSleR")
            }, e => {}), this.O8f.InitVisible(!1), this.G8f.InitVisible(!1), this.TBf?.SetUIActive(!1), this.bBf
            ?.SetUIActive(!1)
    }
    JMf() {
        let e = void 0,
            t = void 0;
        var i = this.GetEntity(),
            s = i?.GetComponent(0),
            h = s?.GetSummonerId() ?? 0;
        if (0 < h) this.XMf = !1, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(h)
            ?.Entity, t = i;
        else {
            this.XMf = !0, e = i;
            h = s?.CustomServerEntityIds;
            if (h && 0 < h.length)
                for (const o of h) {
                    var n = 0 < o ? ModelManager_1.ModelManager.CreatureModel.GetEntity(o) : void 0;
                    if (n?.Entity) {
                        t = n?.Entity;
                        break
                    }
                }
        }
        return e && t || (this.zMf || EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this
                    .Ecu) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.Ecu), Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss双血条 不足两怪物", ["id", i?.Id])), this.XMf &&
            this.YMf || !this.XMf && !this.YMf ? [e, t] : [t, e]
    }
    UpdateStyle(e) {
        this.YMf = !e || 0 === e.Slot
    }
    OnActivate() {
        var e, t;
        this.CheckEntityValid() && (super.OnActivate(), EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1
                .SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget) || (
                EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1
                    .EEventName.CharSetShowTarget, this.OnCharSetShowTarget), EventSystem_1.EventSystem
                .AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharEndShowTarget,
                    this.OnCharSetShowTarget)), [e, t] = this.JMf(), e && this.QMf?.Activate(e), t && this
            .KMf?.Activate(t), this.Dst())
    }
    OnDeactivate() {
        this.zMf = !0, super.OnDeactivate(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity,
            this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu);
        var [e, t] = this.JMf();
        e && this.QMf?.Deactivate(e), t && this.KMf?.Deactivate(t), this.Destroy(), this.zMf = !1
    }
    Reset() {}
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), EventSystem_1.EventSystem.RemoveWithTarget(
                SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this
                .OnCharSetShowTarget), EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam
                .Local, EventDefine_1.EEventName.CharEndShowTarget, this.OnCharSetShowTarget), this.B8f?.Clear(!
                0), this.B8f = void 0, this.k8f.Clear(), this.k8f = void 0, this.q8f.Clear(), this.q8f = void 0,
            this.O8f.Reset(), this.O8f = void 0, this.G8f.Reset(), this.G8f = void 0, this.QMf?.Reset(), this
            .KMf?.Reset(), this.QMf = void 0, this.KMf = void 0
    }
    DestroyOverride() {
        return !1
    }
    Dst() {
        let e = "";
        1 !== this.GetMonsterConfig()
            ?.BossStateInfoShowType && (t = this.GetMonsterConfig()
                ?.TidLevelText, e = t ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) : this
                .GetCurrentAttributeValueById(EAttributeId.Proto_Lv)
                .toString());
        var t = e => {
                return e && e.GetEntity() && (e = (e.GetEntity()
                            .GetComponent(0)
                            .GetMonsterComponent()
                            ?.BossViewConfig)
                        ?.BossStateViewStyle?.MainStateTextTarget?.TidTargetName) ? PublicUtil_1.PublicUtil
                    .GetConfigTextByKey(e) : ""
            },
            i = e => {
                return e && e.GetEntity() ? (e = e.GetEntity()
                    .GetComponent(0), PublicUtil_1.PublicUtil.GetConfigTextByKey(e.GetEntityTidName()) + ((
                        e = e.GetMonsterComponent()
                        ?.BossViewConfig?.TidBossSubTitle) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(
                        e) : "")) : ""
            };
        let s = t(this.QMf),
            h = t(this.KMf);
        s || h || (s = i(this.QMf), h = i(this.KMf)), this.KMf?.SetNameAndLevel(s, h, e)
    }
    Tick(e) {
        this.QMf?.Tick(e), this.KMf?.Tick(e), super.Tick(e)
    }
    ChangeBuff(e, t, i, s = 0) {
        s === this.QMf?.GetEntityId() ? this.QMf.ChangeBuff(e, t, i) : s === this.KMf?.GetEntityId() && this.KMf
            .ChangeBuff(e, t, i)
    }
    HideBossName(e) {
        this.QMf?.HideBossName(e), this.KMf?.HideBossName(e)
    }
    GetResourceId() {
        return "UiItem_BossStateDouble_Prefab"
    }
}
exports.CommonBossStateDoubleView = CommonBossStateDoubleView;
//# sourceMappingURL=CommonBossStateDoubleView.js.map
