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
        super(...arguments), this.Evf = void 0, this.Ivf = void 0, this.dLf = void 0, this.mLf = void 0, this.Rqf = void 0, this.Lqf = void 0, this.wqf = void 0, this.Pqf = void 0, this.Aqf = void 0, this.Tvf = !0, this.bvf = !0, this.wvf = !1, this.Ecu = (e, t, i) => {
            var s, h = this.GetEntity()?.GetComponent(0);
            h && t && (t.Id !== h.GetSummonerId() && !h.CustomServerEntityIds.indexOf(t.Id) || ([h, t] = this.Rvf(), h && t && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), (s = this.Tvf && this.bvf || !this.Tvf && !this.bvf) && t ? (this.Ivf?.Activate(t), this.Dst()) : !s && h && (this.Evf?.Activate(h), this.Dst())))
        }, this.OnCharSetShowTarget = (e, t, i) => {
            var s = e === this.Evf?.GetEntityId(),
                e = e === this.Ivf?.GetEntityId() && !s;
            this.Pqf?.SetVisible(s, s ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME), this.Aqf?.SetVisible(e, e ? SHOW_LOCKED_ANIM_TIME : CLOSE_LOCKED_ANIM_TIME)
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
        i && (this.Evf = new CommonBossStateView_1.CommonBossStateView, this.Evf.SkipDestroyActor = !0, await this.Evf.NewByRootActorAsync(i), this.Evf?.Initialize(i)), (i = (t = this.GetItem(1)).GetOwner()) && (this.Ivf = new CommonBossStateView_1.CommonBossStateView, this.Ivf.SkipDestroyActor = !0, await this.Ivf.NewByRootActorAsync(i), this.Ivf?.Initialize(i)), this.Rqf = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.Rqf.InitTweenAnim(4, this.GetItem(4), !0), this.Rqf.InitTweenAnim(5, this.GetItem(5), !0), this.dLf = this.GetItem(2), this.mLf = this.GetItem(3), this.dLf.SetVisibility(!1), this.mLf.SetVisibility(!1), this.Lqf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.wqf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Pqf = new VisibleAnimMachine_1.VisibleAnimMachine, this.Pqf.InitCallback(e => {
            this.Rqf.Active(4, e), this.dLf?.SetUIActive(e)
        }, e => {
            this.Lqf.PlaySequencePurely(e ? "SleL" : "UnSleL")
        }, e => {}), this.Aqf = new VisibleAnimMachine_1.VisibleAnimMachine, this.Aqf.InitCallback(e => {
            this.Rqf.Active(5, e), this.mLf?.SetUIActive(e)
        }, e => {
            this.wqf.PlaySequencePurely(e ? "SleR" : "UnSleR")
        }, e => {}), this.Pqf.InitVisible(!1), this.Aqf.InitVisible(!1), this.dLf?.SetUIActive(!1), this.mLf?.SetUIActive(!1)
    }
    Rvf() {
        let e = void 0,
            t = void 0;
        var i = this.GetEntity(),
            s = i?.GetComponent(0),
            h = s?.GetSummonerId() ?? 0;
        if (0 < h) this.Tvf = !1, e = ModelManager_1.ModelManager.CreatureModel.GetEntity(h)?.Entity, t = i;
        else {
            this.Tvf = !0, e = i;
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
        return e && t || (this.wvf || EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.Ecu), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 96, "Boss双血条 不足两怪物", ["id", i?.Id])), this.Tvf && this.bvf || !this.Tvf && !this.bvf ? [e, t] : [t, e]
    }
    UpdateStyle(e) {
        this.bvf = !e || 0 === e.Slot
    }
    OnActivate() {
        super.OnActivate(), EventSystem_1.EventSystem.HasWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget) || EventSystem_1.EventSystem.AddWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget);
        var [e, t] = this.Rvf();
        e && this.Evf?.Activate(e), t && this.Ivf?.Activate(t), this.Dst()
    }
    OnDeactivate() {
        this.wvf = !0, super.OnDeactivate(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu);
        var [e, t] = this.Rvf();
        e && this.Evf?.Deactivate(e), t && this.Ivf?.Deactivate(t), this.Destroy(), this.wvf = !1
    }
    Reset() {}
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.Ecu) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.Ecu), EventSystem_1.EventSystem.RemoveWithTarget(SceneTeamEvent_1.SceneTeam.Local, EventDefine_1.EEventName.CharSetShowTarget, this.OnCharSetShowTarget), this.Rqf?.Clear(!0), this.Rqf = void 0, this.Lqf.Clear(), this.Lqf = void 0, this.wqf.Clear(), this.wqf = void 0, this.Pqf.Reset(), this.Pqf = void 0, this.Aqf.Reset(), this.Aqf = void 0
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
        let s = t(this.Evf),
            h = t(this.Ivf);
        s || h || (s = i(this.Evf), h = i(this.Ivf)), this.Ivf?.SetNameAndLevel(s, h, e)
    }
    Tick(e) {
        this.Evf?.Tick(e), this.Ivf?.Tick(e), super.Tick(e)
    }
    ChangeBuff(e, t, i, s = 0) {
        s === this.Evf?.GetEntityId() ? this.Evf.ChangeBuff(e, t, i) : s === this.Ivf?.GetEntityId() && this.Ivf.ChangeBuff(e, t, i)
    }
    HideBossName(e) {
        this.Evf?.HideBossName(e), this.Ivf?.HideBossName(e)
    }
    GetResourceId() {
        return "UiItem_BossStateDouble_Prefab"
    }
}
exports.CommonBossStateDoubleView = CommonBossStateDoubleView;
//# sourceMappingURL=CommonBossStateDoubleView.js.map