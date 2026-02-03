"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonBossStateDoubleView = void 0;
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
class CommonBossStateDoubleView extends BossStateViewBase_1.BossStateViewBase {
    constructor() {
        super(...arguments), this.xMf = void 0, this.BMf = void 0, this.IBf = void 0, this.TBf = void 0, this.xVf = void 0, this.BVf = void 0, this.kVf = void 0, this.qVf = void 0, this.OVf = void 0, this.kMf = !0, this.qMf = !0, this.OMf = !1, this.Ecu = (e, t, i) => {
            var s, h = this.GetEntity()?.GetComponent(0);
            h && t && (t.Id !== h.GetSummonerId() && !h.CustomServerEntityIds.indexOf(t.Id) || ([h, t] = this.GMf(), h && t && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), (s = this.kMf && this.qMf || !this.kMf && !this.qMf) && t ? (this.BMf?.Activate(t), this.Dst()) : !s && h && (this.xMf?.Activate(h), this.Dst())))
        }, this.OnCharSetShowTarget = (e, t, i) => {
            var s = e === this.xMf?.GetEntityId(),
                e = e === this.BMf?.GetEntityId() && !s;
            this.qVf?.SetVisible(s, s ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME), this.OVf?.SetVisible(e, e ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME)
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
        i && (this.xMf = new CommonBossStateView_1.CommonBossStateView, this.xMf.SkipDestroyActor = !0, await this.xMf.NewByRootActorAsync(i), this.xMf?.Initialize(i)), (i = (t = this.GetItem(1)).GetOwner()) && (this.BMf = new CommonBossStateView_1.CommonBossStateView, this.BMf.SkipDestroyActor = !0, await this.BMf.NewByRootActorAsync(i), this.BMf?.Initialize(i)), this.xVf = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.xVf.InitTweenAnim(4, this.GetItem(4), !0), this.xVf.InitTweenAnim(5, this.GetItem(5), !0), this.IBf = this.GetItem(2), this.TBf = this.GetItem(3), this.IBf.SetVisibility(!1), this.TBf.SetVisibility(!1), this.BVf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.kVf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.qVf = new VisibleAnimMachine_1.VisibleAnimMachine, this.qVf.InitCallback(e => {
            this.xVf.Active(4, e), this.IBf?.SetUIActive(e)
        }, e => {
            this.BVf.PlaySequencePurely(e ? "SleL" : "UnSleL")
        }, e => {}), this.OVf = new VisibleAnimMachine_1.VisibleAnimMachine, this.OVf.InitCallback(e => {
            this.xVf.Active(5, e), this.TBf?.SetUIActive(e)
        }, e => {
            this.kVf.PlaySequencePurely(e ? "SleR" : "UnSleR")
        }, e => {}), this.qVf.InitVisible(!1), this.OVf.InitVisible(!1), this.IBf?.SetUIActive(!1), this.TBf?.SetUIActive(!1)
    }
    GMf() {
        let e = void 0,
            t = void 0;
        var i = this.GetEntity(),
            s = i?.GetComponent(0),
            h = s?.GetSummonerId() ?? 0;
        if (0 < h) this.kMf = !1, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(h)?.Entity, t = i;
        else {
            this.kMf = !0, e = i;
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
        return e && t || (this.OMf || EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.Ecu), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss双血条 不足两怪物", ["id", i?.Id])), this.kMf && this.qMf || !this.kMf && !this.qMf ? [e, t] : [t, e]
    }
    UpdateStyle(e) {
        this.qMf = !e || 0 === e.Slot
    }
    OnActivate() {
        super.OnActivate(), EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget) || EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget);
        var [e, t] = this.GMf();
        e && this.xMf?.Activate(e), t && this.BMf?.Activate(t), this.Dst()
    }
    OnDeactivate() {
        this.OMf = !0, super.OnDeactivate(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu);
        var [e, t] = this.GMf();
        e && this.xMf?.Deactivate(e), t && this.BMf?.Deactivate(t), this.Destroy(), this.OMf = !1
    }
    Reset() {}
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget), this.xVf?.Clear(!0), this.xVf = void 0, this.BVf.Clear(), this.BVf = void 0, this.kVf.Clear(), this.kVf = void 0, this.qVf.Reset(), this.qVf = void 0, this.OVf.Reset(), this.OVf = void 0
    }
    DestroyOverride() {
        return !1
    }
    Dst() {
        let e = "";
        1 !== this.GetMonsterConfig()?.BossStateInfoShowType && (t = this.GetMonsterConfig()?.TidLevelText, e = t ? PublicUtil_1.PublicUtil.GetConfigTextByKey(t) : this.GetCurrentAttributeValueById(EAttributeId.Proto_Lv).toString());
        var t = e => {
                return e && e.GetEntity() && (e = (e.GetEntity().GetComponent(0).GetMonsterComponent()?.BossViewConfig)?.BossStateViewStyle?.MainStateTextTarget?.TidTargetName) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e) : ""
            },
            i = e => {
                return e && e.GetEntity() ? (e = e.GetEntity().GetComponent(0), PublicUtil_1.PublicUtil.GetConfigTextByKey(e.GetEntityTidName()) + ((e = e.GetMonsterComponent()?.BossViewConfig?.TidBossSubTitle) ? PublicUtil_1.PublicUtil.GetConfigTextByKey(e) : "")) : ""
            };
        let s = t(this.xMf),
            h = t(this.BMf);
        s || h || (s = i(this.xMf), h = i(this.BMf)), this.BMf?.SetNameAndLevel(s, h, e)
    }
    Tick(e) {
        this.xMf?.Tick(e), this.BMf?.Tick(e), super.Tick(e)
    }
    ChangeBuff(e, t, i, s = 0) {
        s === this.xMf?.GetEntityId() ? this.xMf.ChangeBuff(e, t, i) : s === this.BMf?.GetEntityId() && this.BMf.ChangeBuff(e, t, i)
    }
    HideBossName(e) {
        this.xMf?.HideBossName(e), this.BMf?.HideBossName(e)
    }
    GetResourceId() {
        return "UiItem_BossStateDouble_Prefab"
    }
}
exports.CommonBossStateDoubleView = CommonBossStateDoubleView;
//# sourceMappingURL=CommonBossStateDoubleView.js.map